/* The free role-play in Free talk: every checkpoint script can be played to the end with its own model answers. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES, type Unit } from "@/lib/course";
import { rehearsalScene, rehearsalUnit, rehearse } from "@/lib/rehearsal";

for (const course of COURSES) {
  test(`${course.meta.language}: every unit's free role-play reaches all its goals and ends`, () => {
    for (const u of course.units) {
      const { cp, scene } = rehearsalScene(course, u.id);
      const met = new Set<string>();
      cp.turns.forEach((t, step) => {
        const r = rehearse(cp, step, [t.you]);
        assert.ok(r, `Unit ${u.id}: “${t.you}” isn't accepted`);
        met.add(r.goal);
        assert.equal(r.over, step === cp.turns.length - 1);
      });
      assert.deepEqual([...met].sort(), scene.goals.map((g) => g.id).sort());
    }
  });
}

test("an answer that doesn't fit gets no reply", () => {
  assert.equal(rehearse(COURSES[0].checkpointFor(1), 0, ["xyz"]), null);
});

test("rehearses the checkpoint that is next, else the last unit finished, else the first", () => {
  const unit = (id: number, status: Unit["status"], lessonsDone: number) => ({ id, status, lessonsDone, lessons: ["a", "b"] }) as Unit;
  assert.equal(rehearsalUnit([unit(1, "current", 0), unit(2, "locked", 0)]), 1);
  assert.equal(rehearsalUnit([unit(1, "done", 2), unit(2, "current", 1)]), 1);
  assert.equal(rehearsalUnit([unit(1, "done", 2), unit(2, "current", 2)]), 2);
  assert.equal(rehearsalUnit([unit(1, "done", 2), unit(2, "done", 2)]), 2);
});
