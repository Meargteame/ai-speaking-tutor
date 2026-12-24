import type { PictureWord, Story, Voice } from "@/lib/course/types";

/*
 * The Brazilian Portuguese stories: two per unit, built only from words the
 * course has taught by then. Ana, the stories' traveler, is in Brazil. Added
 * unit by unit with the drafter (npm run content:stories -- --course pt-br <n>).
 */
export const stories: Story[] = [
];

/** Which recorded voice each story character speaks in. */
export const storyVoices: Record<string, Voice> = {
  Ana: "maya",
  Pedro: "pip",
};

export const pictureWords: Record<number, PictureWord[]> = {
};

/** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
export const glossary: Record<string, string> = {
};
