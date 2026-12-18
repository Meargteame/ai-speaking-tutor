import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The French course: French for English speakers, level A1, the French of
 * France (guides note what changes in Canada and Africa). It mirrors the
 * Spanish course unit for unit. Units are added with the content drafter
 * (npm run content:draft -- --course fr <n>), reviewed by a French speaker,
 * then applied. The course is offered to learners once it has a unit.
 */

export const meta: CourseMeta = {
  id: "fr",
  language: "French",
  ownName: "Français",
  forSpeakers: "English",
  level: "A1",
  locale: "fr-FR",
  htmlLang: "fr",
  variety: "France",
  partner: "Camille",
  teach: {
    otherVariety: "Canada (Québec)",
    informal: "tu",
    formal: "vous",
    persons: ["je", "tu", "il / elle / on", "nous", "vous", "ils / elles"],
    articles: `"la table", "le train", "l'eau"`,
    articleWords: ["le", "la", "les", "l", "un", "une", "des"],
    cutOff: `"Je viens de" or "Je m'appelle" with nothing after, "Je voudrais" without what`,
    sameAsk: `for "is it far?", "C'est près?" counts`,
    structureSlip: `"Je viens Éthiopie" for "Tu viens d'où?" misses "d'"`,
  },
};

export const units: Unit[] = [
];
