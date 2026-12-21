import { test } from "node:test";
import assert from "node:assert/strict";
import { reminderFor, type ReminderRow } from "../src/lib/reminderRules";
import { parseActivity } from "../src/lib/reminderInput";
import { buildLearnerModel, type LearnerInput } from "../src/lib/engine/learner";
import { getCourse } from "../src/lib/course";

// 18:30 in UTC on 2026-12-15: inside a 18:00 reminder's window.
const NOW = new Date(Date.UTC(2026, 11, 15, 18, 30));
const row: ReminderRow = { hour: 18, timeZone: "UTC", practisedOn: null, sentOn: null, due: {}, next: "lesson", language: "French" };

test("the reminder names the learner's course", () => {
  assert.equal(reminderFor(row, NOW)?.title, "Time for French!");
  assert.equal(reminderFor({ ...row, language: "Spanish" }, NOW)?.title, "Time for Spanish!");
});

test("reported activity carries the course; browsers without one are on the default course", () => {
  const base = { timeZone: "UTC", practisedOn: null, due: {}, next: "lesson" };
  assert.equal(parseActivity({ ...base, course: "fr" })?.course, "fr");
  assert.equal(parseActivity(base)?.course, "es");
  assert.equal(parseActivity({ ...base, course: "xx" }), null);
});

test("the pronunciation note names the course's language", () => {
  const course = getCourse("fr");
  const saved: LearnerInput["saved"] = { unitsDone: [], lessonsDone: {}, days: {}, streak: 0, longest: 0, minutesSpoken: 0, cards: {}, speaking: [], dailyGoal: 10 };
  const words = Object.fromEntries(["a", "b", "c", "d"].map((w) => [w, { tries: 3, right: 0, last: "2026-12-15" }]));
  const m = buildLearnerModel({ course, saved, sounds: { words, ear: {}, passed: {} } }, "2026-12-15");
  assert.equal(m.skills.pronunciation.note, "Some French sounds still trip you up.");
});
