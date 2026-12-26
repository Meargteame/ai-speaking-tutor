import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES, getCourse } from "@/lib/course";
import { saidWord, typedWord } from "@/lib/pictureRecall";

for (const c of COURSES) {
  test(`${c.meta.language}: every picture word is accepted said or typed, and no other word of its set is`, () => {
    for (const words of Object.values(c.pictureWords)) for (const w of words) {
      assert.ok(saidWord([w.es], w.es, c), `“${w.es}” said`);
      assert.ok(typedWord(w.es, w.es, c), `“${w.es}” typed`);
      for (const o of words) if (o !== w) assert.ok(!saidWord([o.es], w.es, c), `“${o.es}” was accepted for “${w.es}”`);
    }
  });
}

test("a spoken answer can have an article, a short sentence around it or a silent plural", () => {
  const es = getCourse("es"), fr = getCourse("fr");
  assert.ok(saidWord(["Es un café."], "el café", es));
  assert.ok(saidWord(["cafe"], "el café", es));
  assert.ok(saidWord(["pommes"], "la pomme", fr));
  assert.ok(saidWord(["nada", "vaca"], "la vaca", es));
  assert.ok(saidWord(["baca"], "la vaca", es));
});

test("another word, part of a word or nothing isn't accepted", () => {
  const es = getCourse("es");
  for (const heard of ["cafetería", "té", "el", ""]) assert.ok(!saidWord([heard], "el café", es), heard);
  assert.ok(!typedWord("es un café", "el café", es));
});
