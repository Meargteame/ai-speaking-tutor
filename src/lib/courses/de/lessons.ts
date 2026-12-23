import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The German lessons, in the same shape as the other courses: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Written as German is written in Germany: nouns
 * with a capital letter, ß and umlauts (ä, ö, ü) always, Sie capitalized.
 */

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
};

export const defs: Record<number, LessonDef[]> = {
};

const twins: [string, string][] = [];
const alsoRight: Record<string, string[]> = {
};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "und",
  // As the grader compares them: lowercase, no accents (ä is a, ß is ss by the grader's norm), an apostrophe read as a space.
  dangling: ["aus", "in", "bei", "mit", "nach", "von", "zu", "für", "um", "an", "auf", "und", "oder", "aber", "der", "die", "das", "den", "dem", "ein", "eine", "einen", "einem", "ich", "heisse", "komme", "bin", "habe", "mochte", "mein", "meine", "meinen"],
};
