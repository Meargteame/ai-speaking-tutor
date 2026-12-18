/**
 * One short story per unit, built only from phrases the unit teaches, plus the
 * picture-recall words (concrete nouns).
 */

import type { PictureWord, Story } from "@/lib/course/types";

export const stories: Story[] = [];

export const pictureWords: Record<number, PictureWord[]> = {};

/** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
export const glossary: Record<string, string> = {};
