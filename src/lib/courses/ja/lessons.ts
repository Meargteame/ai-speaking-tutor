import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The Japanese lessons, in the same shape as the other courses: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Phrases are written in house romaji: modified
 * Hepburn, a space between words, particles as pronounced (wa, e, o), ō for a
 * long o written おう and every other long vowel doubled (koohii, okaasan).
 * The recordings are made from the kana, so the voice reads them correctly.
 */

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {};

export const defs: Record<number, LessonDef[]> = {};

const twins: [string, string][] = [];
const alsoRight: Record<string, string[]> = {};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "to",
  // As the grader compares them: lowercase, long ō read as "ou", apostrophes read as spaces. Particles and words that cannot end a sentence.
  dangling: ["wa", "ga", "o", "ni", "de", "no", "to", "e", "mo", "kara", "made", "yori", "watashi", "namae", "onegai"],
};
