/*
 * End-to-end test of the learning engine against a running dev server and the
 * real database: signs up a throwaway learner, uses every AI feature over HTTP,
 * syncs data, rebuilds the learner model / review suggestions / daily plan from
 * what the server stored, checks the AI log and usage limit, then deletes the
 * learner. Real AI calls (development uses the cheapest Gemini).
 *
 *   npm run test:e2e                      (server on http://localhost:3001)
 *   E2E_BASE=http://localhost:3000 npm run test:e2e
 */
import { test, after } from "node:test";
import assert from "node:assert/strict";
import { pool } from "@/lib/db";
import { buildLearnerModel } from "@/lib/engine/learner";
import { suggestCards } from "@/lib/engine/review";
import { planDay } from "@/lib/engine/plan";
import { getCourse } from "@/lib/course";

const BASE = process.env.E2E_BASE ?? "http://localhost:3001";
const stamp = Date.now();
const email = `e2e-${stamp}@example.test`;
let cookie = "";
let userId = "";
const startedAt = new Date();

async function call(path: string, init: { method?: string; body?: unknown; raw?: boolean } = {}) {
  const res = await fetch(BASE + path, {
    method: init.method ?? (init.body === undefined ? "GET" : "POST"),
    headers: { "Content-Type": "application/json", Origin: process.env.BETTER_AUTH_URL || BASE, ...(cookie ? { Cookie: cookie } : {}) },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
  const set = res.headers.getSetCookie?.() ?? [];
  if (set.length) cookie = set.map((c) => c.split(";")[0]).join("; ");
  return res;
}
const json = async (r: Response) => { const t = await r.text(); try { return JSON.parse(t); } catch { throw new Error(`HTTP ${r.status}, not JSON: ${t.slice(0, 200)}`); } };

after(async () => {
  if (userId) {
    await pool.query(`delete from "aiUsage" where "subject" like $1`, [`u:${userId}%`]);
    await pool.query(`delete from "user" where "id" = $1`, [userId]);
    const left = (await pool.query(`select count(*)::int n from "user" where "email" like 'e2e-%@example.test'`)).rows[0].n;
    console.log(`cleanup: test learner deleted (e2e users left: ${left})`);
  }
  await pool.end();
});

test("server is up and signed-out AI routes are guarded", async () => {
  const r = await call("/api/talk", { body: { said: null } });
  assert.equal(r.status, 401);
});

test("sign up a throwaway learner", async () => {
  const r = await call("/api/auth/sign-up/email", { body: { email, password: `E2e-${stamp}-pass!`, name: "E2E Learner" } });
  const b = await json(r);
  assert.equal(r.status, 200, JSON.stringify(b));
  userId = b.user?.id;
  assert.ok(userId && cookie, "got a user id and a session cookie");
});

test("checkpoint: opening line, then a turn that completes tasks", async () => {
  const open = await json(await call("/api/checkpoint", { body: { unitId: 1, history: [], said: null, done: [], mode: "guided" } }));
  assert.ok(open.reply?.es, `opening reply: ${JSON.stringify(open)}`);
  assert.deepEqual(open.met, []);

  const said = "¡Hola! Me llamo Ana y soy de Canadá.";
  const turn = await json(await call("/api/checkpoint", { body: { unitId: 1, history: [{ who: "waiter", es: open.reply.es }], said, done: [], mode: "guided" } }));
  assert.ok(turn.reply?.es, `turn reply: ${JSON.stringify(turn)}`);
  for (const t of ["greet", "name", "from"]) assert.ok(turn.met.includes(t), `grader should mark "${t}" (met: ${turn.met})`);
  assert.ok(!turn.met.includes("ask"), "didn't ask how she is, so 'ask' must not be met");
  assert.equal(turn.over, false);

  const last = await json(await call("/api/checkpoint", { body: { unitId: 1, history: [{ who: "waiter", es: open.reply.es }, { who: "you", es: said }, { who: "waiter", es: turn.reply.es }], said: "¿Y tú, cómo estás?", done: turn.met, mode: "guided" } }));
  assert.ok(last.met.includes("ask"), `'ask' should be met now (met: ${last.met})`);
  assert.equal(last.over, true, "all four tasks done, so the checkpoint is over");
});

test("checkpoint: wrong unit is rejected", async () => {
  assert.equal((await call("/api/checkpoint", { body: { unitId: 999 } })).status, 400);
});

test("free talk: one plain reply, with a correction for a clear mistake", async () => {
  const r = await call("/api/talk", { body: { history: [{ who: "lucia", es: "¡Hola! ¿Cómo estás?" }], said: "Yo es muy bien, gracias.", facts: [] } });
  const b = await json(r);
  assert.equal(r.status, 200, JSON.stringify(b));
  assert.ok(b.reply?.es && b.reply?.en, "reply in Spanish with English");
  assert.ok(b.correction, `expected a correction for "Yo es" (got ${JSON.stringify(b.correction)})`);
});

test("free talk: streaming sends growing partials, then done", async () => {
  const r = await call("/api/talk", { body: { history: [], said: null, scenario: "taxi", stream: true } });
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type") ?? "", /ndjson/);
  const lines = (await r.text()).trim().split("\n").map((l) => JSON.parse(l));
  const partials = lines.filter((l) => l.t === "es");
  const done = lines.at(-1);
  assert.equal(done.t, "done", `last line: ${JSON.stringify(done)}`);
  assert.ok(partials.length >= 1, "at least one partial before done");
  for (let i = 1; i < partials.length; i++) assert.ok(partials[i].es.length > partials[i - 1].es.length, "partials only grow");
  assert.ok(done.reply.es.startsWith(partials.at(-1).es.slice(0, 10)), "final reply matches what was streamed");
});

test("translator: English in, Spanish lesson out", async () => {
  const r = await call("/api/translate", { body: { text: "Where is the train station?" } });
  const b = await json(r);
  assert.equal(r.status, 200, JSON.stringify(b));
  assert.match(b.spanish, /estaci[oó]n/i);
  assert.equal((await call("/api/translate", { body: { text: "" } })).status, 400);
});

test("sync: progress and practice data round-trip, older copies lose", async () => {
  const today = new Date().toISOString().slice(0, 10);
  const saved = { unitsDone: [], lessonsDone: { 1: [1, 2, 3] }, days: { [today]: 12 }, streak: 1, longest: 1, lastDay: today, minutesSpoken: 6, cards: {}, speaking: [], dailyGoal: 10 };
  assert.equal((await call("/api/progress", { method: "PUT", body: saved })).status, 200);
  const now = Date.now();
  const talk = [{ at: new Date().toISOString(), title: "Taxi", scenario: "taxi", turns: 6, minutes: 4, goalsMet: 1, goalsTotal: 3, fixes: [{ youSaid: "Yo es bien", tryInstead: "Yo estoy bien", en: "I'm fine", why: "estar for how you feel" }] }];
  const cps = { 1: [{ at: new Date().toISOString(), mode: "guided", tasks: 4, total: 4, hints: 0, skips: 0, fixes: 0, turns: 3, minutes: 2, score: 100, ai: true }] };
  for (const [namespace, data] of [["talk", talk], ["checkpoints", cps]] as const) {
    const b = await json(await call("/api/learner", { method: "PUT", body: { namespace, data, updatedAt: now } }));
    assert.deepEqual(b, { ok: true, saved: true });
  }
  const stale = await json(await call("/api/learner", { method: "PUT", body: { namespace: "talk", data: [], updatedAt: now - 60_000 } }));
  assert.equal(stale.saved, false, "an older copy must not overwrite a newer one");
  assert.equal((await call("/api/learner", { method: "PUT", body: { namespace: "nope", data: {} } })).status, 400);

  const back = await json(await call("/api/learner"));
  assert.equal(back.items.talk.data.length, 1);
  assert.equal((await json(await call("/api/progress"))).data.minutesSpoken, 6);
});

test("engine: learner model, review suggestions and daily plan from the stored data", async () => {
  const today = new Date().toISOString().slice(0, 10);
  const saved = (await json(await call("/api/progress"))).data;
  const items = (await json(await call("/api/learner"))).items;
  const model = buildLearnerModel({ course: getCourse("es"), saved, talk: items.talk.data, checkpoints: items.checkpoints.data }, today);
  assert.equal(Object.keys(model.skills).length, 6, "all six skills built");
  assert.ok(model.skills.conversation && model.skills.speaking, "conversation and speaking scored from synced data");
  const cards = suggestCards({ course: getCourse("es"), cards: {}, seen: [], talk: items.talk.data });
  assert.ok(cards.some((c) => c.source === "fix" && /estoy bien/i.test(c.es)), `the talk fix becomes a review card (${JSON.stringify(cards)})`);
  const plan = planDay({ dailyGoal: 10, dueReview: cards.length, reviewedToday: false, lesson: { unit: 1, title: "Next lesson" }, checkpoint: null, checkpointToday: true, focus: model.nextFocus, weakSound: null, story: null, premium: false, done: { sound: false, story: false, talk: false } });
  assert.ok(plan.length >= 1 && plan.length <= 4, `plan has 1–4 items (${plan.map((p) => p.kind)})`);
  assert.ok(plan.some((p) => p.kind === "review"), "due reviews are in the plan");
});

test("AI log and daily usage recorded this run's calls", async () => {
  await new Promise((r) => setTimeout(r, 1500)); // the log write is fire-and-forget
  const log = (await pool.query(`select "feature", "provider", "model", "ok" from "aiCall" where "at" >= $1`, [startedAt])).rows;
  const features = new Set(log.map((r) => r.feature));
  for (const f of ["checkpoint_grade", "checkpoint_reply", "free_talk", "translation"]) assert.ok(features.has(f), `logged ${f} (have ${[...features]})`);
  const used = (await pool.query(`select coalesce(sum("calls"),0)::int n from "aiUsage" where "subject" = $1`, [`u:${userId}`])).rows[0].n;
  assert.ok(used >= 6, `usage counted (${used})`);
  const failed = log.filter((r) => !r.ok).length;
  console.log(`AI calls this run: ${log.length} (${failed} failed attempts) via ${[...new Set(log.map((r) => `${r.provider}/${r.model}`))].join(", ")}`);
});

test("daily limit: over the limit gets a 429 with a message", async () => {
  await pool.query(`update "aiUsage" set "calls" = 100000 where "subject" = $1 and "day" = current_date`, [`u:${userId}`]);
  const r = await call("/api/translate", { body: { text: "Hello" } });
  const b = await json(r);
  assert.equal(r.status, 429);
  assert.equal(b.error, "limit");
  assert.ok(b.message);
});

test("speaking check: Claude Haiku judges meaning, instant rules skip AI", async () => {
  await pool.query(`delete from "aiUsage" where "subject" = $1`, [`u:${userId}`]); // the limit test above used up the day
  const exact = await json(await call("/api/speak-check", { body: { mode: "repeat", target: "Perdone, ¿dónde está el hotel?", heard: "perdone donde esta el hotel" } }));
  assert.deepEqual([exact.ok, exact.by], [true, "rules"]);
  const vengo = await json(await call("/api/speak-check", { body: { mode: "answer", question: "¿De dónde eres?", accept: ["soy de _", "vivo en _"], heard: "Vengo de México" } }));
  assert.equal(vengo.ok, true, `"Vengo de México" answers the question (${JSON.stringify(vengo)})`);
  const wrong = await json(await call("/api/speak-check", { body: { mode: "repeat", target: "Perdone, ¿dónde está el hotel?", heard: "perdone donde esta el hospital" } }));
  assert.equal(wrong.ok, false, `"hospital" is not "hotel" (${JSON.stringify(wrong)})`);
  assert.match(wrong.feedback, /hotel/i);
});

test("speech allowance: transcription is capped per day in the database (no Gemini call once over)", async () => {
  const wav = Buffer.alloc(44 + 3200); // 0.1 s of silence, 16 kHz mono 16-bit
  wav.write("RIFF", 0); wav.writeUInt32LE(36 + 3200, 4); wav.write("WAVE", 8); wav.write("fmt ", 12);
  wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(16000, 24);
  wav.writeUInt32LE(32000, 28); wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36); wav.writeUInt32LE(3200, 40);
  await pool.query(`insert into "aiUsage" ("subject","day","calls") values ($1, current_date, 100000)
    on conflict ("subject","day") do update set "calls" = 100000`, [`u:${userId}|speech`]);
  const res = await fetch(`${BASE}/api/transcribe?lang=es-ES`, { method: "POST", headers: { "Content-Type": "audio/wav", Cookie: cookie, Origin: process.env.BETTER_AUTH_URL || BASE }, body: new Uint8Array(wav) });
  const b = await json(res);
  assert.equal(res.status, 429);
  assert.equal(b.error, "limit");
  assert.match(b.message, /speaking checks/);
  const ai = (await pool.query(`select "calls" from "aiUsage" where "subject" = $1 and "day" = current_date`, [`u:${userId}`])).rows[0]?.calls ?? 0;
  assert.ok(ai < 100000, "the AI allowance is separate from the speech one");
});

// Runs last: it deletes the test learner.
test("own data: learner downloads everything, then deletes the account and every row goes", async () => {
  const exp = await call("/api/account");
  assert.equal(exp.status, 200);
  assert.match(exp.headers.get("content-disposition") ?? "", /attachment/);
  const data = await json(exp);
  assert.equal(data.user.email, email);
  assert.ok(data.progress && data.learnerData.length >= 2, "progress and practice data included");
  assert.doesNotMatch(JSON.stringify(data), /password|"token"/i, "no login secrets in the export");

  const wrong = await call("/api/account", { method: "DELETE", body: { confirm: "someone@else.test" } });
  assert.equal(wrong.status, 400);
  const ok = await json(await call("/api/account", { method: "DELETE", body: { confirm: email.toUpperCase() } }));
  assert.deepEqual(ok, { ok: true });

  const left = async (sql: string, arg: string) => (await pool.query(sql, [arg])).rows[0].n as number;
  assert.equal(await left(`select count(*)::int n from "user" where "id" = $1`, userId), 0);
  for (const t of ["progress", "learnerData", "session", "account"]) assert.equal(await left(`select count(*)::int n from "${t}" where "userId" = $1`, userId), 0, `${t} rows removed`);
  assert.equal(await left(`select count(*)::int n from "aiUsage" where "subject" like $1`, `u:${userId}%`), 0, "usage rows removed");
  const log = (await pool.query(`select "action", "targetEmail" from "adminAction" where "targetUserId" = $1`, [userId])).rows;
  assert.deepEqual(log, [{ action: "account.self_delete", targetEmail: null }], "logged without the email");
  assert.equal((await call("/api/account")).status, 401, "the old session no longer works");
  await pool.query(`delete from "adminAction" where "targetUserId" = $1`, [userId]); // test cleanup
});
