/* Lessons with a word list: every word is taught before a phrase uses it. */
import { test } from "node:test";
import assert from "node:assert/strict";
import clipsEs from "@/lib/audio/clips.json";
import clipsFr from "@/lib/audio/clips.fr.json";
import clipsIt from "@/lib/audio/clips.it.json";
import { clipKey } from "@/lib/audioKey";
import { COURSES, getCourse, type Ex } from "@/lib/course";

const clips: Record<string, { clips: Record<string, unknown> }> = { es: clipsEs, fr: clipsFr, it: clipsIt } as never;
const split = (s: string) => s.replace(/[¿?¡!,.]/g, "").toLowerCase().split(" ").filter(Boolean);

/** Everything in the course's language that an exercise shows or says. */
const shown = (e: Ex): string[] => {
  switch (e.t) {
    case "choose": return [e.prompt];
    case "pick": return e.options.map((o) => o.es);
    case "listen": return [e.audio, ...e.options];
    case "gap": return [e.before, e.after, ...e.options];
    case "build": return [e.es, ...e.tiles];
    case "match": return e.pairs.map(([es]) => es);
    case "say": return [e.es];
  }
};

test("Spanish Unit 1, lesson 4 teaches its words", () => {
  assert.equal(getCourse("es").lessonContent(1, 3).words.length, 12);
});

for (const course of COURSES) {
  for (const u of course.units) u.lessons.forEach((title, i) => {
    const { words, phrases, known } = course.lessonContent(u.id, i);
    if (!words.length) return;
    const at = `${course.meta.language} Unit ${u.id}, lesson ${i + 1} (${title})`;

    test(`${at}: every word is taught before a phrase uses it`, () => {
      const list = course.lessonPractice(u.id, i);
      const mine = new Set(phrases.flatMap((p) => split(p.es)));
      const own = new Set([...phrases, ...words].map((p) => p.es));
      const met = new Set(known.filter((p) => !own.has(p.es)).flatMap((p) => split(p.es))); // from earlier lessons
      const taught = new Set<string>();
      for (const [n, e] of list.entries()) {
        const step = `${at}, exercise ${n + 1} (${e.t})`;
        if (e.word && e.t === "choose") {
          assert.ok(!taught.has(e.prompt), `${step} teaches “${e.prompt}” twice`);
          assert.ok(mine.has(e.prompt), `${step}: “${e.prompt}” is in none of the phrases`);
          assert.equal(new Set(e.options).size, 3, `${step} needs three different meanings`);
          taught.add(e.prompt);
        }
        for (const w of shown(e).flatMap(split)) assert.ok(taught.has(w) || (!mine.has(w) && met.has(w)), `${step} shows “${w}” before it is taught`);
      }
      assert.deepEqual([...taught].sort(), words.map((w) => w.es).sort(), `${at}: a word on the list is never taught`);
    });

    test(`${at}: every word is recorded`, () => {
      for (const w of words) if (clips[course.meta.id]) assert.ok(clips[course.meta.id].clips[clipKey(w.es)], `“${w.es}” has no recording`);
    });
  });
}
