/**
 * The learner model: one picture of how a learner is doing, built only from
 * what they have done (no AI). Pure: give it the stores' data and today's date,
 * get back a score per skill, weak spots, strengths and what to focus on next.
 */
import type { Saved } from "@/lib/progressStore";
import type { Attempt } from "@/lib/checkpointStore";
import type { Session } from "@/lib/talkStore";
import type { StoryStat } from "@/lib/storyStore";
import type { WordStat } from "@/lib/soundStore";
import { wordsOf, type Course, type Unit } from "@/lib/course";
import { levelOf, type LevelInfo } from "@/lib/level";

export type SoundData = {
  words: Record<string, WordStat>;
  ear: Record<string, { tries: number; right: number }>;
  passed: Record<string, number>;
};

export type LearnerInput = {
  /** The course this progress belongs to. */
  course: Course;
  saved: Pick<Saved, "unitsDone" | "lessonsDone" | "days" | "streak" | "longest" | "minutesSpoken" | "cards" | "speaking" | "dailyGoal">;
  sounds?: SoundData;
  stories?: Record<string, StoryStat>;
  checkpoints?: Record<string, Attempt[]>;
  talk?: Session[];
};

export type SkillId = "speaking" | "pronunciation" | "listening" | "vocabulary" | "conversation" | "habit";
export type Trend = "up" | "down" | "flat";
export type Skill = {
  id: SkillId;
  /** 0–100, or null when there is too little evidence to say. */
  score: number | null;
  /** How many results the score rests on. */
  evidence: number;
  trend: Trend | null;
  note: string;
};
export type WeakSpot = { kind: "sound" | "phrase" | "fix" | "story" | "checkpoint"; id: string; label: string; detail: string };

export type LearnerModel = {
  level: LevelInfo;
  skills: Record<SkillId, Skill>;
  weakSpots: WeakSpot[];
  strengths: SkillId[];
  /** The skill to work on next, or null for a brand-new learner. */
  nextFocus: SkillId | null;
};

/** Below this many results a skill has no score. */
export const MIN_EVIDENCE = 3;

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

/** Compare the older half of a series with the newer half; 5 points either way counts. */
export function trendOf(series: number[]): Trend | null {
  if (series.length < 4) return null;
  const mid = Math.floor(series.length / 2);
  const diff = avg(series.slice(mid)) - avg(series.slice(0, mid));
  return diff >= 5 ? "up" : diff <= -5 ? "down" : "flat";
}

function skill(id: SkillId, series: number[], evidence: number, note: (score: number) => string, empty: string): Skill {
  if (evidence < MIN_EVIDENCE) return { id, score: null, evidence, trend: null, note: empty };
  const score = clamp(avg(series));
  return { id, score, evidence, trend: trendOf(series), note: note(score) };
}

export function lessonsFinished(saved: Pick<LearnerInput["saved"], "unitsDone" | "lessonsDone">, units: Unit[]) {
  return units.reduce((n, u) => n + (saved.unitsDone.includes(u.id) ? u.lessons.length : Math.min(u.lessons.length, saved.lessonsDone[u.id] ?? 0)), 0);
}

export function buildLearnerModel(input: LearnerInput, today: string): LearnerModel {
  const { saved } = input;
  const sounds = input.sounds ?? { words: {}, ear: {}, passed: {} };
  const storyStats = input.stories ?? {};
  const cps = input.checkpoints ?? {};
  const talk = input.talk ?? [];
  const weakSpots: WeakSpot[] = [];

  /* Speaking: lesson speaking results plus checkpoint scores, oldest first. */
  const attempts = Object.values(cps).flat().sort((a, b) => a.at.localeCompare(b.at));
  const speakingSeries = [...saved.speaking.slice(-20), ...attempts.map((a) => a.score)];
  const speaking = skill("speaking", speakingSeries, speakingSeries.length,
    (s) => (s >= 80 ? "You speak the course phrases with confidence." : s >= 60 ? "Most of what you say lands; a few phrases still need work." : "Speaking is where practice will pay off most."),
    "Speak in a few lessons to see this.");
  for (const [unit, list] of Object.entries(cps)) {
    const last = list[list.length - 1];
    if (last && last.score < 60 && !saved.unitsDone.includes(Number(unit))) {
      weakSpots.push({ kind: "checkpoint", id: unit, label: `Unit ${unit} checkpoint`, detail: `Last try scored ${last.score}.` });
    }
  }

  /* Pronunciation: right/tries per practised word, and weak sounds by drill. */
  const wordStats = Object.values(sounds.words);
  const tries = wordStats.reduce((n, w) => n + w.tries, 0);
  const right = wordStats.reduce((n, w) => n + w.right, 0);
  const pronunciation = tries < MIN_EVIDENCE
    ? { id: "pronunciation" as const, score: null, evidence: tries, trend: null, note: "Try the sound clinic to see this." }
    : skill("pronunciation", [(right / tries) * 100], tries, (s) => (s >= 80 ? "Your sounds are clear." : `Some ${input.course.meta.language} sounds still trip you up.`), "");
  for (const d of input.course.drills) {
    const words = wordsOf(d).map((w) => w.es.toLowerCase());
    const stats = words.map((w) => sounds.words[w]).filter(Boolean) as WordStat[];
    const t = stats.reduce((n, w) => n + w.tries, 0);
    const r = stats.reduce((n, w) => n + w.right, 0);
    if (t >= MIN_EVIDENCE && r / t < 0.6) {
      weakSpots.push({ kind: "sound", id: d.id, label: d.title, detail: `${r} of ${t} tries right.` });
    }
  }

  /* Listening: story quiz bests plus the sound clinic's ear checks. */
  const storyBests = Object.values(storyStats).filter((s) => s.tries > 0).map((s) => s.best);
  const ear = Object.values(sounds.ear);
  const earTries = ear.reduce((n, e) => n + e.tries, 0);
  const listenSeries = [...storyBests, ...(earTries ? [(ear.reduce((n, e) => n + e.right, 0) / earTries) * 100] : [])];
  const listening = skill("listening", listenSeries, storyBests.length + earTries,
    (s) => (s >= 80 ? `You follow spoken ${input.course.meta.language} well.` : "Short stories will train your ear."),
    "Read a story or two to see this.");
  for (const [id, st] of Object.entries(storyStats)) {
    if (st.tries > 0 && st.best < 67) {
      const story = input.course.stories.find((s) => s.id === id);
      weakSpots.push({ kind: "story", id, label: story?.title ?? id, detail: `Best quiz score ${st.best}%.` });
    }
  }

  /* Vocabulary: how far along each review card is, with misses counting against it. */
  const cards = Object.values(saved.cards);
  const vocabulary = skill("vocabulary", cards.map((c) => Math.max(0, (c.stage / 3) * 100 - c.misses * 10)), cards.length,
    (s) => (s >= 70 ? `${cards.filter((c) => c.stage >= 2).length} phrases are well remembered.` : "Regular reviews will make your phrases stick."),
    "Finish a lesson to start your phrase list.");
  for (const c of cards.filter((c) => c.misses >= 2).sort((a, b) => b.misses - a.misses).slice(0, 5)) {
    weakSpots.push({ kind: "phrase", id: c.es, label: c.es, detail: `Missed ${c.misses} times.` });
  }

  /* Conversation: free-talk goals met, minus corrections per turn. */
  const talkSeries = [...talk].reverse().map((s) => {
    const goals = s.goalsTotal ? (s.goalsMet / s.goalsTotal) * 100 : 70;
    const fixRate = s.turns ? s.fixes.length / s.turns : 0;
    return clamp(goals - fixRate * 40);
  });
  const conversation = talk.length === 0
    ? { id: "conversation" as const, score: null, evidence: 0, trend: null, note: "Have a free talk to see this." }
    : { id: "conversation" as const, score: clamp(avg(talkSeries)), evidence: talk.length, trend: trendOf(talkSeries), note: talk.length < 2 ? "One conversation so far; a few more make this clearer." : "Based on your free talks." };
  const fixCounts = new Map<string, { n: number; fix: Session["fixes"][number] }>();
  for (const f of talk.flatMap((s) => s.fixes)) {
    const k = f.tryInstead.toLowerCase();
    fixCounts.set(k, { n: (fixCounts.get(k)?.n ?? 0) + 1, fix: f });
  }
  for (const { n, fix } of [...fixCounts.values()].filter((x) => x.n >= 2).sort((a, b) => b.n - a.n).slice(0, 3)) {
    weakSpots.push({ kind: "fix", id: fix.tryInstead, label: fix.tryInstead, detail: `Corrected ${n} times (you said “${fix.youSaid}”).` });
  }

  /* Habit: share of the last 14 days practised, and how often the daily goal was met. */
  const last14 = Array.from({ length: 14 }, (_, k) => saved.days[addDays(today, -k)] ?? 0);
  const active = last14.filter((m) => m > 0).length;
  const metGoal = last14.filter((m) => m >= saved.dailyGoal).length;
  const everActive = Object.keys(saved.days).length;
  const habit: Skill = everActive === 0
    ? { id: "habit", score: null, evidence: 0, trend: null, note: "Your first day starts the habit." }
    : {
        id: "habit",
        score: clamp((active / 14) * 70 + (metGoal / 14) * 30),
        evidence: everActive,
        trend: trendOf([...last14].reverse().map((m) => (m > 0 ? 100 : 0))),
        note: active >= 10 ? "You practise nearly every day." : active >= 4 ? "A few days a week; daily short sessions work best." : "Little practice lately; even five minutes a day helps.",
      };

  const skills = { speaking, pronunciation, listening, vocabulary, conversation, habit };
  const scored = Object.values(skills).filter((s) => s.score !== null) as (Skill & { score: number })[];
  const strengths = scored.filter((s) => s.score >= 80).sort((a, b) => b.score - a.score).map((s) => s.id);
  const learning = scored.filter((s) => s.id !== "habit").sort((a, b) => a.score - b.score);
  const nextFocus = learning.length && learning[0].score < 80 ? learning[0].id
    : scored.length === 0 ? null
    : (["speaking", "pronunciation", "listening", "conversation"] as SkillId[]).find((id) => skills[id].score === null) ?? null;

  const { units } = input.course;
  const level = levelOf(lessonsFinished(saved, units), units.reduce((n, u) => n + u.lessons.length, 0), saved.unitsDone.length, units.length);
  return { level, skills, weakSpots, strengths, nextFocus };
}
