import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES, PLANNED_COURSES, comingSoon } from "@/lib/course";

test("planned languages have unique ids and a name in their own script", () => {
  const ids = PLANNED_COURSES.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of PLANNED_COURSES) assert.ok(p.language && p.ownName && p.htmlLang, `${p.id} is incomplete`);
});

test("a language that is open drops out of the coming-soon list", () => {
  const open: string[] = COURSES.map((c) => c.meta.id);
  assert.ok(comingSoon(open).every((p) => !open.includes(p.course)));
  assert.equal(comingSoon([]).length, PLANNED_COURSES.length);
  assert.equal(comingSoon(["it"]).some((p) => p.id === "it"), false);
});
