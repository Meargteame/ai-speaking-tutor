import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The Brazilian Portuguese lessons, in the same shape as the other courses:
 * each lesson is six phrases, one phrase to say out loud, and one question
 * from Maya to answer in your own words. Written as Portuguese is written in
 * Brazil: accents and the cedilla always, você as the everyday "you".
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
  twins, alsoRight, mixUps, pictures, and: "e",
  // As the grader compares them: lowercase, no accents (ã is a, ç is c), an apostrophe read as a space.
  dangling: ["de", "do", "da", "em", "no", "na", "num", "numa", "com", "para", "por", "a", "ao", "e", "ou", "mas", "o", "os", "as", "um", "uma", "eu", "me", "chamo", "sou", "tenho", "queria", "meu", "minha", "meus", "minhas"],
};
