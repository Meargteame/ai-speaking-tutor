import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The German course: German for English speakers, level A1, the German of
 * Germany (guides note what changes in Austria and Switzerland). It follows
 * the outline in content/outlines/de.json (29 units: 4 of them German-only).
 * Units are added with the content drafter (npm run content:draft -- --course
 * de <n>), reviewed by a German speaker, then applied. The course is offered
 * to learners once it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "de",
  language: "German",
  ownName: "Deutsch",
  forSpeakers: "English",
  level: "A1",
  locale: "de-DE",
  htmlLang: "de",
  variety: "Germany",
  partner: "Lena",
  partnerAbout: "28, from Hamburg. She is a nurse and lives with her dog, Brezel. She loves cycling along the Elbe, baking on Sundays, board games and live music. Her brother lives in Munich",
  teach: {
    otherVariety: "Austria and Switzerland",
    informal: "du",
    formal: "Sie",
    persons: ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"],
    articles: `"der Tisch", "die Tür", "das Haus"`,
    articleWords: ["der", "die", "das", "den", "dem", "ein", "eine", "einen", "einem", "einer"],
    cutOff: `"Ich komme aus" or "Ich heiße" with nothing after, "Ich möchte" without what`,
    sameAsk: `for "is it far?", "Ist es weit?" counts`,
    structureSlip: `"Ich bin Äthiopien" for "Woher kommst du?" misses "komme aus"`,
  },
};

export const units: Unit[] = [
];
