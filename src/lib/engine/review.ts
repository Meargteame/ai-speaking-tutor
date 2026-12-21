/**
 * The review engine: which new phrases should join the learner's review, and
 * why. Pure: it reads what the learner has done and returns suggestions; the
 * caller adds them. Timing of existing cards is untouched (see progressStore).
 *
 * Sources, most useful first:
 *  - fix:   something the AI corrected in free talk
 *  - star:  a translation the learner starred
 *  - sound: a practice word they keep getting wrong in the sound clinic
 *  - story: a word from a story they didn't follow
 */
import type { Card } from "@/lib/progressStore";
import type { Session } from "@/lib/talkStore";
import type { StoryStat } from "@/lib/storyStore";
import type { WordStat } from "@/lib/soundStore";
import { wordsOf, type Course } from "@/lib/course";

export type CardSource = "lesson" | "fix" | "star" | "sound" | "story" | "manual";
export type Suggestion = { es: string; en: string; source: Exclude<CardSource, "lesson" | "manual">; why: string };

export type ReviewInput = {
  /** The course the cards belong to: its sound drills and stories are where suggestions come from. */
  course: Course;
  cards: Record<string, Card>;
  /** Keys already suggested once (normalised), so a deleted card never comes back. */
  seen: string[];
  talk?: Session[];
  translations?: { en: string; es: string; star: boolean }[];
  soundWords?: Record<string, WordStat>;
  stories?: Record<string, StoryStat>;
};

/** At most this many new cards a day, so review never piles up. */
export const MAX_NEW_PER_DAY = 5;
/** Longer than this is a sentence to read, not a phrase to recall. */
const MAX_WORDS = 8;

/** Lowercase, no punctuation or extra spaces: "¡Hola, Ana!" and "hola ana" are the same card. */
export const norm = (s: string) => s.toLowerCase().normalize("NFC").replace(/[¡!¿?.,;:"“”«»()]/g, "").replace(/\s+/g, " ").trim();

const ORDER: Suggestion["source"][] = ["fix", "star", "sound", "story"];

export function suggestCards(input: ReviewInput, room: number = MAX_NEW_PER_DAY): Suggestion[] {
  if (room <= 0) return [];
  const taken = new Set([...Object.keys(input.cards).map(norm), ...input.seen]);
  const out: Suggestion[] = [];
  const offer = (s: Suggestion) => {
    const k = norm(s.es);
    if (!k || !s.en.trim() || taken.has(k) || k.split(" ").length > MAX_WORDS) return;
    taken.add(k);
    out.push({ ...s, es: s.es.trim(), en: s.en.trim() });
  };

  // Free-talk fixes: the ones corrected most often first, then the newest.
  const fixes = new Map<string, { n: number; at: string; es: string; en: string; youSaid: string }>();
  for (const s of input.talk ?? []) for (const f of s.fixes) {
    const k = norm(f.tryInstead);
    const had = fixes.get(k);
    fixes.set(k, { n: (had?.n ?? 0) + 1, at: had && had.at > s.at ? had.at : s.at, es: f.tryInstead, en: f.en, youSaid: f.youSaid });
  }
  for (const f of [...fixes.values()].sort((a, b) => b.n - a.n || b.at.localeCompare(a.at))) {
    offer({ es: f.es, en: f.en, source: "fix", why: f.n > 1 ? `Corrected ${f.n} times in free talk` : `You said “${f.youSaid}” in free talk` });
  }

  for (const t of input.translations ?? []) if (t.star) offer({ es: t.es, en: t.en, source: "star", why: "You starred this translation" });

  // Sound words: missed at least twice and right less than half the time; worst first.
  const meaning = new Map(input.course.drills.flatMap((d) => wordsOf(d).map((w) => [norm(w.es), w.en] as const)));
  const weakWords = Object.entries(input.soundWords ?? {})
    .filter(([, w]) => w.tries - w.right >= 2 && w.right / w.tries < 0.5)
    .sort(([, a], [, b]) => a.right / a.tries - b.right / b.tries);
  for (const [word] of weakWords) {
    const en = meaning.get(norm(word));
    if (en) offer({ es: word, en, source: "sound", why: "A sound you keep practising" });
  }

  // Stories not understood (best under 67%): their content words.
  for (const [id, st] of Object.entries(input.stories ?? {})) {
    if (st.tries === 0 || st.best >= 67) continue;
    const story = input.course.stories.find((s) => s.id === id);
    if (!story) continue;
    const words = new Set(story.lines.flatMap((l) => norm(l.es).split(" ")));
    for (const w of words) if (w.length >= 4 && input.course.glossary[w]) offer({ es: w, en: input.course.glossary[w], source: "story", why: `From “${story.title}”` });
  }

  return out.sort((a, b) => ORDER.indexOf(a.source) - ORDER.indexOf(b.source)).slice(0, room);
}
