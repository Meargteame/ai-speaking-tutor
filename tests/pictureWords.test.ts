import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "@/lib/course";
import { norm } from "@/lib/textNorm";

// A picture game may only ask for a word the learner has met by then (a taught plural counts for its singular).
for (const c of COURSES) {
  test(`${c.meta.id}: picture words were taught by their unit`, () => {
    const arts = c.meta.teach.articleWords;
    const seen = new Set<string>();
    const text: string[] = [];
    for (const u of c.units) {
      for (const d of c.defs[u.id] ?? []) for (const p of [d.speak, ...d.phrases]) text.push(norm(p.es));
      for (const a of c.asks[u.id] ?? []) text.push(norm(a.hint ?? ""));
      for (const pw of c.pictureWords[u.id] ?? []) {
        const w = norm(pw.es).split(" ");
        const bare = (w.length > 1 && arts.includes(w[0]) ? w.slice(1) : w).join(" ");
        assert.ok(!seen.has(bare), `Unit ${u.id}: "${pw.es}" is already a picture word`);
        seen.add(bare);
        assert.ok(text.some((t) => ` ${t} `.includes(` ${bare}`)), `Unit ${u.id}: "${pw.es}" is not taught by this unit`);
        assert.ok(pw.picture && pw.en, `Unit ${u.id}: "${pw.es}" needs a picture and a meaning`);
      }
    }
  });
}
