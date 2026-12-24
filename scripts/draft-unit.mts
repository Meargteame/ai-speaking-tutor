/*
 * Drafts a whole new course unit with Claude, in the course's own format:
 * lessons, Maya's questions, the checkpoint role-play and the guide.
 *
 *   npm run content:draft -- 4 "Shopping for clothes"
 *       writes content/drafts/es/unit-4.json, a draft for a person to review
 *   npm run content:draft -- --course fr 1
 *       a French unit; with no topic it follows that course's outline
 *       (content/outlines/fr.json)
 *   npm run content:draft -- --review content/drafts/es/unit-4.json
 *       checks and reviews a draft already written (add --no-review for the free checks only)
 *   npm run content:draft -- --apply content/drafts/es/unit-4.json
 *       adds the reviewed draft to the course's files (src/lib/courses/<id>/);
 *       then run `npm test` (the content check)
 *
 *   npm run content:draft -- --course en --base es 4
 *       (English course) writes the explanations of the existing English draft
 *       in the learner's own language, to content/drafts/en/base-es/unit-4.json
 *
 * Each draft is checked, then reviewed by Claude as a native-speaking teacher
 * would (--no-review skips that). The findings go in unit-N.review.md beside it.
 * The draft is a starting point, not finished content: a speaker of the
 * language reads every line before it is applied. Needs ANTHROPIC_API_KEY.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { generate } from "@/lib/ai";
import { flushAiLog } from "@/lib/aiLog";
import { getCourse, getDraftCourse, isCourseId, type Course, type CourseId } from "@/lib/course";
import { fitsPattern, heardAny } from "@/lib/speechMatch";
import { norm } from "@/lib/textNorm";
import { BASE_LANGS, BASE_NAMES, isBaseLang } from "@/lib/baseLanguage";
import { BRITISH, PROFILE } from "./contentRules";
import { outlineTopic } from "./outline";

/* ---------- Which course ---------- */


const args = process.argv.slice(2);
const flagAt = args.indexOf("--course");
const courseId = flagAt >= 0 ? args.splice(flagAt, 2)[1] : "es";
const baseAt = args.indexOf("--base");
const baseCode = baseAt >= 0 ? args.splice(baseAt, 2)[1] : null;
const noReviewAt = args.indexOf("--no-review");
const noReview = noReviewAt >= 0 && !!args.splice(noReviewAt, 1);
if (!isCourseId(courseId)) { console.error(`Unknown course “${courseId}”.`); process.exit(1); }
if (baseCode !== null && (courseId !== "en" || !isBaseLang(baseCode))) { console.error(`--base <code> works only with --course en, and the code is one of: ${BASE_LANGS.join(", ")}.`); process.exit(1); }
const course: Course = getDraftCourse(courseId);
const { units } = course;
const profile = PROFILE[courseId];
const draftsDir = `content/drafts/${courseId}`;
const dir = `src/lib/courses/${courseId}`;
/** Who the course is for, and who its tips are written for. English is taught to speakers of other languages. */
const audience = courseId === "en" ? "speakers of Spanish, French, Italian, German and Portuguese" : "English speakers";
const learnersIn = courseId === "en" ? "Latin America, Spain, France, Italy, Germany and Brazil" : "Brazil, Mexico, Indonesia and Vietnam";

/* ---------- The shape of a draft ---------- */

const Phrase = z.object({ es: z.string(), en: z.string() });
/*
 * Drafted in three parts (lessons, then checkpoint and guide), because one
 * schema for the whole unit is too big for structured output. Optional text
 * is an empty string, not null: nulls make the schema bigger still.
 */
const LessonsPart = z.object({
  unit: z.object({
    title: z.string(),
    goal: z.string(),
    example: z.string(),
    canDo: z.string().describe("Starts with “I can…”"),
    icon: z.enum(["chat", "key", "coffee", "plane", "smalltalk"]),
  }),
  lessons: z.array(z.object({
    title: z.string(),
    phrases: z.array(Phrase).describe("Exactly 6, all different"),
    speak: Phrase.describe("The one sentence the learner says out loud"),
    tip: z.string().describe("A pronunciation tip for `speak`, ending “Hear it slowly, then try again.”"),
    ask: z.object({
      q: z.string(), en: z.string(),
      accept: z.array(z.string()).describe("Lower case, no accents or punctuation; “_” is any one word"),
      hint: z.string().describe("A model answer that fits `accept`; “…” marks the learner's own detail"),
      tip: z.string(), reply: z.string(), replyEn: z.string(),
    }),
  })).describe("4 or 5 lessons; the last one is a review of the unit"),
  twins: z.array(z.array(z.string())).describe("Pairs (two each) of this unit's phrases an English speaker could translate the same way"),
  alsoRight: z.array(z.object({ phrase: z.string(), words: z.array(z.string()) })).describe("Words that would also make a phrase correct, so they are never offered as wrong answers"),
});
const Checkpoint = z.object({
  title: z.string(),
  who: z.string(),
  kind: z.enum(["maya", "pip", "sunny", "momo"]),
  prop: z.string().describe("One of coffee, key, heart, suitcase, or empty"),
  scene: z.string(),
  headline: z.string().describe("Starts with “You can…”"),
  tasks: z.array(z.object({ id: z.string(), label: z.string(), doneWhen: z.string() })),
  turns: z.array(z.object({
    waiter: z.string().describe("What the other person says"), en: z.string(),
    you: z.string().describe("A model answer, which must contain one of `keys`"),
    keys: z.array(z.string()), hint: z.string().describe("Or empty"), note: z.string().describe("Or empty"),
    completes: z.string().describe("The id of the task this turn completes"),
  })),
  closing: z.object({ waiter: z.string(), en: z.string() }),
  words: z.array(z.string()),
});
const Guide = z.object({
  intro: z.string(),
  notes: z.array(z.object({ title: z.string(), text: z.string(), examples: z.array(Phrase) })),
  sounds: z.array(z.object({ word: z.string(), tip: z.string() })),
  regional: z.array(z.object({ en: z.string(), spain: z.string(), latam: z.string(), note: z.string().describe("Or empty") })),
});
const Draft = LessonsPart.extend({ checkpoint: Checkpoint, guide: Guide });
type Draft = z.infer<typeof Draft>;

/* ---------- Checks a draft must pass ---------- */

function problems(d: Draft): string[] {
  const out: string[] = [];
  if (d.lessons.length < 4 || d.lessons.length > 5) out.push(`has ${d.lessons.length} lessons, not 4 or 5`);
  d.lessons.forEach((l, i) => {
    const at = `lesson ${i + 1} (${l.title})`;
    if (l.phrases.length !== 6) out.push(`${at} has ${l.phrases.length} phrases, not 6`);
    if (new Set(l.phrases.map((p) => p.es)).size !== l.phrases.length) out.push(`${at} repeats a phrase`);
    if (!fitsPattern([l.ask.hint.replace(/…/g, "Kenia")], l.ask.accept)) out.push(`${at}: the hint “${l.ask.hint}” fails its own answers`);
  });
  const tasks = new Set(d.checkpoint.tasks.map((t) => t.id));
  for (const t of d.checkpoint.turns) {
    if (!tasks.has(t.completes)) out.push(`checkpoint turn “${t.waiter}” completes unknown task “${t.completes}”`);
    if (!heardAny([t.you], t.keys)) out.push(`checkpoint: the model answer “${t.you}” misses its own keys`);
  }
  for (const id of tasks) if (!d.checkpoint.turns.some((t) => t.completes === id)) out.push(`checkpoint: no turn completes “${id}”`);
  return out;
}

/*
 * Things a reviewer should look at, found in the live units by hand before
 * these checks existed. They don't stop a draft from being applied.
 */

/** British words learners in Brazil, Mexico, Indonesia and Vietnam may not know, unless the American word is given too. */
/** Fields that hold English. Everything else with text is in the course's language. */
const ENGLISH = new Set(["en", "replyEn", "tip", "title", "goal", "canDo", "scene", "headline", "label", "doneWhen", "intro", "text", "note", "who", "topic"]);
/** Fields in the course's language that the learner sees or says. `latam` is left out: it's meant for the other variety. */
const TARGET = new Set(["es", "q", "reply", "waiter", "you", "hint", "spain", "word", "example"]);

/** Every string in the draft with the path to it, e.g. ["lessons.2.phrases.4.en", "…"]. */
function strings(v: unknown, path = ""): [string, string, string][] {
  if (typeof v === "string") return [[path, path.split(".").filter((k) => !/^\d+$/.test(k)).pop() ?? "", v]];
  if (!v || typeof v !== "object") return [];
  return Object.entries(v).flatMap(([k, x]) => strings(x, path ? `${path}.${k}` : k));
}
/** Words as the learner writes them: lower case, accents kept. */
const words = (s: string) => s.toLowerCase().normalize("NFC").split(/[^\p{L}']+/u).filter(Boolean);

function warnings(d: Draft, known: string[]): string[] {
  const out: string[] = [];
  const all = strings(d);
  for (const [path, field, s] of all) {
    if (ENGLISH.has(field)) for (const [re, use] of BRITISH) if (re.test(s)) out.push(`${path}: “${s.match(re)![0]}” is British English; use ${use}`);
    if (TARGET.has(field)) for (const w of words(s)) if (profile.avoid[w]) out.push(`${path}: “${w}” isn't how ${profile.variety} says it; use ${profile.avoid[w]}`);
  }
  // One phrase, one translation: the same words taught two ways confuse the learner.
  const meanings = new Map<string, Set<string>>();
  const phrases = [...d.lessons.flatMap((l) => [...l.phrases, l.speak]), ...d.guide.notes.flatMap((n) => n.examples)];
  // A note in brackets ("(polite)", "(to a friend)") adds to a meaning; it isn't a second one.
  const meaning = (en: string) => en.replace(/\s*\([^)]*\)/g, "").trim();
  for (const p of phrases) meanings.set(norm(p.es), (meanings.get(norm(p.es)) ?? new Set()).add(meaning(p.en)));
  for (const [es, ens] of meanings) if (ens.size > 1) out.push(`“${es}” is translated ${ens.size} ways: ${[...ens].map((e) => `“${e}”`).join(", ")}`);
  // What the learner is shown to say should use only words they've met.
  const vocab = new Set([...known, ...phrases.map((p) => p.es)].flatMap((s) => norm(s).split(" ")));
  const unknown = (s: string) => [...new Set(norm(s.replace(/…/g, "")).split(" ").filter((w) => w && !/^\d+$/.test(w) && !vocab.has(w)))];
  d.lessons.forEach((l, i) => { const u = unknown(l.ask.hint); if (u.length) out.push(`lesson ${i + 1} hint “${l.ask.hint}” uses words not taught: ${u.join(", ")}`); });
  for (const t of d.checkpoint.turns) { const u = unknown(t.you); if (u.length) out.push(`checkpoint answer “${t.you}” uses words not taught: ${u.join(", ")}`); }
  return out;
}

/* ---------- A second opinion: Claude reviews the draft ---------- */

const Review = z.object({
  issues: z.array(z.object({
    where: z.string().describe("Where in the draft, e.g. “lesson 2, phrase 4” or “checkpoint, turn 3”"),
    problem: z.string(),
    fix: z.string().describe("The exact replacement text, or what to change"),
    severity: z.enum(["error", "suggestion"]).describe("error: wrong (spelling, grammar, translation, wrong region, an answer marked wrong that is right); suggestion: could be better"),
  })),
  summary: z.string().describe("Two or three sentences: is this unit ready for a speaker's final read?"),
});

async function review(d: Draft, id: number, known: string[]) {
  const system = `You review new units of Talkly, a ${profile.language} course for ${audience} at level A1. It teaches ${profile.variety}. The learners are nervous adults in ${learnersIn}, so the English must be simple and not British-only.
You are a careful native speaker and language teacher. Check every line of the unit for:
1. Errors: spelling, accents, grammar, agreement, wrong translations, wrong grammar explanations in the guide.
2. Region: words or forms that aren't ${profile.variety} (outside the guide's \`latam\` column, which is for the other variety on purpose).
3. Naturalness: would a speaker really say it this way, in this situation? Is the register right (formal with staff and strangers)?
4. Level: words or grammar the learner hasn't been taught, in phrases they must say, hints and model answers.
5. Answers: \`accept\` patterns and checkpoint \`keys\` that would mark a correct answer wrong (short answers, feminine forms, other natural ways to say it). Patterns are lower case with no accents or punctuation, and an apostrophe becomes a space. A pattern or key matches as whole words ANYWHERE in the answer, not the whole answer: "j ai _ enfants" accepts "Oui, j'ai deux enfants et un chien", and "_" is one word. Before reporting a rejected answer, check that no pattern or key appears inside it. Prefixes never match ("veinti" does not match "veintiocho"). \`alsoRight\` only stops a word being offered as a wrong choice; it never builds a sentence.
6. The checkpoint: each model answer must reply naturally to the line before it, and the closing line must fit the last answer.
7. Consistency: the same phrase translated differently; a tip or note that contradicts the course.
8. Pronunciation tips and respellings that would mislead ${audience}.
Report only real problems, each with an exact fix. No praise. An empty list is fine.${courseId === "ja" ? `
JAPANESE NOTES: phrases are written in house romaji on purpose (the voice and the learner's kana are made from it). The grader reads a long o written ō as "ou" (norm("arigatō") is "arigatou"), so patterns and keys must be written with ou, never as plain o: "arigatou", "ohayou gozaimasu", "sayounara" are CORRECT; do not report them. Other long vowels are doubled (koohii, okaasan, juu). Capital-letter stress marks in English respellings (GEN-kee) are wrong because Japanese has no stress accent; keep the syllables even. Do not ask for kanji or kana.` : ""}`;
  const user = `Phrases already taught before this unit: ${known.join(" | ")}\n\nUnit ${id} to review:\n${JSON.stringify(d)}`;
  console.log(`Reviewing Unit ${id} with Claude…`);
  return generate(Review, system, user, { name: "content_review", maxTokens: 12000, claude: "claude-opus-5-5", effort: "medium" });
}

/** Writes the checks and the review beside the draft, as notes for the person who reads it. */
function writeNotes(file: string, id: number, bad: string[], warn: string[], r: z.infer<typeof Review> | null) {
  const list = (xs: string[]) => (xs.length ? xs.map((x) => `- ${x}`).join("\n") : "None.");
  const errors = r?.issues.filter((i) => i.severity === "error") ?? [];
  const ideas = r?.issues.filter((i) => i.severity === "suggestion") ?? [];
  const issue = (i: z.infer<typeof Review>["issues"][number]) => `- **${i.where}:** ${i.problem}\n  Fix: ${i.fix}`;
  const md = `# Unit ${id}: review notes

Read these before applying \`${file}\`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
${list(bad)}

## Automatic checks
${list(warn)}

## Review
${r ? `${r.summary}\n\n### Errors\n${errors.length ? errors.map(issue).join("\n") : "None."}\n\n### Suggestions\n${ideas.length ? ideas.map(issue).join("\n") : "None."}` : "Not run."}
`;
  const out = file.replace(/\.json$/, ".review.md");
  writeFileSync(out, md);
  console.log(`\nNotes for the reviewer: ${out}${r ? ` (${errors.length} errors, ${ideas.length} suggestions from the review, ${warn.length} automatic warnings)` : ""}`);
}

/** Phrases the learner knows before unit `id`: the course's units, then drafts before it. */
function knownBefore(id: number) {
  const pending = pendingDrafts(id);
  return [...units.filter((u) => u.id < id).flatMap((u) => course.unitPhrases(u.id)), ...pending.flatMap((dr) => dr.lessons.flatMap((l) => l.phrases))].map((p) => p.es);
}

/* ---------- Drafting ---------- */

/** Drafts for units after the course's last one and before `before`, in order, with no gaps. */
function pendingDrafts(before: number): (Draft & { id: number })[] {
  const out: (Draft & { id: number })[] = [];
  for (let id = units.length + 1; id < before; id++) {
    const file = `${draftsDir}/unit-${id}.json`;
    if (!existsSync(file)) break;
    out.push(JSON.parse(readFileSync(file, "utf8")));
  }
  return out;
}

const SYSTEM = `You write lessons for Talkly, a ${profile.language} course for ${audience} at level A1. It teaches ${profile.variety}.
Write a new unit in exactly the course's format. Rules:
- Each lesson teaches 6 short, useful phrases, a learner can say them in a real situation. Build on phrases already taught; never assume grammar the course has not shown.
- The last lesson is a review: it reuses this unit's phrases (it may add one or two).
- "speak" is one sentence from the lesson to say out loud; "tip" is a concrete pronunciation tip for it, written for ${audience}, ending "Hear it slowly, then try again."
- "ask" is Maya, the tutor, asking a real question the learner answers in their own words. "accept" lists the word patterns that count as a good answer: lower case, no accents, no punctuation, "_" is any single word. Be generous: list every natural way to answer. "hint" is a model answer that matches one pattern; put "…" where the learner's own detail goes.
- The checkpoint is a short role-play that uses only this unit's phrases: 4 tasks, one turn each, in a natural order. "keys" are words (lower case, no accents) any good answer would contain; "you" is a model answer containing one key.
- The guide explains the grammar and sounds behind the phrases in 2 or 3 short notes, 2 or 3 sound tips, and ${profile.regional}.
- Every checkpoint model answer ("you") replies naturally to the line just before it, and the closing line fits the last answer.
- In "accept" and "keys", also allow short answers (just the detail, like "de _") and feminine forms.
- Hints and model answers use only words the learner has been taught.
- Pronunciation respellings use plain English sounds ("ray-zair-va-SYON"), never letters with accents.
${profile.extra}- Plain, warm English. Short sentences. No jargon. The learners are in ${learnersIn}: no British-only words (punnet, lift, queue, return ticket); use the American word or give both ("lift (elevator)").
Follow the style of the example unit exactly${courseId === "es" ? "" : `, but write in ${profile.language}: the example is from the Spanish course, for its format and tone only`}.`;

async function draft(id: number, topic: string) {
  // Drafts not yet in the course count as taught too, so Unit 6 can build on a Unit 5 still in review.
  const pending = pendingDrafts(id);
  const known = [...units.flatMap((u) => course.unitPhrases(u.id)), ...pending.flatMap((d) => d.lessons.flatMap((l) => l.phrases))].map((p) => p.es);
  const titles = [...units.map((u) => `${u.id}. ${u.title}`), ...pending.map((d) => `${d.id}. ${d.unit.title} (draft)`)];
  // The example is always the Spanish café unit: the most polished unit there is.
  const es = getCourse("es");
  const ex = es.units[1];
  const example = {
    unit: { title: ex.title, goal: ex.goal, example: ex.example, canDo: ex.canDo, icon: ex.icon },
    lessons: ex.lessons.map((title, i) => {
      const c = es.lessonContent(ex.id, i);
      return { title, phrases: c.phrases, speak: c.speak, tip: c.speakTip, ask: c.ask };
    }),
    checkpoint: es.checkpoints[ex.id],
    guide: es.guideFor(ex.id),
  };
  const user = `Write Unit ${id}: "${topic}".

Units so far: ${titles.join("; ")}.
Phrases already taught (the learner knows these): ${known.join(" | ")}

The example unit, Unit ${ex.id}:
${JSON.stringify(example)}`;
  console.log(`Drafting ${profile.language} Unit ${id} (“${topic.split("\n")[0]}”) with Claude. This takes a minute or two…`);
  const t = Date.now();
  const opts = { name: "content_draft", maxTokens: 16000, claude: "claude-opus-5-5", effort: "medium" as const };
  const lessons = await generate(LessonsPart, SYSTEM, `${user}\n\nNow write the unit and its lessons (the checkpoint and guide come next).`, opts);
  console.log("  lessons written; now the checkpoint and the guide…");
  const theUnit = `This unit's lessons, already written:\n${JSON.stringify(lessons)}`;
  const [checkpoint, guide] = await Promise.all([
    generate(Checkpoint, SYSTEM, `${user}\n\n${theUnit}\n\nNow write the unit's checkpoint role-play, using only phrases the learner knows.`, opts),
    generate(Guide, SYSTEM, `${user}\n\n${theUnit}\n\nNow write the unit's guide.`, opts),
  ]);
  const d: Draft = { ...lessons, checkpoint, guide };
  console.log(`Done in ${Math.round((Date.now() - t) / 1000)} s.`);
  mkdirSync(draftsDir, { recursive: true });
  const file = `${draftsDir}/unit-${id}.json`;
  writeFileSync(file, `${JSON.stringify({ id, topic, ...d }, null, 2)}\n`);
  const bad = problems(d);
  console.log(`\nWrote ${file}: ${d.lessons.length} lessons, ${d.lessons.reduce((n, l) => n + l.phrases.length, 0)} phrases.`);
  console.log(bad.length ? `\nFix before applying:\n${bad.map((b) => `  - ${b}`).join("\n")}` : "\nIt passes the draft checks.");
  const r = noReview ? null : await review(d, id, known);
  writeNotes(file, id, bad, warnings(d, known), r);
  console.log(`\nNext: have a ${profile.language} speaker review it, then: npm run content:draft -- --course ${courseId} --apply ${file}`);
}

/* ---------- The base-language layer (English course only) ---------- */

/*
 * `--base es` rewrites the explanation text of an English-course draft in the
 * learner's own language. Only the fields in ENGLISH (glosses, tips, titles,
 * notes, scenes...) are translated; every English line the learner reads, says
 * or is matched against stays exactly as drafted. The result goes to
 * content/drafts/en/base-<code>/unit-N.json. Applying it to the course (the
 * `tr` field on phrases and the per-base fields) is still to do: see
 * content/outlines/base-language.md.
 */
const Translated = z.object({ items: z.array(z.object({ path: z.string(), text: z.string() })) });

async function translateBase(id: number, base: string) {
  const lang = BASE_NAMES[base as keyof typeof BASE_NAMES];
  const src = `${draftsDir}/unit-${id}.json`;
  if (!existsSync(src)) throw new Error(`Draft the unit first: no ${src}.`);
  const draftJson = JSON.parse(readFileSync(src, "utf8"));
  const todo = strings(draftJson).filter(([, field, text]) => ENGLISH.has(field) && text.trim() !== "");
  const system = `You translate the explanation text of Talkly, an English course for ${lang.name} speakers at level A1 to A2, into ${lang.name}. The text is a lesson title, a short gloss of an English phrase, a pronunciation tip, a grammar note or a scene description. Rules:
- Translate the meaning into natural, simple ${lang.name} for a nervous adult beginner. Keep each item as short as the original. Warm, plain, never technical.
- For a gloss of an English phrase (a field called "en"), give what a ${lang.name} speaker would say for the same thing; keep a bracketed note such as "(polite)", in ${lang.name}.
- English words the learner is being taught (inside quotes) stay in English exactly. Do not translate them.
- A pronunciation tip must stay true for a ${lang.name} speaker: you may compare with ${lang.name} sounds, but keep the English example words.
- Return every item, with the same path, in the same order.`;
  console.log(`Translating Unit ${id}'s ${todo.length} explanation lines into ${lang.name}...`);
  const out = await generate(Translated, system, JSON.stringify(todo.map(([path, , text]) => ({ path, text }))), { name: "content_base", maxTokens: 16000, claude: "claude-opus-5-5", effort: "medium" });
  const byPath = new Map(out.items.map((i) => [i.path, i.text]));
  const missing = todo.filter(([path]) => !byPath.get(path)?.trim());
  if (missing.length) throw new Error(`The translation skipped ${missing.length} lines (first: ${missing[0][0]}). Run it again.`);
  const set = (obj: unknown, path: string, text: string) => {
    const keys = path.split(".");
    let o = obj as Record<string, unknown>;
    for (const k of keys.slice(0, -1)) o = o[k] as Record<string, unknown>;
    o[keys[keys.length - 1]] = text;
  };
  for (const [path] of todo) set(draftJson, path, byPath.get(path)!);
  const outDir = `${draftsDir}/base-${base}`;
  mkdirSync(outDir, { recursive: true });
  const file = `${outDir}/unit-${id}.json`;
  writeFileSync(file, `${JSON.stringify(draftJson, null, 2)}\n`);
  console.log(`Wrote ${file}. The English lines are unchanged; ${todo.length} explanation lines are in ${lang.name}.`);
}

/* ---------- Applying a reviewed draft ---------- */

/** A TypeScript literal in the files' own style: {es, en} pairs as p("…", "…"), nulls and empty text left out. */
function lit(v: unknown, pad = ""): string {
  if (v === null || v === undefined) return "undefined";
  if (typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x !== "object" || (x && "es" in x && Object.keys(x).length === 2))) return `[${v.map((x) => lit(x)).join(", ")}]`;
    return `[\n${v.map((x) => `${pad}  ${lit(x, `${pad}  `)},`).join("\n")}\n${pad}]`;
  }
  const o = v as Record<string, unknown>;
  const keys = Object.keys(o).filter((k) => o[k] !== null && o[k] !== undefined && o[k] !== "");
  if (keys.length === 2 && "es" in o && "en" in o) return `p(${JSON.stringify(o.es)}, ${JSON.stringify(o.en)})`;
  const flat = `{ ${keys.map((k) => `${k}: ${lit(o[k])}`).join(", ")} }`;
  if (flat.length <= 160 && !flat.includes("\n")) return flat;
  return `{\n${keys.map((k) => `${pad}  ${k}: ${lit(o[k], `${pad}  `)},`).join("\n")}\n${pad}}`;
}

/** A new course's files start without the p("…", "…") helper the drafted lines use: add it (and its type) before the first unit goes in. */
function withPhraseHelper(src: string) {
  if (src.includes("const p = ") || !/(export const (defs|guides))/.test(src)) return src;
  const typed = src.replace(/import type \{ ([^}]*) \} from "@\/lib\/course\/types";/, (m, names: string) => (names.split(",").map((n) => n.trim()).includes("Phrase") ? m : `import type { ${names}, Phrase } from "@/lib/course/types";`));
  const at = typed.indexOf("*/") + 2; // just after the file's opening comment
  return typed.slice(0, at) + "\n\nconst p = (es: string, en: string): Phrase => ({ es, en });" + typed.slice(at);
}

/** Inserts `text` just before the line that closes the block starting at `start`. */
function insertInBlock(src: string, file: string, start: string, close: string, text: string) {
  const from = src.indexOf(start);
  const at = from < 0 ? -1 : src.indexOf(`\n${close}`, from);
  if (at < 0) throw new Error(`Could not find “${start}” in ${file}; add this unit by hand.`);
  return src.slice(0, at) + `\n${text}` + src.slice(at);
}

function edit(file: string, change: (src: string) => string) {
  writeFileSync(file, change(withPhraseHelper(readFileSync(file, "utf8"))));
  console.log(`  updated ${file}`);
}

function apply(path: string) {
  if (!existsSync(path)) throw new Error(`No draft at ${path}`);
  const { id, ...raw } = JSON.parse(readFileSync(path, "utf8"));
  const d = Draft.parse(raw);
  if (id !== units.length + 1) throw new Error(`The next unit is ${units.length + 1}, but this draft is Unit ${id}.`);
  const bad = problems(d);
  if (bad.length) throw new Error(`Fix the draft first:\n${bad.map((b) => `  - ${b}`).join("\n")}`);
  const tints = ["pink", "peach", "green", "blue", "lilac", "yellow"];
  const name = `unit${id}Def`;

  const { icon, ...about } = d.unit;
  const unit = { id, ...about, status: units.length === 0 ? "current" : "locked", lessons: d.lessons.map((l) => l.title), lessonsDone: 0, icon };
  const line = `{ ${Object.entries(unit).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")} }`;
  edit(`${dir}/units.ts`, (s) => insertInBlock(s, "units.ts", "export const units: Unit[] = [", "];", `  ${line},`));
  edit(`${dir}/lessons.ts`, (s) => {
    s = insertInBlock(s, "lessons.ts", "export const asks: Record<number, Ask[]> = {", "};", `  ${id}: [\n${d.lessons.map((l) => `    ${lit(l.ask)},`).join("\n")}\n  ],`);
    s = insertInBlock(s, "lessons.ts", "export const defs: Record<number, LessonDef[]> = {", "};", `  ${id}: [\n${d.lessons.map((l) => `    ${lit({ speak: l.speak, tip: l.tip, phrases: l.phrases })},`).join("\n")}\n  ],`);
    const twins = d.twins.filter((t) => t.length === 2);
    if (twins.length) s = s.replace(/(const twins: \[string, string\]\[\] = \[)(.*)(\];)/, (_m, a, b, c) => `${a}${[b, ...twins.map((t) => lit(t))].filter(Boolean).join(", ")}${c}`);
    if (d.alsoRight.length) s = insertInBlock(s, "lessons.ts", "const alsoRight: Record<string, string[]> = {", "};", d.alsoRight.map((a) => `  ${JSON.stringify(a.phrase)}: ${lit(a.words)},`).join("\n"));
    return s;
  });
  edit(`${dir}/checkpoints.ts`, (s) => {
    const cp = { ...d.checkpoint, prop: ["coffee", "key", "heart", "suitcase"].includes(d.checkpoint.prop) ? d.checkpoint.prop : "", tint: `var(--tint-${tints[(id - 1) % tints.length]})` };
    const def = `const ${name}: CheckpointDef = ${lit(cp)};\n\n`;
    const at = s.indexOf("export const checkpoints");
    if (at < 0) throw new Error("Could not find the checkpoints list in checkpoints.ts.");
    return (s.slice(0, at) + def + s.slice(at)).replace(/(export const checkpoints[^=\n]*= \{)(.*?)\s*\};/, (_m, head, list) => `${head} ${[list.trim(), `${id}: ${name}`].filter(Boolean).join(", ")} };`);
  });
  edit(`${dir}/guide.ts`, (s) => insertInBlock(s, "guide.ts", "export const guides: Record<number, Guide> = {", "};", `  ${id}: ${lit(d.guide, "  ")},`));
  console.log(`\nUnit ${id} added. Now run: npm test   (the content check confirms it all fits)`);
  console.log("Then: npm run audio -- --dry   to see what the new unit needs recorded.");
}

/* ---------- Command line ---------- */

/** Checks and reviews a draft already written (for example one drafted before the review step existed). */
async function reviewFile(path: string) {
  if (!existsSync(path)) throw new Error(`No draft at ${path}`);
  const { id, ...raw } = JSON.parse(readFileSync(path, "utf8"));
  const d = Draft.parse(raw);
  const known = knownBefore(id);
  writeNotes(path, id, problems(d), warnings(d, known), noReview ? null : await review(d, id, known));
}

try {
  if (args[0] === "--apply") apply(args[1] ?? "");
  else if (args[0] === "--review") await reviewFile(args[1] ?? "");
  else if (baseCode) await translateBase(Number(args[0]), baseCode);
  else {
    const id = Number(args[0]);
    const given = args.slice(1).join(" ").trim();
    if (!Number.isInteger(id)) throw new Error('Usage: npm run content:draft -- [--course <id>] <unit number> "<topic>"');
    const next = units.length + 1 + pendingDrafts(Infinity).length;
    if (id !== next) throw new Error(`The next unit to draft is ${next}.`);
    // A topic typed on the command line wins; otherwise the course's outline says what the unit is.
    await draft(id, given || outlineTopic(courseId, id));
  }
  await flushAiLog(); // the cost of each call reaches the AI log before the script ends
  process.exit(0);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
