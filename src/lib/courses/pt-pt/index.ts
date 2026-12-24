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

/** Portuguese (Portugal), A1. Not offered to learners until it has a unit. */
export const portuguesePt: CourseData = { meta, units, defs, asks, rules, checkpoints, guides, phraseNotes, stories, storyVoices, pictureWords, glossary, drills, heardAs, phrasebook, scenarios, taste };
