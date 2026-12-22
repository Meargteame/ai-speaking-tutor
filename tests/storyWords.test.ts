import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../src/lib/course";

/** A word as the story screen shows it for tapping: without ¿ ? ¡ ! , . and in lower case. */
const bare = (w: string) => w.replace(/[¿?¡!,.]/g, "").toLowerCase();

for (const { meta, stories, glossary } of COURSES) {
  test(`${meta.language}: every word in a story has a meaning to show when it is tapped`, () => {
    const missing = new Set<string>();
    for (const s of stories) for (const l of s.lines) for (const w of l.es.split(" ").map(bare)) if (!glossary[w]) missing.add(`${w} (story ${s.id})`);
    assert.deepEqual([...missing], [], "add these to the glossary in stories.ts");
  });

  test(`${meta.language}: a story's lines are single-spaced and use only the marks the player expects`, () => {
    for (const s of stories) {
      for (const l of s.lines) {
        assert.ok(!/\s{2}|^\s|\s$/.test(l.es), `story ${s.id}: stray spaces in “${l.es}”`);
        assert.ok(!/[:;…"“”«»]/.test(l.es), `story ${s.id}: a mark the player does not handle in “${l.es}”`);
      }
    }
  });

  test(`${meta.language}: each story's questions point at real options and have three of them`, () => {
    for (const s of stories) {
      for (const q of s.questions) {
        assert.equal(q.options.length, 3, `story ${s.id}: “${q.q}” needs 3 options`);
        assert.ok(q.answer >= 0 && q.answer < q.options.length, `story ${s.id}: “${q.q}” points at a missing option`);
      }
    }
  });
}
