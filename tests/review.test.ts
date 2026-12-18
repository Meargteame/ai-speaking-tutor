import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_NEW_PER_DAY, norm, suggestCards } from "../src/lib/engine/review";
import { getCourse } from "../src/lib/course";

const course = getCourse("es");
const { stories } = course;

const fix = (youSaid: string, tryInstead: string, en: string) => ({ youSaid, tryInstead, en, why: "" });
const session = (at: string, fixes: ReturnType<typeof fix>[]) => ({ at, title: "", scenario: null, turns: 4, minutes: 3, goalsMet: 1, goalsTotal: 2, fixes });
const card = (es: string) => ({ es, en: es, stage: 1, due: "2026-12-20", misses: 0 });

test("nothing done, nothing suggested", () => {
  assert.deepEqual(suggestCards({ course, cards: {}, seen: [] }), []);
});

test("fixes come first, most-corrected first, and say why", () => {
  const talk = [session("2026-12-14", [fix("yo llamo", "me llamo", "my name is"), fix("soy cansado", "estoy cansado", "I am tired")]), session("2026-12-13", [fix("yo llamo", "me llamo", "my name is")])];
  const out = suggestCards({ course, cards: {}, seen: [], talk, translations: [{ en: "the bill", es: "la cuenta", star: true }] });
  assert.deepEqual(out.map((x) => x.es), ["me llamo", "estoy cansado", "la cuenta"]);
  assert.match(out[0].why, /2 times/);
  assert.equal(out[2].source, "star");
});

test("skips existing cards and ones already suggested, ignoring case and punctuation", () => {
  const talk = [session("2026-12-14", [fix("a", "¡Me llamo Ana!", "I'm Ana"), fix("b", "Estoy bien", "I'm fine")])];
  const out = suggestCards({ course, cards: { "me llamo ana": card("me llamo ana") }, seen: [norm("estoy bien.")], talk });
  assert.deepEqual(out, []);
});

test("unstarred translations and long sentences are left out", () => {
  const out = suggestCards({ course, cards: {}, seen: [], translations: [
    { en: "x", es: "no quiero", star: false },
    { en: "y", es: "uno dos tres cuatro cinco seis siete ocho nueve", star: true },
  ] });
  assert.deepEqual(out, []);
});

test("weak sound words only, with their meaning", () => {
  const out = suggestCards({ course, cards: {}, seen: [], soundWords: {
    perro: { tries: 4, right: 0, last: "" }, mesa: { tries: 4, right: 4, last: "" }, pero: { tries: 2, right: 1, last: "" }, zzz: { tries: 5, right: 0, last: "" },
  } });
  assert.deepEqual(out.map((x) => [x.es, x.source]), [["perro", "sound"]]);
  assert.equal(out[0].en, "dog");
});

test("words from a story not understood; none from one understood", () => {
  const id = stories[1].id;
  const weak = suggestCards({ course, cards: {}, seen: [], stories: { [id]: { tries: 1, best: 33, readAloud: 0, last: "" } } });
  assert.ok(weak.length > 0 && weak.every((x) => x.source === "story" && x.es.length >= 4));
  assert.deepEqual(suggestCards({ course, cards: {}, seen: [], stories: { [id]: { tries: 1, best: 100, readAloud: 0, last: "" } } }), []);
});

test("daily cap", () => {
  const talk = [session("2026-12-14", Array.from({ length: 9 }, (_, k) => fix("x", `frase ${k}`, `phrase ${k}`)))];
  assert.equal(suggestCards({ course, cards: {}, seen: [], talk }).length, MAX_NEW_PER_DAY);
  assert.equal(suggestCards({ course, cards: {}, seen: [], talk }, 2).length, 2);
  assert.equal(suggestCards({ course, cards: {}, seen: [], talk }, 0).length, 0);
});
