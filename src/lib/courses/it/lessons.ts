import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The Italian lessons, in the same shape as the Spanish and French ones: each
 * lesson is six phrases, one phrase to say out loud, and one question from
 * Maya to answer in your own words. Written as Italian is written in Italy,
 * with a straight apostrophe (l'acqua, un'amica) and accents always
 * (è, perché, città).
 */

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {};

export const defs: Record<number, LessonDef[]> = {};

const twins: [string, string][] = [];
const alsoRight: Record<string, string[]> = {};
const mixUps: Record<string, string[]> = {};
const pictures: Record<string, string> = {};

export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "e",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space (l', un').
  dangling: ["di", "d", "del", "della", "a", "al", "alla", "da", "in", "per", "con", "su", "e", "ma", "il", "lo", "la", "l", "i", "gli", "le", "un", "uno", "una", "mi", "chiamo", "vorrei", "voglio", "sono", "ho", "mio", "mia"],
};
