import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Italian course: Italian for English speakers, level A1, the Italian of
 * Italy. It follows the outline in content/outlines/it.json. Units are added
 * with the content drafter (npm run content:draft -- --course it <n>),
 * reviewed by an Italian speaker, then applied. The course is offered to
 * learners once it has a unit, and until then it shows as "coming soon".
 */

export const meta: CourseMeta = {
  id: "it",
  language: "Italian",
  ownName: "Italiano",
  forSpeakers: "English",
  level: "A1",
  locale: "it-IT",
  htmlLang: "it",
  variety: "Italy",
  partner: "Giulia",
  partnerAbout: "29, from Bologna. She is a physiotherapist and lives with her cat, Pasta. She loves cooking with her grandmother, Sunday walks under the porticoes, cycling and old Italian films. Her brother lives in Milan",
  teach: {
    otherVariety: "Switzerland (Ticino)",
    informal: "tu",
    formal: "Lei",
    persons: ["io", "tu", "lui / lei", "noi", "voi", "loro"],
    articles: `"il tavolo", "la casa", "l'acqua", "lo zaino"`,
    articleWords: ["il", "lo", "la", "l", "i", "gli", "le", "un", "uno", "una"],
    cutOff: `"Sono di" or "Mi chiamo" with nothing after, "Vorrei" without what`,
    sameAsk: `for "is it far?", "È lontano?" counts`,
    structureSlip: `"Sono Etiopia" for "Di dove sei?" misses "di"`,
  },
};

export const units: Unit[] = [];
