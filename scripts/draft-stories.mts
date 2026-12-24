/*
 * Writes the stories for a course's units: two per unit, a short one (level 1)
 * and a longer one (level 2), built only from words the course has taught by
 * then, with comprehension questions and a meaning for every word (tap-a-word).
 *
 *   npm run content:stories -- --course es 4        drafts Unit 4's stories
 *   npm run content:stories -- --course es 4-25     drafts a range, three units at a time
 *   npm run content:stories -- --course es --check 4-25
 *                                                   the free checks again, after a draft was edited by hand
 *   npm run content:stories -- --course es --apply 4-25
 *                                                   adds the drafts to src/lib/courses/<id>/stories.ts
 *
 * Each draft is written to content/drafts/<id>/stories-N.json, with its checks
 * and a Claude review beside it in stories-N.review.md (--no-review skips the
 * review). The checks that can be repaired (a word not taught yet, a word with
 * no meaning) are sent back to the writer once before the draft is saved.
 * Needs ANTHROPIC_API_KEY. Apply only after a speaker has read the stories.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { generate } from "@/lib/ai";
import { flushAiLog } from "@/lib/aiLog";
import { getDraftCourse, isCourseId, type Course, type Voice } from "@/lib/course";
import { norm } from "@/lib/textNorm";
import { BRITISH, PROFILE } from "./contentRules";

/* ---------- Which course, which units ---------- */

const args = process.argv.slice(2);
const take = (flag: string, withValue = false) => {
  const at = args.indexOf(flag);
  if (at < 0) return null;
  return withValue ? args.splice(at, 2)[1] ?? "" : (args.splice(at, 1), "yes");
};
const courseId = take("--course", true) ?? "es";
const noReview = !!take("--no-review");
const mode = take("--apply") ? "apply" : take("--check") ? "check" : "draft";
if (!isCourseId(courseId)) { console.error(`Unknown course “${courseId}”.`); process.exit(1); }
const course: Course = getDraftCourse(courseId);
const profile = PROFILE[courseId];
const draftsDir = `content/drafts/${courseId}`;
const storiesFile = `src/lib/courses/${courseId}/stories.ts`;
/** The heroes: a woman (the usual one) and a man, named per course in PROFILE. */
const HERO = profile.hero;
const FEMALE_HERO = HERO.f;
const MALE_HERO = HERO.m;

function unitsFrom(spec: string | undefined): number[] {
  const m = /^(\d+)(?:-(\d+))?$/.exec(spec ?? "");
  if (!m) throw new Error("Give a unit number or a range, like 4 or 4-25.");
  const [a, b] = [Number(m[1]), Number(m[2] ?? m[1])];
  const out: number[] = [];
  for (let u = a; u <= b; u++) out.push(u);
  const live = new Set(course.units.map((u) => u.id));
  for (const u of out) if (!live.has(u)) throw new Error(`Unit ${u} is not in the ${profile.language} course.`);
  return out;
}

/* ---------- The shape of a draft ---------- */

const Line = z.object({ who: z.string(), es: z.string(), en: z.string() });
const Question = z.object({ q: z.string(), options: z.array(z.string()), answer: z.number().describe("Index of the right option, from 0") });
const StoryDraft = z.object({
  title: z.string().describe("English title"),
  intro: z.string().describe("One English sentence setting the scene"),
  hero: z.string(),
  level: z.number().describe("1 (short) or 2 (longer)"),
  lines: z.array(Line),
  questions: z.array(Question),
});
const Part = z.object({
  stories: z.array(StoryDraft),
  newSpeakers: z.array(z.object({ name: z.string(), gender: z.enum(["f", "m"]) })).describe("Speakers who are not in the list of known speakers; empty if there are none"),
  glossary: z.array(z.object({ word: z.string(), meaning: z.string() })).describe("A meaning for every word used in the lines that is not already in the glossary"),
});
type Draft = z.infer<typeof Part>;

/* ---------- Checks ---------- */

/** A word as the story screen shows it for tapping (and as the glossary spells it). */
const bare = (w: string) => w.replace(/[¿?¡!,.]/g, "").toLowerCase();
const tokens = (es: string) => es.split(" ").map(bare);

/** Everything the learner has met by `unit`: the phrases, guide examples and words of the stories so far. */
function vocabUpTo(unit: number): Set<string> {
  const known: string[] = [];
  for (const u of course.units.filter((x) => x.id <= unit)) {
    known.push(...course.unitPhrases(u.id).map((p) => p.es));
    known.push(...(course.guideFor(u.id)?.notes.flatMap((n) => n.examples.map((e) => e.es)) ?? []));
  }
  const words = new Set(known.flatMap((s) => norm(s).split(" ")));
  for (const g of Object.keys(course.glossary)) for (const w of norm(g).split(" ")) words.add(w);
  return words;
}

type Findings = { problems: string[]; untaught: string[]; unglossed: string[]; warnings: string[] };

function check(d: Draft, unit: number): Findings {
  const problems: string[] = [], untaught: string[] = [], unglossed: string[] = [], warnings: string[] = [];
  const vocab = vocabUpTo(unit);
  const voices = voiceMap(d);
  const meanings = new Set([...Object.keys(course.glossary), ...d.glossary.map((g) => g.word)]);
  if (d.stories.length !== 2) problems.push(`Write exactly 2 stories (found ${d.stories.length}).`);
  d.stories.forEach((s, i) => {
    const at = `story ${i + 1}`;
    if (s.level !== i + 1) problems.push(`${at}: the stories must be level 1 then level 2 (found level ${s.level}).`);
    const n = s.lines.length;
    const [lo, hi] = i === 0 ? [8, 11] : [11, 15];
    if (n < lo || n > hi) problems.push(`${at}: level ${i + 1} needs ${lo} to ${hi} lines (found ${n}).`);
    const speakers = [...new Set(s.lines.map((l) => l.who))];
    if (speakers.length > 3) problems.push(`${at}: at most 3 speakers (found ${speakers.join(", ")}).`);
    if (speakers.length < 2) problems.push(`${at}: needs at least 2 speakers.`);
    if (!speakers.includes(s.hero)) problems.push(`${at}: the hero “${s.hero}” never speaks.`);
    if (s.hero !== FEMALE_HERO && s.hero !== MALE_HERO) problems.push(`${at}: the hero must be ${FEMALE_HERO} or ${MALE_HERO}.`);
    const used = new Map<Voice, string>();
    for (const who of speakers) {
      const v = voices[who];
      if (!v) { problems.push(`${at}: “${who}” is not a known speaker; add them to newSpeakers with a gender.`); continue; }
      if (used.has(v)) problems.push(`${at}: “${who}” and “${used.get(v)}” would share a voice. Besides the hero, use at most one other woman and one other man.`);
      used.set(v, who);
    }
    s.lines.forEach((l, k) => {
      const where = `${at}, line ${k + 1}`;
      if (!l.es.trim() || !l.en.trim()) problems.push(`${where}: empty text.`);
      if (/\s{2}|^\s|\s$/.test(l.es)) problems.push(`${where}: extra spaces (the story screen splits words on single spaces).`);
      if (/[:;…"“”«»—–()]/.test(l.es)) problems.push(`${where}: use only . , ? ! ¿ ¡ in the lines (found “${l.es.match(/[:;…"“”«»—–()]/)![0]}”).`);
      if (courseId === "fr" && / [?!]/.test(l.es)) problems.push(`${where}: no space before ? or ! in French.`);
      if (l.es.split(" ").length > 14) warnings.push(`${where}: long line (${l.es.split(" ").length} words).`);
      for (const [re, use] of BRITISH) if (re.test(l.en)) warnings.push(`${where}: “${l.en.match(re)![0]}” is British English; use ${use}`);
      for (const w of norm(l.es).split(" ")) if (profile.avoid[w]) warnings.push(`${where}: “${w}” isn't how ${profile.variety} says it; use ${profile.avoid[w]}`);
      const names = new Set(Object.keys(voices).flatMap((x) => norm(x).split(" ")));
      const strange = [...new Set(norm(l.es).split(" ").filter((w) => w && !/^\d+$/.test(w) && !vocab.has(w) && !names.has(w)))];
      for (const w of strange) untaught.push(`${where}: “${w}” has not been taught yet (“${l.es}”).`);
      for (const t of tokens(l.es)) {
        if (!t) problems.push(`${where}: an empty word.`);
        else if (!meanings.has(t) && !unglossed.some((u) => u.startsWith(`“${t}”`))) unglossed.push(`“${t}” has no meaning in the glossary.`);
      }
    });
    if (s.questions.length !== 4) problems.push(`${at}: write 4 questions (found ${s.questions.length}).`);
    s.questions.forEach((q, k) => {
      const where = `${at}, question ${k + 1}`;
      if (q.options.length !== 3) problems.push(`${where}: 3 options needed.`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) problems.push(`${where}: the answer points at a missing option.`);
      if (new Set(q.options.map((o) => norm(o))).size !== q.options.length) problems.push(`${where}: two options are the same.`);
    });
    if (new Set(s.questions.map((q) => q.answer)).size < 2) warnings.push(`${at}: every right answer is in the same position.`);
  });
  for (const g of d.glossary) {
    if (g.word !== bare(g.word)) problems.push(`glossary “${g.word}” must be written lower case without ¿ ? ¡ ! , .`);
    if (!g.meaning.trim()) problems.push(`glossary “${g.word}” has no meaning.`);
  }
  return { problems, untaught, unglossed, warnings };
}

/** Voice of every speaker the draft uses: the female hero is Maya, the male hero Pip, other women Momo, other men Sunny. */
function voiceMap(d: Draft): Record<string, Voice> {
  const out: Record<string, Voice> = { ...course.storyVoices };
  for (const s of d.newSpeakers) out[s.name] ??= s.name === FEMALE_HERO ? "maya" : s.name === MALE_HERO ? "pip" : s.gender === "f" ? "momo" : "sunny";
  return out;
}

/* ---------- Writing ---------- */

const SYSTEM = `You write short graded-reader stories for a spoken ${profile.language} course (${profile.variety}) for English speakers at A1 to A2, inside a speaking-tutor app. Each story is a short dialogue the learner reads, listens to in recorded voices and then answers questions about.

Write TWO stories for the unit you are given:
- Story 1, level 1: 8 to 11 lines. Story 2, level 2: 11 to 15 lines, with a little more happening.
- Two different everyday situations from the unit's topic. A story has a small point: something is asked, found, solved or arranged, and it ends naturally (not just a list of phrases).
- Each is a conversation between 2 or 3 speakers. The hero is ${FEMALE_HERO} (a woman learning ${profile.language}, like the learner) or, now and then, ${MALE_HERO}. Besides the hero, use at most one other woman and one other man. Prefer the known speakers listed below, with their usual roles; a new role (a waiter, a shop assistant) is fine: list it in newSpeakers with its gender.
- Characters talk to each other. They never talk to "the learner" or about "the lesson".

Words:
- Use ONLY words that appear in the phrases the learner has been taught (listed below), plus the speakers' names. Reuse whole taught phrases wherever they fit. If a sentence needs a word that is not in the list, write a different sentence. This matters most.
- Lines are short: 3 to 10 words, never more than 12. Natural ${profile.variety}, polite register as in the course.
- Only these marks in the lines: . , ? ! ¿ ¡ and the straight apostrophe. No colons, semicolons, quotes, dashes, brackets or ellipses. One space between words.
${profile.extra}

English:
- American English (apartment, elevator, vacation, movies, soccer). Translate the meaning naturally; keep what is said, not a word-for-word gloss.

Questions: 4 per story, each answerable from the story alone, with 3 options and exactly one right. Wrong options must be clearly wrong given the story (not nearly right). Spread the right answers over positions 0, 1 and 2. Ask about what happened and what was said, in simple English.

Glossary: for every word in your lines that is not in the existing glossary, give the key (lower case, without ¿ ? ¡ ! , .; keep apostrophes and hyphens: ${courseId === "fr" ? "j'ai, d'accord, est-ce" : "no changes"}) and a short English meaning for how it is used here. A person's name: "Name (a name)". If the word is a verb form, say so: "I have (from avoir)" style, briefly.`;

async function writeStories(unit: number): Promise<Draft> {
  const u = course.units.find((x) => x.id === unit)!;
  const taught = course.units.filter((x) => x.id <= unit).flatMap((x) => course.unitPhrases(x.id).map((p) => p.es));
  const exemplars = course.stories.filter((s) => s.unit === 3).slice(0, 2).map((s) => ({ title: s.title, intro: s.intro, hero: s.hero, level: s.level, lines: s.lines, questions: s.questions }));
  const speakers = Object.entries(course.storyVoices).map(([name, v]) => `${name} (${v === "maya" ? "woman, the hero" : v === "momo" ? "woman" : v === "pip" ? "man, the other hero" : "man"})`);
  const user = `Unit ${unit}: "${u.title}". Goal: ${u.goal}

Known speakers: ${speakers.join(", ")}

Words the learner knows come from these taught phrases (${[...new Set(taught)].length}):
${[...new Set(taught)].join(" | ")}

Existing glossary words (no need to define these again): ${Object.keys(course.glossary).join(", ")}

Two example stories from Unit 3, to show the style and the length:
${JSON.stringify(exemplars)}`;
  const opts = { name: "story_draft", maxTokens: 16000, claude: "claude-opus-5-5", effort: "medium" as const };
  let draft = await generate(Part, SYSTEM, user, opts);
  // One round of repairs for what a machine can find: words not taught yet, words with no meaning, broken shape.
  const found = check(draft, unit);
  const fixable = [...found.problems, ...found.untaught, ...found.unglossed];
  if (fixable.length) {
    console.log(`  Unit ${unit}: ${fixable.length} things to repair; sending them back…`);
    draft = await generate(Part, SYSTEM, `${user}\n\nYour draft:\n${JSON.stringify(draft)}\n\nFix every one of these, changing as little as possible, and return the complete corrected set (both stories, newSpeakers and the whole glossary of new words):\n${fixable.map((f) => `- ${f}`).join("\n")}`, opts);
  }
  return draft;
}

/* ---------- A second opinion ---------- */

const Review = z.object({
  issues: z.array(z.object({
    where: z.string().describe("Where, e.g. “story 2, line 5” or “story 1, question 3”"),
    problem: z.string(),
    fix: z.string().describe("The exact replacement text, or what to change"),
    severity: z.enum(["error", "suggestion"]),
  })),
  summary: z.string().describe("Two or three sentences: are these stories ready for a speaker's final read?"),
});

async function review(d: Draft, unit: number) {
  const u = course.units.find((x) => x.id === unit)!;
  const system = `You are a native ${profile.language} teacher (${profile.variety}) reviewing graded-reader stories for an app that teaches spoken ${profile.language} to English speakers at A1 to A2. Check, in this order:
1. ${profile.language}: grammar, agreement, word order, naturalness and register in ${profile.variety}; words of the wrong region.
2. English translations: accurate to the ${profile.language}, natural, American English.
3. Questions: answerable from the story's lines alone; exactly one option right; wrong options clearly wrong; the marked answer index really is the right one. Check each answer index against the text.
4. Glossary: a meaning that is wrong for how the word is used in the story, or that misses an important sense.
5. Level: a line too hard for A1 to A2, or a word the learner has probably not met (the taught phrases are listed).
6. Story: a clear small point and a natural ending; story 2 genuinely longer and richer than story 1; two different situations; nobody addresses "the learner"; lines that assume the hero is a man or a woman when they should not.
7. Voices: each line fits the speaker (a waiter talks like a waiter).
Report only real problems, each with an exact fix. No praise. An empty list is fine. Severity "error" means wrong; "suggestion" means better.`;
  const taught = course.units.filter((x) => x.id <= unit).flatMap((x) => course.unitPhrases(x.id).map((p) => p.es));
  const user = `Unit ${unit}: "${u.title}"\n\nPhrases taught so far: ${[...new Set(taught)].join(" | ")}\n\nStories to review:\n${JSON.stringify(d)}`;
  console.log(`  Unit ${unit}: reviewing with Claude…`);
  return generate(Review, system, user, { name: "story_review", maxTokens: 12000, claude: "claude-opus-5-5", effort: "medium" });
}

function writeNotes(file: string, unit: number, f: Findings, r: z.infer<typeof Review> | null) {
  const list = (xs: string[]) => (xs.length ? xs.map((x) => `- ${x}`).join("\n") : "None.");
  const errors = r?.issues.filter((i) => i.severity === "error") ?? [];
  const ideas = r?.issues.filter((i) => i.severity === "suggestion") ?? [];
  const issue = (i: z.infer<typeof Review>["issues"][number]) => `- **${i.where}:** ${i.problem}\n  Fix: ${i.fix}`;
  const must = [...f.problems, ...f.untaught, ...f.unglossed];
  const md = `# Unit ${unit} stories: review notes

Read these before applying \`${file}\`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
${list(must)}

## Automatic warnings
${list(f.warnings)}

## Review
${r ? `${r.summary}\n\n### Errors\n${errors.length ? errors.map(issue).join("\n") : "None."}\n\n### Suggestions\n${ideas.length ? ideas.map(issue).join("\n") : "None."}` : "Not run."}
`;
  const out = file.replace(/\.json$/, ".review.md");
  writeFileSync(out, md);
  return `Unit ${unit}: ${out} (${must.length} must-fix${r ? `, ${errors.length} review errors, ${ideas.length} suggestions` : ""}, ${f.warnings.length} warnings)`;
}

async function draftUnit(unit: number) {
  const file = `${draftsDir}/stories-${unit}.json`;
  console.log(`Unit ${unit}: writing stories…`);
  const draft = await writeStories(unit);
  mkdirSync(draftsDir, { recursive: true });
  writeFileSync(file, `${JSON.stringify({ unit, ...draft }, null, 2)}\n`);
  const found = check(draft, unit);
  const r = noReview ? null : await review(draft, unit);
  console.log(writeNotes(file, unit, found, r));
}

function readDraft(unit: number): Draft {
  const file = `${draftsDir}/stories-${unit}.json`;
  if (!existsSync(file)) throw new Error(`No stories drafted for Unit ${unit} (${file}).`);
  const { unit: _u, ...raw } = JSON.parse(readFileSync(file, "utf8"));
  return Part.parse(raw);
}

/** Runs `fn` over `items`, `n` at a time. A failure in one unit is reported and doesn't stop the others. */
async function pool<T>(items: T[], n: number, fn: (x: T) => Promise<void>) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    for (let x = queue.shift(); x !== undefined; x = queue.shift()) {
      try { await fn(x); } catch (e) { console.error(`Unit ${String(x)} failed: ${e instanceof Error ? e.message : e}`); }
    }
  }));
}

/* ---------- Applying drafts ---------- */

const str = (s: string) => JSON.stringify(s);
const objKey = (k: string) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : str(k));

function storyLiteral(unit: number, s: z.infer<typeof StoryDraft>): string {
  const id = `${unit}${s.level === 1 ? "a" : "b"}`;
  return `  {
    id: ${str(id)}, unit: ${unit}, level: ${s.level}, minutes: ${s.level === 1 ? 2 : 3}, hero: ${str(s.hero)},
    title: ${str(s.title)},
    intro: ${str(s.intro)},
    lines: [
${s.lines.map((l) => `      { who: ${str(l.who)}, es: ${str(l.es)}, en: ${str(l.en)} },`).join("\n")}
    ],
    questions: [
${s.questions.map((q) => `      { q: ${str(q.q)}, options: [${q.options.map(str).join(", ")}], answer: ${q.answer} },`).join("\n")}
    ],
  },`;
}

function apply(units: number[]) {
  let src = readFileSync(storiesFile, "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  src = src.replace(/\r\n/g, "\n");
  /** Adds `text` just before the line that closes the block starting at `start`. */
  const insert = (start: string, close: "];" | "};", text: string) => {
    const from = src.indexOf(start);
    const at = from < 0 ? -1 : src.indexOf(`\n${close}`, from);
    if (at < 0) throw new Error(`Could not find “${start}” in ${storiesFile}.`);
    src = src.slice(0, at) + `\n${text}` + src.slice(at);
  };
  const newStories: string[] = [], newGloss = new Map<string, string>(), newVoices = new Map<string, Voice>();
  for (const unit of units) {
    const d = readDraft(unit);
    const f = check(d, unit);
    const must = [...f.problems, ...f.untaught, ...f.unglossed];
    if (must.length) throw new Error(`Unit ${unit}'s stories still have problems to fix first:\n${must.map((m) => `  - ${m}`).join("\n")}`);
    if (course.stories.some((s) => s.unit === unit)) throw new Error(`Unit ${unit} already has stories.`);
    for (const s of d.stories) newStories.push(storyLiteral(unit, s));
    for (const g of d.glossary) if (!course.glossary[g.word] && !newGloss.has(g.word)) newGloss.set(g.word, g.meaning);
    for (const [who, v] of Object.entries(voiceMap(d))) if (!course.storyVoices[who]) newVoices.set(who, v);
  }
  insert("export const stories: Story[] = [", "];", newStories.join("\n"));
  if (newVoices.size) insert("export const storyVoices", "};", [...newVoices].map(([k, v]) => `  ${objKey(k)}: ${str(v)},`).join("\n"));
  insert("export const glossary", "};", [...newGloss].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `  ${objKey(k)}: ${str(v)},`).join("\n"));
  writeFileSync(storiesFile, src.replace(/\n/g, eol));
  console.log(`Added ${newStories.length} stories, ${newGloss.size} glossary words and ${newVoices.size} speakers to ${storiesFile}.\nNow run: npm test, then npm run audio -- --course ${courseId}`);
}

try {
  const spec = args[0];
  if (mode === "apply") apply(unitsFrom(spec));
  else if (mode === "check") {
    for (const unit of unitsFrom(spec)) {
      const d = readDraft(unit);
      const f = check(d, unit);
      const file = `${draftsDir}/stories-${unit}.json`;
      const notesPath = file.replace(/\.json$/, ".review.md");
      console.log(`Unit ${unit}: ${f.problems.length + f.untaught.length + f.unglossed.length} must-fix, ${f.warnings.length} warnings${existsSync(notesPath) ? "" : " (no review notes yet)"}`);
      for (const m of [...f.problems, ...f.untaught, ...f.unglossed]) console.log(`  - ${m}`);
    }
  } else {
    await pool(unitsFrom(spec), 3, draftUnit);
  }
  await flushAiLog();
  process.exit(0);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
