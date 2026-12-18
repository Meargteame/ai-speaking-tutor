/*
 * Eval for the checkpoint grader: npm run eval [-- --unit 2 --only gemini --concurrency 4]
 * Sends every case through the real grading code (src/lib/engine/grade.ts),
 * compares the tasks it marked with the expected ones, and prints a score.
 * Fails (exit 1) when fewer than 90% of cases are exactly right.
 * Costs one AI call per case. Results are saved to evals/results/.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gradeTurn, type Line } from "@/lib/engine/grade";
import { getCourse } from "@/lib/course";

const course = getCourse("es");
const { checkpoints } = course;

type Case = { id: string; said: string; expect: string[]; alsoOk?: string[]; done?: string[]; history?: Line[]; expectCorrection?: boolean };
type Suite = { units: { unit: number; history: Line[]; cases: Case[] }[] };
type Result = { id: string; unit: number; said: string; expect: string[]; got: string[]; pass: boolean; falsePositive: string[]; missed: string[]; correction: boolean | null; expectCorrection?: boolean; ms: number; error?: string };

const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : undefined; };
const PASS_RATE = 0.9;
const onlyUnit = arg("unit") ? Number(arg("unit")) : null;
const only = arg("only");
const concurrency = Number(arg("concurrency") ?? 4);
if (only === "gemini") { process.env.ANTHROPIC_API_KEY = ""; process.env.AI_PROVIDER = "gemini"; }
if (only === "claude") { process.env.GEMINI_API_KEY = ""; process.env.GOOGLE_API_KEY = ""; process.env.AI_PROVIDER = "claude"; }

const suite = JSON.parse(readFileSync(new URL("./checkpoint-grader.json", import.meta.url), "utf8")) as Suite;
const jobs = suite.units.filter((u) => onlyUnit === null || u.unit === onlyUnit).flatMap((u) => u.cases.map((c) => ({ u, c })));

async function runOne({ u, c }: (typeof jobs)[number]): Promise<Result> {
  const cp = checkpoints[u.unit];
  const t = Date.now();
  try {
    const g = await gradeTurn(course, cp, c.history ?? u.history, c.said, c.done ?? []);
    const got = [...g.met].sort();
    const expect = [...c.expect].sort();
    const falsePositive = got.filter((x) => !expect.includes(x) && !(c.alsoOk ?? []).includes(x));
    const missed = expect.filter((x) => !got.includes(x));
    return { id: c.id, unit: u.unit, said: c.said, expect, got, pass: falsePositive.length === 0 && missed.length === 0, falsePositive, missed, correction: !!g.correction, expectCorrection: c.expectCorrection, ms: Date.now() - t };
  } catch (e) {
    return { id: c.id, unit: u.unit, said: c.said, expect: c.expect, got: [], pass: false, falsePositive: [], missed: c.expect, correction: null, expectCorrection: c.expectCorrection, ms: Date.now() - t, error: e instanceof Error ? e.message : String(e) };
  }
}

async function main() {
  console.log(`Checkpoint grader eval: ${jobs.length} cases${onlyUnit ? ` (unit ${onlyUnit})` : ""}${only ? `, ${only} only` : ""}\n`);
  const results: Result[] = [];
  let next = 0;
  await Promise.all(Array.from({ length: Math.max(1, concurrency) }, async () => {
    while (next < jobs.length) { const j = jobs[next++]; const r = await runOne(j); results.push(r); process.stdout.write(r.pass ? "." : "x"); }
  }));
  results.sort((a, b) => a.unit - b.unit || a.id.localeCompare(b.id));
  console.log("\n");

  for (const r of results.filter((x) => !x.pass)) {
    console.log(`✗ ${r.id}  "${r.said}"`);
    console.log(r.error ? `    error: ${r.error}` : `    expected [${r.expect.join(", ")}]  got [${r.got.join(", ")}]${r.falsePositive.length ? `  wrongly marked: ${r.falsePositive.join(", ")}` : ""}${r.missed.length ? `  missed: ${r.missed.join(", ")}` : ""}`);
  }

  const passed = results.filter((r) => r.pass).length;
  const rate = passed / results.length;
  const fp = results.reduce((n, r) => n + r.falsePositive.length, 0);
  const fn = results.reduce((n, r) => n + r.missed.length, 0);
  const errors = results.filter((r) => r.error).length;
  const wantFix = results.filter((r) => r.expectCorrection);
  const fixed = wantFix.filter((r) => r.correction).length;
  const avg = Math.round(results.reduce((n, r) => n + r.ms, 0) / results.length);
  console.log(`\nExactly right:   ${passed}/${results.length} (${Math.round(rate * 100)}%)   target ${PASS_RATE * 100}%`);
  console.log(`Wrongly marked:  ${fp} task(s)   (the worst kind: a learner gets credit they didn't earn)`);
  console.log(`Missed:          ${fn} task(s)`);
  if (wantFix.length) console.log(`Corrections:     ${fixed}/${wantFix.length} expected mistakes were corrected`);
  if (errors) console.log(`Errors:          ${errors} call(s) failed`);
  for (const u of [...new Set(results.map((r) => r.unit))]) { const ur = results.filter((r) => r.unit === u); console.log(`  Unit ${u}: ${ur.filter((r) => r.pass).length}/${ur.length}`); }
  console.log(`Average time:    ${avg} ms per case`);

  mkdirSync(new URL("./results/", import.meta.url), { recursive: true });
  const file = new URL(`./results/grader-${new Date().toISOString().replace(/[:.]/g, "-")}.json`, import.meta.url);
  writeFileSync(file, JSON.stringify({ at: new Date().toISOString(), only: only ?? "default", rate, passed, total: results.length, falsePositives: fp, missed: fn, results }, null, 2));
  console.log(`Saved: evals/results/${file.pathname.split("/").pop()}`);
  process.exit(rate >= PASS_RATE ? 0 : 1);
}
void main();
