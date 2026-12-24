import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The English lessons, in the same shape as the other courses: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Written in American English: color, center, and
 * the American word (apartment, elevator, check, vacation).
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
  twins, alsoRight, mixUps, pictures, and: "and",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space.
  dangling: ["a", "an", "the", "to", "of", "in", "on", "at", "for", "with", "from", "and", "or", "but", "my", "your", "his", "her", "i", "im", "id", "ill", "name", "is", "am", "are", "like", "have", "some"],
};
