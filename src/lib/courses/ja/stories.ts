import type { PictureWord, Story, Voice } from "@/lib/course/types";

/*
 * The Japanese stories: two per unit, built only from words the course has
 * taught by then. Yui, the stories' traveler, is in Japan. Added unit by unit
 * with the drafter (npm run content:stories -- --course ja <n>).
 */
export const stories: Story[] = [];

/** Which recorded voice each story character speaks in. */
export const storyVoices: Record<string, Voice> = { Yui: "maya" };

export const pictureWords: Record<number, PictureWord[]> = {};

/** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
export const glossary: Record<string, string> = {};
