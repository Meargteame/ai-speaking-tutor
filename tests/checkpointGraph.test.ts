import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_EXCHANGES, runCheckpointTurn, type TurnDeps, type TurnInput } from "../src/lib/engine/checkpointGraph";
import { getCourse } from "../src/lib/course";

const { checkpoints } = getCourse("es");

const cp = checkpoints[1];
const ids = cp.tasks.map((t) => t.id);
const none = { met: [], evidence: {}, correction: null, facts: [] };

function fake(opts: { met?: string[]; lines?: { es: string; en: string; hint: string }[] } = {}) {
  const calls = { grade: 0, reply: [] as { simpler: boolean; retry: boolean; over: boolean }[] };
  const lines = [...(opts.lines ?? [{ es: "¿Cómo te llamas?", en: "What's your name?", hint: "Me llamo…" }])];
  const deps: TurnDeps = {
    grade: async () => { calls.grade++; return { ...none, met: opts.met ?? [] }; },
    reply: async (s) => { calls.reply.push({ simpler: s.simpler, retry: s.retry, over: s.over }); return lines.length > 1 ? lines.shift()! : lines[0]; },
  };
  return { deps, calls };
}
const input = (o: Partial<TurnInput> = {}): TurnInput => ({ cp, history: [], said: "hola", done: [], known: [], mode: "guided", stuck: 0, ...o });

test("opening turn: no grading, just a line", async () => {
  const { deps, calls } = fake();
  const r = await runCheckpointTurn(deps, input({ said: null }));
  assert.equal(calls.grade, 0);
  assert.equal(r.reply?.es, "¿Cómo te llamas?");
  assert.equal(r.over, false);
  assert.equal(r.stuck, 0);
});

test("progress resets the stuck count", async () => {
  const { deps } = fake({ met: [ids[0]] });
  const r = await runCheckpointTurn(deps, input({ stuck: 1 }));
  assert.deepEqual(r.met, [ids[0]]);
  assert.equal(r.stuck, 0);
  assert.equal(r.autoHint, false);
});

test("two turns without progress: simpler line and an automatic hint", async () => {
  const { deps, calls } = fake();
  const r = await runCheckpointTurn(deps, input({ stuck: 1 }));
  assert.equal(r.stuck, 2);
  assert.equal(calls.reply[0].simpler, true);
  assert.equal(r.autoHint, true);
  assert.equal(r.hint, "Me llamo…");
});

test("no automatic hint in challenge mode", async () => {
  const { deps } = fake();
  const r = await runCheckpointTurn(deps, input({ stuck: 1, mode: "challenge" }));
  assert.equal(r.autoHint, false);
});

test("all tasks done ends it, with no hint", async () => {
  const { deps, calls } = fake({ met: [ids[ids.length - 1]] });
  const r = await runCheckpointTurn(deps, input({ done: ids.slice(0, -1) }));
  assert.equal(r.over, true);
  assert.equal(calls.reply[0].over, true);
  assert.equal(r.hint, undefined);
});

test("too many exchanges ends it", async () => {
  const history = Array.from({ length: MAX_EXCHANGES - 1 }, () => [{ who: "waiter" as const, es: "¿Y tú?" }, { who: "you" as const, es: "no sé" }]).flat();
  const r = await runCheckpointTurn(fake().deps, input({ history }));
  assert.equal(r.over, true);
});

test("an empty or repeated line is retried once", async () => {
  const history = [{ who: "waiter" as const, es: "¡Hola! ¿Cómo te llamas?" }];
  const { deps, calls } = fake({ lines: [{ es: "Hola, ¿cómo te llamas?", en: "", hint: "" }, { es: "¿Eres de aquí?", en: "Are you from here?", hint: "Soy de…" }] });
  const r = await runCheckpointTurn(deps, input({ history }));
  assert.equal(calls.reply.length, 2);
  assert.equal(calls.reply[1].retry, true);
  assert.equal(r.reply?.es, "¿Eres de aquí?");
});

test("gives up after the retry and returns no reply", async () => {
  const { deps, calls } = fake({ lines: [{ es: "  ", en: "", hint: "" }] });
  const r = await runCheckpointTurn(deps, input());
  assert.equal(calls.reply.length, 2);
  assert.equal(r.reply, null);
});
