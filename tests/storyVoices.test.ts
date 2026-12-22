import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../src/lib/course";

const VOICES = ["maya", "pip", "sunny", "momo"];

for (const { meta, stories, storyVoices } of COURSES) {
  test(`${meta.language}: every story speaker has a recorded voice`, () => {
    for (const v of Object.values(storyVoices)) assert.ok(VOICES.includes(v), `“${v}” is not one of the four voices`);
    for (const s of stories) {
      for (const l of s.lines) assert.ok(storyVoices[l.who], `story ${s.id}: “${l.who}” has no voice in storyVoices`);
    }
  });

  test(`${meta.language}: no two speakers in one story share a voice`, () => {
    for (const s of stories) {
      const seen = new Map<string, string>();
      for (const who of new Set(s.lines.map((l) => l.who))) {
        const v = storyVoices[who];
        assert.ok(!seen.has(v), `story ${s.id}: “${who}” and “${seen.get(v)}” both use ${v}`);
        seen.set(v, who);
      }
    }
  });

  test(`${meta.language}: story voices are only for people in stories`, () => {
    const used = new Set(stories.flatMap((s) => s.lines.map((l) => l.who)));
    for (const who of Object.keys(storyVoices)) assert.ok(used.has(who), `“${who}” has a voice but speaks in no story`);
  });
}
