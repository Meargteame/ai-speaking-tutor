/*
 * Writes one readable file per course for a native speaker to check:
 *
 *   npm run content:export -- es      ->  content/native-review/es.md
 *
 * Everything a learner hears or reads in Spanish or French, unit by unit,
 * with the English next to it and a box to tick. Free: no AI calls.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { getCourse, isCourseId } from "@/lib/course";

const id = process.argv[2] ?? "es";
if (!isCourseId(id)) throw new Error(`Unknown course "${id}"`);
const c = getCourse(id);
const out: string[] = [
  `# ${c.meta.language} (${c.meta.variety}): native-speaker read`,
  "",
  "How to use: read each line aloud. If it sounds wrong, unnatural or too formal or too casual, write the better version after the line, or put a note in the Comments line. Skip what is fine.",
  "",
];
const row = (es: string, en: string) => `- [ ] ${es}  —  _${en}_`;

for (const u of c.units) {
  out.push(`## Unit ${u.id}: ${u.title}`, "");
  (c.defs[u.id] ?? []).forEach((d, i) => {
    out.push(`### Lesson ${i + 1}`, row(d.speak.es, d.speak.en), ...d.phrases.map((p) => row(p.es, p.en)), `Tip: ${d.tip}`, "");
  });
  const cp = c.checkpoints[u.id];
  if (cp) {
    out.push(`### Checkpoint: ${cp.title}`);
    for (const t of cp.turns) out.push(row(t.waiter, t.en), `  - Learner says: ${t.you}`);
    out.push("");
  }
  const g = c.guides[u.id];
  if (g) {
    out.push("### Guide");
    for (const n of g.notes) out.push(`**${n.title}**`, n.text, ...n.examples.map((p) => row(p.es, p.en)));
    for (const s of g.sounds) out.push(`- Sound: ${s.word}: ${s.tip}`);
    out.push("");
  }
  for (const s of c.stories.filter((x) => x.unit === u.id)) {
    out.push(`### Story: ${s.title}`, ...s.lines.map((l) => row(`${l.who}: ${l.es}`, l.en)), "");
  }
  out.push("Comments:", "", "---", "");
}
mkdirSync("content/native-review", { recursive: true });
writeFileSync(`content/native-review/${id}.md`, out.join("\n"));
console.log(`content/native-review/${id}.md: ${out.length} lines`);
