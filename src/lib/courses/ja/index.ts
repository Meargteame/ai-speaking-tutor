import type { CourseData } from "@/lib/course/types";
import { checkpoints } from "./checkpoints";
import { guides, phraseNotes } from "./guide";
import { asks, defs, rules } from "./lessons";
import { phrasebook } from "./phrasebook";
import { heardAs } from "./heard";
import { drills } from "./sounds";
import { glossary, pictureWords, storyVoices, stories } from "./stories";
import { scenarios, taste } from "./talk";
import { meta, units } from "./units";

/**
 * Japanese (Japan), A1. Written in house romaji (see content/outlines/README.md and src/lib/textNorm.ts); the voice
 * gets kana. Not offered to learners until it has a unit.
 */
export const japanese: CourseData = { meta, units, defs, asks, rules, checkpoints, guides, phraseNotes, stories, storyVoices, pictureWords, glossary, drills, heardAs, phrasebook, scenarios, taste };
