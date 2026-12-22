import { test } from "node:test";
import assert from "node:assert/strict";
import { summarizeLearning, type LearnerData } from "../src/lib/admin/learningStats";

const attempt = (score: number, ai = true) => ({ at: "2026-12-10", mode: "guided" as const, tasks: 3, total: 4, hints: 1, skips: 0, fixes: 1, turns: 5, minutes: 4, score, ai });
const fix = (youSaid: string, tryInstead: string) => ({ youSaid, tryInstead, en: "x", why: "" });
const talk = (...fixes: ReturnType<typeof fix>[]) => [{ at: "2026-12-10", title: "t", scenario: null, turns: 4, minutes: 3, goalsMet: 0, goalsTotal: 0, fixes }];

const newbie: LearnerData = { saved: null, premium: false };
const midway: LearnerData = {
  saved: { unitsDone: [1], lessonsDone: { 1: 4, 2: 2 }, cards: { a: { es: "La cuenta", en: "the bill", stage: 0, due: "", misses: 3 } } },
  premium: true,
  checkpoints: { 1: [attempt(40), attempt(80)] },
  stories: { "1a": { tries: 1, best: 100, readAloud: 1, last: "" } },
  sounds: { words: { perro: { tries: 4, right: 1, last: "" }, mesa: { tries: 2, right: 2, last: "" } } },
  talk: talk(fix("yo llamo", "Me llamo"), fix("soy cansado", "estoy cansado")),
};
const starter: LearnerData = {
  saved: { unitsDone: [], lessonsDone: { 1: 1 }, cards: { a: { es: "la cuenta", en: "the bill", stage: 0, due: "", misses: 1 } } },
  premium: false,
  stories: { "1a": { tries: 2, best: 33, readAloud: 0, last: "" } },
  talk: talk(fix("yo llamo", "me llamo.")),
};

test("funnel counts each step", () => {
  const s = summarizeLearning([newbie, midway, starter]);
  assert.deepEqual(s.funnel.map((f) => f.count), [3, 2, 1, 1, 0, 1]);
});

test("lesson drop-off: a passed unit counts every lesson", () => {
  const s = summarizeLearning([newbie, midway, starter]);
  assert.deepEqual(s.lessons[0].steps.map((x) => x.count), [2, 1, 1, 1, 1]);
  assert.deepEqual(s.lessons[1].steps.map((x) => x.count), [1, 1, 0, 0, 0]);
});

test("checkpoint: tries, passes, average score and tries to pass", () => {
  const u1 = summarizeLearning([newbie, midway, starter]).checkpoints[0];
  assert.equal(u1.tried, 1);
  assert.equal(u1.passed, 1);
  assert.equal(u1.attempts, 2);
  assert.equal(u1.avgScore, 60);
  assert.equal(u1.triesToPass, 2);
  assert.equal(u1.aiShare, 100);
});

test("stories: readers, average best, understood", () => {
  const st = summarizeLearning([newbie, midway, starter]).stories.find((x) => x.id === "1a")!;
  assert.equal(st.readers, 2);
  assert.equal(st.avgBest, (100 + 33) / 2);
  assert.equal(st.understood, 1);
  assert.equal(st.readAloud, 1);
});

test("sounds: accuracy by drill and who is struggling", () => {
  const s = summarizeLearning([midway]);
  const r = s.sounds.find((x) => x.id === "r")!;
  assert.equal(r.tries, 4);
  assert.equal(r.accuracy, 25);
  assert.equal(r.struggling, 1);
  assert.equal(s.sounds.find((x) => x.id === "vowels")!.struggling, 0);
});

test("corrections and missed phrases merge across learners, ignoring case and punctuation", () => {
  const s = summarizeLearning([newbie, midway, starter]);
  assert.equal(s.fixes[0].learners, 2);
  assert.equal(s.fixes[0].times, 2);
  assert.deepEqual([s.missed[0].learners, s.missed[0].misses], [2, 4]);
});

test("no learners: everything empty, nothing divides by zero", () => {
  const s = summarizeLearning([]);
  assert.equal(s.learners, 0);
  assert.ok(s.checkpoints.every((c) => c.avgScore === null && c.triesToPass === null));
  assert.ok(s.sounds.every((x) => x.accuracy === null));
});

test("another course's stats use its own units, stories and sounds", async () => {
  const { getDraftCourse } = await import("../src/lib/course");
  const fr = getDraftCourse("fr");
  const learner: LearnerData = { saved: { unitsDone: [1], lessonsDone: { 2: 1 }, cards: {} }, premium: false, stories: { "1a": { tries: 1, best: 100, readAloud: 0, last: "" } } };
  const s = summarizeLearning([learner], fr);
  assert.equal(s.funnel[0].label, "Started French");
  assert.equal(s.lessons.length, fr.units.length);
  assert.equal(s.funnel.find((f) => f.label === "Finished 3 lessons")?.count, 1); // Unit 1's 5 lessons and 1 of Unit 2
  assert.equal(s.stories.find((x) => x.id === "1a")?.title, "Meeting Léa");
  assert.ok(s.sounds.some((x) => x.id === "u-ou"));
});
