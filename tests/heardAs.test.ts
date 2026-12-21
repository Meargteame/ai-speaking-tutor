import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../src/lib/course";
import { norm } from "../src/lib/textNorm";

for (const { meta, drills, heardAs } of COURSES) {
  test(`${meta.language}: other spellings never stand for a pair's partner or another drill word`, () => {
    for (const [word, spellings] of Object.entries(heardAs)) {
      assert.equal(word, norm(word), `key “${word}” must be written as norm() writes it`);
      for (const s of spellings) assert.equal(s, norm(s), `“${s}” must be written as norm() writes it`);
    }
    for (const d of drills) {
      if (d.check === "phrase") continue;
      const words = d.items.flat().map((w) => norm(w.es));
      for (const w of words) {
        for (const s of heardAs[w] ?? []) {
          assert.ok(!words.includes(s), `${d.id}: “${s}” is listed as a spelling of “${w}” but is a word of its own in the drill`);
        }
      }
    }
  });

  test(`${meta.language}: every other-spelling entry belongs to a sound clinic word`, () => {
    const words = new Set(drills.flatMap((d) => d.items.flat().map((w) => norm(w.es))));
    for (const word of Object.keys(heardAs)) assert.ok(words.has(word), `“${word}” isn't a sound clinic word`);
  });
}
