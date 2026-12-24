import type { PictureWord, Story, Voice } from "@/lib/course/types";

/*
 * The English stories: two per unit, built only from words the course has
 * taught by then. Emma, the stories' traveler, is in the United States. Added
 * unit by unit with the drafter (npm run content:stories -- --course en <n>).
 */
export const stories: Story[] = [
];

/** Which recorded voice each story character speaks in. */
/* Emma speaks as maya and Jack as pip once stories land (the voice test needs a speaker in a story). */
export const storyVoices: Record<string, Voice> = {};

export const pictureWords: Record<number, PictureWord[]> = {
};

/** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
export const glossary: Record<string, string> = {
};
