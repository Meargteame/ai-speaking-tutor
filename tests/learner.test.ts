import { test } from "node:test";
import assert from "node:assert/strict";
import { buildLearnerModel, trendOf, type LearnerInput } from "../src/lib/engine/learner";
import { getCourse } from "../src/lib/course";

const course = getCourse("es");

const TODAY = "2026-12-15";
const base: LearnerInput["saved"] = { unitsDone: [], lessonsDone: {}, days: {}, streak: 0, longest: 0, minutesSpoken: 0, cards: {}, speaking: [], dailyGoal: 10 };
const card = (es: string, stage: number, misses = 0) => ({ es, en: es, stage, due: TODAY, misses }) as never;
const day = (n: number) => { const d = new Date(Date.UTC(2026, 11, 15 - n)); return d.toISOString().slice(0, 10); };

test("brand-new learner has no scores and no focus", () => {
  const m = buildLearnerModel({ course, saved: base }, TODAY);
  for (const s of Object.values(m.skills)) assert.equal(s.score, null, s.id);
  assert.equal(m.nextFocus, null);
  assert.deepEqual(m.weakSpots, []);
  assert.equal(m.level.label, "Just starting");
});

test("strong speaker with a weak R sound", () => {
  const m = buildLearnerModel({ course,
    saved: { ...base, speaking: [85, 90, 88, 92], lessonsDone: { 1: 2 } },
    sounds: { words: { perro: { tries: 4, right: 1, last: TODAY }, pero: { tries: 3, right: 1, last: TODAY }, mesa: { tries: 3, right: 3, last: TODAY } }, ear: {}, passed: {} },
  }, TODAY);
  assert.ok(m.skills.speaking.score! >= 85);
  assert.ok(m.strengths.includes("speaking"));
  assert.ok(m.weakSpots.some((w) => w.kind === "sound" && w.id === "r"));
  assert.ok(!m.weakSpots.some((w) => w.id === "vowels"));
  assert.equal(m.nextFocus, "pronunciation");
  assert.equal(m.level.label, "Early A1");
});

test("two results is too little evidence", () => {
  const m = buildLearnerModel({ course, saved: { ...base, speaking: [40, 50] } }, TODAY);
  assert.equal(m.skills.speaking.score, null);
  assert.equal(m.skills.speaking.evidence, 2);
});

test("vocabulary scores card stages and flags missed phrases", () => {
  const m = buildLearnerModel({ course, saved: { ...base, cards: { a: card("hola", 3), b: card("adiós", 3), c: card("me llamo", 0, 3) } } }, TODAY);
  assert.equal(m.skills.vocabulary.score, 67);
  assert.deepEqual(m.weakSpots.map((w) => w.label), ["me llamo"]);
});

test("repeated free-talk fixes become weak spots", () => {
  const fix = { youSaid: "yo llamo", tryInstead: "me llamo", en: "my name is", why: "" };
  const s = (fixes: typeof fix[]) => ({ at: TODAY, title: "", scenario: null, turns: 4, minutes: 3, goalsMet: 2, goalsTotal: 2, fixes });
  const m = buildLearnerModel({ course, saved: base, talk: [s([fix]), s([fix])] }, TODAY);
  assert.equal(m.skills.conversation.score, 90);
  assert.ok(m.weakSpots.some((w) => w.kind === "fix" && w.label === "me llamo"));
});

test("habit follows the last 14 days and goal", () => {
  const days = Object.fromEntries(Array.from({ length: 14 }, (_, k) => [day(k), 10]));
  assert.equal(buildLearnerModel({ course, saved: { ...base, days } }, TODAY).skills.habit.score, 100);
  const lapsed = buildLearnerModel({ course, saved: { ...base, days: { "2026-10-01": 20 } } }, TODAY).skills.habit;
  assert.equal(lapsed.score, 0);
  assert.match(lapsed.note, /Little practice/);
});

test("failed checkpoint and low story are weak spots", () => {
  const at = { at: "2026-12-10", mode: "guided" as const, tasks: 1, total: 4, hints: 3, skips: 0, fixes: 2, turns: 5, minutes: 4, score: 40, ai: true };
  const m = buildLearnerModel({ course, saved: base, checkpoints: { 2: [at] }, stories: { x: { tries: 1, best: 33, readAloud: 0, last: TODAY } } }, TODAY);
  assert.ok(m.weakSpots.some((w) => w.kind === "checkpoint" && w.id === "2"));
  assert.ok(m.weakSpots.some((w) => w.kind === "story" && w.id === "x"));
});

test("trend", () => {
  assert.equal(trendOf([50, 50, 70, 80]), "up");
  assert.equal(trendOf([80, 80, 60, 60]), "down");
  assert.equal(trendOf([70, 71, 70, 72]), "flat");
  assert.equal(trendOf([1, 2]), null);
});
