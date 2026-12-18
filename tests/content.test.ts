/*
 * The course content check. The app quietly falls back to Unit 1 when a unit
 * is missing a piece, so half-added content would look fine and be wrong.
 * This fails instead, naming the unit, lesson and what is missing.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { units } from "@/lib/mock/course";
import { contentCounts, lessonContent, lessonPractice, pictures, unitPhrases } from "@/lib/mock/lessons";
import { checkpoints } from "@/lib/mock/checkpoints";
import { guideFor } from "@/lib/mock/guidebook";
import { stories } from "@/lib/mock/stories";
import { fitsPattern, heardAny } from "@/lib/speechMatch";

test("units are numbered 1, 2, 3… with exactly one current", () => {
  assert.deepEqual(units.map((u) => u.id), units.map((_, i) => i + 1));
  assert.equal(units.filter((u) => u.status === "current").length, 1);
});

for (const u of units) {
  const at = `Unit ${u.id}`;

  test(`${at}: every lesson has its content`, () => {
    const n = contentCounts(u.id);
    assert.equal(n.lessons, u.lessons.length, `${at} lists ${u.lessons.length} lesson titles but lessons.ts has ${n.lessons} lessons`);
    assert.equal(n.asks, u.lessons.length, `${at} has ${n.asks} tutor questions for ${u.lessons.length} lessons`);
    assert.ok(unitPhrases(u.id).length > 0, `${at} teaches no phrases`);
  });

  test(`${at}: has a checkpoint and a guide`, () => {
    const cp = checkpoints[u.id];
    assert.ok(cp, `${at} has no checkpoint in checkpoints.ts`);
    const tasks = new Set(cp.tasks.map((t) => t.id));
    for (const t of cp.turns) {
      assert.ok(tasks.has(t.completes), `${at} checkpoint: turn “${t.waiter}” completes unknown task “${t.completes}”`);
      assert.ok(heardAny([t.you], t.keys), `${at} checkpoint: the model answer “${t.you}” misses its own keys`);
    }
    for (const id of tasks) assert.ok(cp.turns.some((t) => t.completes === id), `${at} checkpoint: no turn completes task “${id}”`);
    assert.ok(guideFor(u.id), `${at} has no guide in guidebook.ts`);
  });

  u.lessons.forEach((title, i) => {
    const where = `${at}, lesson ${i + 1} (${title})`;

    test(`${where}: phrases, question and practice fit together`, () => {
      const c = lessonContent(u.id, i);
      assert.equal(c.phrases.length, 6, `${where} has ${c.phrases.length} phrases, not 6`);
      const es = c.phrases.map((p) => p.es);
      assert.equal(new Set(es).size, es.length, `${where} repeats a phrase`);
      for (const p of c.phrases) assert.ok(p.es.trim() && p.en.trim(), `${where}: a phrase is missing its Spanish or English`);
      assert.ok(c.speak.es && c.speakTip, `${where} has no phrase to say out loud`);

      // The model answer, with "…" filled in, must pass the question's own check.
      const hint = c.ask.hint.replace(/…/g, "Kenia");
      assert.ok(fitsPattern([hint], c.ask.accept), `${where}: the hint “${c.ask.hint}” fails its own answers [${c.ask.accept.join(", ")}]`);

      const known = new Set(c.known.map((p) => p.es));
      const ex = lessonPractice(u.id, i);
      assert.ok(ex.length > 0, `${where} has no practice`);
      for (const [n, e] of ex.entries()) {
        const step = `${where}, exercise ${n + 1} (${e.t})`;
        for (const r of e.ref) assert.ok(known.has(r), `${step} tests “${r}”, which has not been taught yet`);
        if (e.t === "choose" || e.t === "gap" || e.t === "listen") assert.ok(e.options.includes(e.answer), `${step}: the answer is not among the options`);
        if (e.t === "pick") assert.ok(e.options.some((o) => o.es === e.answer), `${step}: the answer is not among the options`);
        if (e.t === "match") assert.equal(e.pairs.length, e.ref.length, `${step}: pairs and phrases do not line up`);
      }
    });
  });
}

test("every picture card has its image", () => {
  for (const [es, file] of Object.entries(pictures)) assert.ok(existsSync(`public/words/${file}.png`), `“${es}” needs public/words/${file}.png`);
});

test("stories belong to real units and their questions have answers", () => {
  const ids = new Set(units.map((u) => u.id));
  for (const s of stories) {
    assert.ok(ids.has(s.unit), `story ${s.id} is for Unit ${s.unit}, which does not exist`);
    for (const q of s.questions) assert.ok(q.answer >= 0 && q.answer < q.options.length, `story ${s.id}: “${q.q}” points at a missing option`);
  }
});
