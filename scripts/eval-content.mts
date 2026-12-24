/*
 * Scores a course with the checks a machine can do, free and in seconds:
 *
 *   npm run content:eval -- --course es            one line per unit, problems listed below
 *   npm run content:eval -- --course es --save     keeps the result as the baseline (content/eval/es.json)
 *   npm run content:eval -- --course es --drafts   scores the drafts in content/drafts too
 *
 * A new language or a changed drafting prompt is judged by running this before
 * and after: a unit that scored 0 problems must still score 0. Exits 1 if there
 * are problems, or more than the baseline.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { getCourse, getDraftCourse, isCourseId, type Course } from "@/lib/course";
import { fitsPattern, heardAny } from "@/lib/speechMatch";
import { norm } from "@/lib/textNorm";
import { BRITISH, PROFILE } from "./contentRules";

const args = process.argv.slice(2);
const flag = (f: string) => args.includes(f);
const id = args[args.indexOf("--course") + 1] ?? "es";
if (!isCourseId(id)) throw new Error(`Unknown course "${id}"`);
const course: Course = flag("--drafts") ? getDraftCourse(id) : getCourse(id);

const bare = (w: string) => w.replace(/[¿?¡!,.]/g, "").toLowerCase();

/** Everything the learner has met by `unit`: phrases, guide examples and the glossary. */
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

const jaccard = (a: string, b: string) => {
  const x = new Set(norm(a).split(" ")), y = new Set(norm(b).split(" "));
  const both = [...x].filter((w) => y.has(w)).length;
  return both / (x.size + y.size - both || 1);
};

type Row = { unit: number; title: string; problems: string[] };
const rows: Row[] = [];
const avoid = PROFILE[id].avoid;

for (const u of course.units) {
  const p: string[] = [];
  const known = vocabUpTo(u.id);
  const english: string[] = [];

  // Stories
  const stories = course.stories.filter((s) => s.unit === u.id);
  for (const s of stories) {
    const voices = new Set(s.lines.map((l) => course.storyVoices[l.who]));
    if (s.lines.some((l) => !course.storyVoices[l.who])) p.push(`story ${s.id}: a speaker has no voice`);
    if (voices.size > 3) p.push(`story ${s.id}: more than 3 voices`);
    english.push(s.title, s.intro, ...s.lines.map((l) => l.en), ...s.questions.flatMap((q) => [q.q, ...q.options]));
    for (const l of s.lines) {
      if (/[;:()"“”«»—–…]|\.\.|\s[?!]|[?!]\S*\s*[?!]/.test(l.es.replace(/ [?!:;]/g, (m) => (id === "fr" ? "" : m)))) p.push(`story ${s.id}: stray mark in “${l.es}”`);
      for (const raw of l.es.split(" ")) {
        const w = bare(raw);
        if (!w) continue;
        const parts = norm(w).split(" ");
        if (!course.glossary[w]) p.push(`story ${s.id}: “${w}” has no meaning in the glossary`);
        for (const part of parts) if (!known.has(part) && !Object.keys(course.storyVoices).some((n) => norm(n) === norm(w))) p.push(`story ${s.id}: “${w}” is not taught yet`);
        if (avoid[norm(w)]) p.push(`story ${s.id}: “${w}” is not ${PROFILE[id].variety}: use ${avoid[norm(w)]}`);
      }
    }
    for (const q of s.questions) if (q.options.length !== 3 || !(q.answer in q.options)) p.push(`story ${s.id}: question “${q.q}” is malformed`);
  }
  for (let i = 0; i < stories.length; i++) for (let j = i + 1; j < stories.length; j++) {
    if (stories[i].level === stories[j].level) continue;
    if (jaccard(stories[i].intro, stories[j].intro) > 0.5 || stories[i].title === stories[j].title) p.push(`stories ${stories[i].id} and ${stories[j].id} start from the same premise`);
  }

  // Checkpoint
  const cp = course.checkpoints[u.id];
  if (cp) {
    const done = new Set(cp.turns.map((t) => t.completes));
    for (const t of cp.tasks) if (!done.has(t.id)) p.push(`checkpoint: task “${t.id}” is never completed by a turn`);
    cp.turns.forEach((t, i) => {
      if (!heardAny([t.you], t.keys)) p.push(`checkpoint turn ${i + 1}: the model answer “${t.you}” matches none of its keys`);
      for (const k of t.keys) {
        if (/^[^0-9]$/.test(norm(k))) p.push(`checkpoint turn ${i + 1}: key “${k}” is too short and matches almost anything`);
        if (norm(k) !== k) p.push(`checkpoint turn ${i + 1}: key “${k}” should be written as “${norm(k)}”`);
      }
      english.push(t.en, t.note ?? "");
    });
    english.push(cp.title, cp.scene, cp.headline, ...cp.tasks.flatMap((t) => [t.label, t.doneWhen]));
  } else p.push("no checkpoint");
  if (!course.guideFor(u.id)) p.push("no guide");

  // Lessons: the model answer to Maya's question must be accepted, and every lesson needs a question
  (course.asks[u.id] ?? []).forEach((a, i) => {
    const sample = a.hint.replaceAll("…", "Kenia");
    if (!fitsPattern([sample], a.accept)) p.push(`lesson ${i + 1}: the model answer “${a.hint}” is not accepted by its own patterns`);
    for (const pat of a.accept) if (!pat.includes("_") && !/^(xs|s|m|l|xl)$/i.test(pat) && /^[a-z0-9]$/.test(norm(pat))) p.push(`lesson ${i + 1}: pattern “${pat}” is one letter and matches almost anything`);
    english.push(a.en, a.tip, a.replyEn);
  });
  for (const d of course.defs[u.id] ?? []) english.push(d.tip, ...[d.speak, ...d.phrases].map((x) => x.en));

  // English must be American
  for (const t of english) for (const [re, use] of BRITISH) if (re.test(t)) p.push(`British English in “${t.slice(0, 60)}”: use ${use}`);
  rows.push({ unit: u.id, title: u.title, problems: [...new Set(p)] });
}

// The phrasebook is not tied to a unit: its English must be American too.
const book = course.phrasebook.flatMap((c) => c.phrases.map((x) => x.en));
for (const t of book) for (const [re, use] of BRITISH) if (re.test(t)) rows[0].problems.push(`phrasebook: British English in “${t.slice(0, 60)}”: use ${use}`);

const total = rows.reduce((n, r) => n + r.problems.length, 0);
console.log(`${course.meta.language}: ${course.units.length} units, ${total} problems\n`);
for (const r of rows) console.log(`Unit ${String(r.unit).padStart(2)}  ${r.problems.length === 0 ? "ok" : `${String(r.problems.length).padStart(3)} problems`}  ${r.title}`);
for (const r of rows.filter((x) => x.problems.length)) {
  console.log(`\nUnit ${r.unit}: ${r.title}`);
  for (const m of r.problems) console.log(`  - ${m}`);
}

const file = `content/eval/${id}.json`;
const counts = Object.fromEntries(rows.map((r) => [r.unit, r.problems.length]));
if (flag("--save")) {
  mkdirSync("content/eval", { recursive: true });
  writeFileSync(file, JSON.stringify({ total, counts }, null, 2) + "\n");
  console.log(`\nSaved the baseline to ${file}`);
} else if (existsSync(file)) {
  const base = JSON.parse(readFileSync(file, "utf8")) as { total: number; counts: Record<string, number> };
  const worse = rows.filter((r) => r.problems.length > (base.counts[r.unit] ?? 0));
  console.log(`\nBaseline: ${base.total} problems. Now: ${total}.${worse.length ? ` Worse in unit ${worse.map((r) => r.unit).join(", ")}.` : ""}`);
  if (worse.length) process.exitCode = 1;
} else if (total) process.exitCode = 1;
