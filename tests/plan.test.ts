import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_ITEMS, planDay, type PlanInput } from "../src/lib/engine/plan";

const base: PlanInput = {
  dailyGoal: 10, dueReview: 0, reviewedToday: false, lesson: null, checkpoint: null, checkpointToday: false,
  focus: null, weakSound: null, story: null, premium: false, done: { sound: false, story: false, talk: false },
};
const kinds = (p: PlanInput) => planDay(p).map((i) => i.kind);

test("new learner: just the first lesson", () => {
  assert.deepEqual(kinds({ ...base, lesson: { unit: 1, title: "Hello and goodbye" } }), ["lesson"]);
});

test("review comes first, then the path", () => {
  const p = planDay({ ...base, dueReview: 6, lesson: { unit: 1, title: "Your name" } });
  assert.deepEqual(p.map((i) => i.kind), ["review", "lesson"]);
  assert.equal(p[0].title, "Review 6 phrases");
});

test("checkpoint replaces the lesson once a unit's lessons are done", () => {
  assert.deepEqual(kinds({ ...base, checkpoint: { unit: 2, title: "Food" } }).slice(0, 1), ["checkpoint"]);
});

test("the learner model's focus is added", () => {
  const p = planDay({ ...base, dailyGoal: 15, lesson: { unit: 1, title: "x" }, focus: "pronunciation", weakSound: { id: "r", title: "R and RR" } });
  assert.deepEqual(p.map((i) => i.kind), ["lesson", "sound"]);
  assert.equal(p[1].why, "Your weakest skill right now");
  assert.match(p[1].title, /R and RR/);
});

test("conversation focus without premium falls back to a story", () => {
  const story = { id: "s1", title: "At the café", weak: false };
  assert.deepEqual(kinds({ ...base, dailyGoal: 15, lesson: { unit: 1, title: "x" }, focus: "conversation", story }), ["lesson", "story"]);
  assert.deepEqual(kinds({ ...base, dailyGoal: 15, lesson: { unit: 1, title: "x" }, focus: "conversation", story, premium: true }), ["lesson", "talk"]);
});

test("fills up to a bigger daily goal, never past 3 items", () => {
  const p = planDay({ ...base, dailyGoal: 30, dueReview: 3, lesson: { unit: 1, title: "x" }, story: { id: "s", title: "t", weak: false }, premium: true });
  assert.equal(p.length, MAX_ITEMS);
  assert.ok(p.reduce((n, i) => n + i.minutes, 0) >= 15);
});

test("stops filling once the goal is covered", () => {
  assert.deepEqual(kinds({ ...base, dailyGoal: 10, lesson: { unit: 1, title: "x" }, story: { id: "s", title: "t", weak: false } }), ["lesson"]);
});

test("done items are ticked and review stays after it is done", () => {
  const p = planDay({ ...base, dailyGoal: 15, reviewedToday: true, lesson: { unit: 1, title: "x" }, focus: "listening", story: { id: "s", title: "t", weak: true }, done: { sound: false, story: true, talk: false } });
  assert.deepEqual(p.map((i) => [i.kind, i.done]), [["review", true], ["lesson", false], ["story", true]]);
  assert.match(p[2].title, /again/);
});

test("no extra for the weakest skill once the daily minutes are covered", () => {
  assert.deepEqual(kinds({ ...base, dailyGoal: 5, dueReview: 6, lesson: { unit: 1, title: "x" }, focus: "pronunciation" }), ["review", "lesson"]);
});
