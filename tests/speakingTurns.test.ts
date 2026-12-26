/* The spoken turns inside a lesson's practice, in every lesson of every course. */
import { test } from "node:test";
import assert from "node:assert/strict";
import clipsEs from "@/lib/audio/clips.json";
import clipsFr from "@/lib/audio/clips.fr.json";
import clipsIt from "@/lib/audio/clips.it.json";
import { clipKey } from "@/lib/audioKey";
import { COURSES, speakersOf } from "@/lib/course";

const clips: Record<string, { clips: Record<string, unknown> }> = { es: clipsEs, fr: clipsFr, it: clipsIt } as never;

for (const course of COURSES) {
  const { meta } = course;
  test(`${meta.language}: every lesson has four spoken turns, two to read and two to remember`, () => {
    for (const u of course.units) u.lessons.forEach((_, i) => {
      const at = `${meta.language} Unit ${u.id}, lesson ${i + 1}`;
      const list = course.lessonPractice(u.id, i), speak = course.lessonContent(u.id, i).speak.es;
      const said = list.flatMap((e) => (e.t === "say" ? [e] : []));
      assert.deepEqual(said.map((e) => e.recall), [false, false, true, true], at);
      assert.equal(new Set(said.map((e) => e.es)).size, 4, `${at} says a phrase twice`);
      assert.ok(said.every((e) => e.es !== speak), `${at} says the Speak step's sentence early`);
      assert.ok(list[0].t !== "say" && list.at(-1)!.t !== "say", `${at} starts or ends on a spoken turn`);
      list.forEach((e, n) => {
        if (e.t !== "say") return;
        assert.notEqual(list[n + 1].t, "say", `${at} has two spoken turns in a row`);
        if (e.recall) assert.ok(!list[n - 1].ref.includes(e.es), `${at}: “${e.es}” was just shown`);
      });
    });
  });

  test(`${meta.language}: spoken turns need no new recordings and don't change who does the rest`, () => {
    for (const u of course.units) u.lessons.forEach((_, i) => {
      const list = course.lessonPractice(u.id, i), who = speakersOf(list);
      const rest = list.filter((e) => e.t !== "say");
      assert.deepEqual(who.filter((_, n) => list[n].t !== "say"), speakersOf(rest));
      for (const e of list) if (e.t === "say" && clips[meta.id]) assert.ok(clips[meta.id].clips[clipKey(e.es)], `${meta.language}: “${e.es}” has no recording`);
    });
  });
}
