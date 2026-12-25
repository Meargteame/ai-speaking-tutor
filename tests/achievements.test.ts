import { test } from "node:test";
import assert from "node:assert/strict";
import { computeTrophies, newlyEarned, valuesOf, tierOf, TROPHIES, type Inputs } from "../src/lib/achievements";
import { bumpDay, mergeEarned } from "../src/lib/progressStore";

const empty: Inputs = { days: {}, longest: 0, courses: [], attempts: [], sessions: [], stories: [], soundScores: [] };
const course = (o: Partial<Inputs["courses"][number]> = {}) => ({ unitsDone: [], lessonsDone: {}, speaking: [], cards: [], ...o });
const by = (rs: ReturnType<typeof computeTrophies>, id: string) => rs.find((r) => r.trophy.id === id)!;

test("a new learner has every trophy locked", () => {
  assert.ok(computeTrophies(empty).every((r) => r.tier === 0));
  assert.equal(TROPHIES.length, 12);
});

test("speaking: first words, and clear voice counts only 80+", () => {
  const rs = computeTrophies({ ...empty, courses: [course({ speaking: [50, 80, 90] }), course({ speaking: [85] })] });
  assert.equal(by(rs, "first-words").tier, 1);
  assert.equal(by(rs, "clear-voice").value, 3);
  assert.equal(by(rs, "clear-voice").tier, 1);
  assert.equal(by(rs, "clear-voice").next, 10);
});

test("tiers step at their thresholds", () => {
  const t = TROPHIES.find((x) => x.id === "days")!;
  assert.deepEqual([6, 7, 29, 30, 100, 400].map((v) => tierOf(t, v)), [0, 1, 1, 2, 3, 3]);
});

test("free talk: first talk and the longest turn count", () => {
  const rs = computeTrophies({ ...empty, sessions: [{ turns: 3 }, { turns: 15 }] });
  assert.equal(by(rs, "first-talk").tier, 1);
  assert.equal(by(rs, "long-turn").tier, 2);
});

test("without a net needs a challenge pass of 60 or more", () => {
  const no = (a: Inputs["attempts"]) => by(computeTrophies({ ...empty, attempts: a }), "no-net").tier;
  assert.equal(no([{ mode: "guided", score: 95 }]), 0);
  assert.equal(no([{ mode: "challenge", score: 59 }]), 0);
  assert.equal(no([{ mode: "challenge", score: 60 }]), 1);
});

test("phrases that stuck are those at stage 3 or later, across courses", () => {
  const cards = (n: number, stage: number) => Array.from({ length: n }, () => ({ stage }));
  const v = valuesOf({ ...empty, courses: [course({ cards: [...cards(6, 3), ...cards(9, 2)] }), course({ cards: cards(5, 5) })] });
  assert.equal(v.stuck, 11);
});

test("sounds, stories, units, days and streak", () => {
  const v = valuesOf({ ...empty, soundScores: [79, 80, 100], stories: [{ best: 66 }, { best: 67 }], courses: [course({ unitsDone: [1, 2, 3] }), course({ unitsDone: [1, 2] })], days: { a: 3, b: 0, c: 0.5 }, longest: 9 });
  assert.deepEqual([v["sound-sharp"], v["good-ear"], v.milestones, v.days, v.steady], [2, 1, 5, 2, 9]);
});

test("a second language counts once a lesson is done in it", () => {
  assert.equal(valuesOf({ ...empty, courses: [course({ lessonsDone: { 1: 2 } }), course()] })["new-tongue"], 1);
  assert.equal(valuesOf({ ...empty, courses: [course({ lessonsDone: { 1: 2 } }), course({ unitsDone: [1] })] })["new-tongue"], 2);
});

test("an earned trophy is never lost, even when the data goes", () => {
  const earned = { days: "2026-12-01", "days:2": "2026-12-20" };
  const r = by(computeTrophies(empty, earned), "days");
  assert.equal(r.tier, 2);
  assert.equal(r.earnedOn, "2026-12-20");
  assert.deepEqual(newlyEarned(computeTrophies(empty, earned), earned, "2026-12-25"), {});
});

test("newly reached tiers get today's date, once", () => {
  const i = { ...empty, days: Object.fromEntries(Array.from({ length: 30 }, (_, k) => [`d${k}`, 5])) };
  const got = newlyEarned(computeTrophies(i), {}, "2026-12-25");
  assert.deepEqual(got, { days: "2026-12-25", "days:2": "2026-12-25" });
  assert.deepEqual(newlyEarned(computeTrophies(i, got), got, "2026-12-26"), {});
});

test("merging earned records keeps every trophy and the earlier day", () => {
  assert.deepEqual(mergeEarned({ a: "2026-12-05", b: "2026-12-01" }, { a: "2026-12-02", c: "2026-12-09" }), { a: "2026-12-02", b: "2026-12-01", c: "2026-12-09" });
});

test("per-day history keeps earlier days (lessons and checkpoints)", () => {
  const h = bumpDay({ "2026-12-23": 2, "2026-12-24": 1 }, "2026-12-25");
  assert.deepEqual(h, { "2026-12-23": 2, "2026-12-24": 1, "2026-12-25": 1 });
  assert.deepEqual(bumpDay(h, "2026-12-25")["2026-12-25"], 2);
  assert.deepEqual(bumpDay(undefined, "2026-12-25"), { "2026-12-25": 1 });
});
