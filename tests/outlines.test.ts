import assert from "node:assert/strict";
import { test } from "node:test";
import { COURSES } from "@/lib/course";
import { loadOutline, loadSpine, outlineTopic } from "../scripts/outline";

const COUNTS: Record<string, [a1: number, a2: number]> = {
  es: [13, 12], fr: [13, 12], it: [13, 12], "pt-br": [13, 12], "pt-pt": [13, 12], en: [13, 12], de: [15, 14], ja: [15, 17],
};
/** The slots each language's own units come after. */
const EXTRAS: Record<string, number[]> = { de: [4, 10, 19, 24], ja: [4, 10, 13, 16, 18, 22, 24] };
const DETAILED = ["fr", "it", "ja"];
const spine = loadSpine();

test("the spine has 25 slots, each in one section", () => {
  const all = Array.from({ length: 25 }, (_, i) => i + 1);
  assert.deepEqual(spine.slots.map((s) => s.slot), all);
  assert.deepEqual(spine.sections.flatMap((s) => s.slots), all);
  assert.ok(spine.slots.every((s) => s.level === (s.slot <= 13 ? "A1" : "A2")));
});

for (const [id, [a1, a2]] of Object.entries(COUNTS)) {
  test(`${id}: the outline fits the spine`, () => {
    const { course, units } = loadOutline(id);
    assert.equal(course, id);
    assert.deepEqual(units.map((u) => u.n), units.map((_, i) => i + 1));
    assert.deepEqual([units.filter((u) => u.level === "A1").length, units.filter((u) => u.level === "A2").length], [a1, a2]);

    const shared = units.filter((u) => u.slot !== null);
    assert.deepEqual(shared.map((u) => u.slot).sort((a, b) => a! - b!), spine.slots.map((s) => s.slot));
    shared.forEach((u, i) => {
      assert.ok(Math.abs(i + 1 - u.slot!) <= 2, `slot ${u.slot} moved more than 2 places`);
      assert.equal(u.level, spine.slots[u.slot! - 1].level, `slot ${u.slot} changed level`);
    });

    const after = units.flatMap((u, i) => (u.slot === null ? [units.slice(0, i).findLast((x) => x.slot !== null)!.slot] : []));
    assert.deepEqual(after, EXTRAS[id] ?? []);
  });
}

for (const id of DETAILED) {
  test(`${id}: every unit has its lessons, checkpoint and guide points`, () => {
    for (const u of loadOutline(id).units) {
      assert.ok(u.lessons && u.checkpoint && u.guidePoints?.length, `Unit ${u.n}`);
      assert.equal(u.lessons.at(-1)!.title, "Review", `Unit ${u.n} ends with a review`);
    }
  });
}

// The live courses follow their outline: titles, lessons, anchor phrases and checkpoint characters.
const tidy = (s: string) => s.toLowerCase().replace(/’/g, "'").replace(/…/g, "...").replace(/\s+([?!])/g, "$1");
/** "Je suis allé / allée au musée" teaches both written forms. */
const written = (s: string) => {
  const m = /^(.*?)(\S+) \/ (\S+)(.*)$/.exec(s);
  return m ? [s, m[1] + m[2] + m[4], m[1] + m[3] + m[4]] : [s];
};

for (const id of ["es", "fr"]) {
  test(`${id}: the live course follows its outline and the spine`, () => {
    const course = COURSES.find((c) => c.meta.id === id)!;
    const { units } = loadOutline(id);
    assert.deepEqual(course.units.map((u) => tidy(u.title)), units.map((u) => tidy(u.title)));
    units.forEach((planned, i) => {
      const u = course.units[i], slot = spine.slots[planned.slot! - 1], checkpoint = course.checkpointFor(u.id);
      assert.deepEqual([checkpoint.kind, checkpoint.prop, u.icon], [slot.character, slot.prop, slot.icon], `Unit ${u.id}'s checkpoint and icon`);
      // Where the outline has no lesson detail, the spine's themes name the lessons. Each unit ends with a review.
      const lessons = planned.lessons?.map((l) => l.title) ?? slot.lessons;
      assert.equal(u.lessons.length, lessons.length, `Unit ${u.id}'s number of lessons`);
      assert.deepEqual(u.lessons.slice(0, -1).map(tidy), lessons.slice(0, -1).map(tidy), `Unit ${u.id}'s lessons`);
      assert.match(u.lessons.at(-1)!, /review$/i, `Unit ${u.id} ends with a review`);
      planned.lessons?.forEach((lesson, k) => {
        const taught = new Set(course.lessonContent(u.id, k).phrases.flatMap((p) => written(tidy(p.es))));
        for (const [phrase] of lesson.anchors) assert.ok(taught.has(tidy(phrase)), `Unit ${u.id}, lesson ${k + 1} teaches “${phrase}”`);
      });
    });
  });
}

test("the drafter is told a unit's grammar and anchor phrases", () => {
  const topic = outlineTopic("fr", 5);
  assert.match(topic, /aller \+ infinitive/);
  assert.match(topic, /Qu'est-ce que tu vas faire/);
});

test("the drafter stops at a unit with no lesson detail", () => {
  assert.throws(() => outlineTopic("es", 1), /no lessons/);
});
