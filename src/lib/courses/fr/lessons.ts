import type { Ask, LangRules, LessonDef } from "@/lib/course/types";

/*
 * The French lessons, in the same shape as the Spanish ones: each lesson is
 * six phrases, one phrase to say out loud, and one question from Maya to
 * answer in your own words. Written as French is written in France, with a
 * straight apostrophe (j'ai, l'eau) and no space before ? or !.
 */

/** One question per lesson, in lesson order. */
export const asks: Record<number, Ask[]> = {
};

export const defs: Record<number, LessonDef[]> = {
};

/** Phrases with a picture in public/words. */
const pictures: Record<string, string> = {};

/** Phrases an English speaker could translate the same way. Never a wrong answer for each other. */
const twins: [string, string][] = [];

/** Words that would also make a phrase right, so they are never offered as wrong ones. */
const alsoRight: Record<string, string[]> = {
};

/** Words learners really do mix up, the likeliest first: the best wrong answers, once they have been taught. */
const mixUps: Record<string, string[]> = {
  un: ["une"], une: ["un"], le: ["la"], la: ["le"], les: ["des"], des: ["les"],
  je: ["tu"], tu: ["je"], suis: ["ai"], ai: ["suis"], est: ["es"], es: ["est"], sont: ["est"],
  de: ["à"], à: ["de"], au: ["aux"], du: ["des"], pour: ["par"], par: ["pour"], avec: ["de"],
  bonjour: ["bonsoir"], bonsoir: ["bonjour"], merci: ["pardon"], où: ["comment", "quoi"], combien: ["comment"],
  voudrais: ["veux"], veux: ["voudrais"], mon: ["ma"], ma: ["mon"],
};

/** What the practice generator needs to know about French. */
export const rules: LangRules = {
  twins, alsoRight, mixUps, pictures, and: "et",
  // As the grader compares them: lowercase, no accents, an apostrophe read as a space (d', l').
  dangling: ["de", "d", "du", "des", "a", "au", "aux", "en", "le", "la", "les", "l", "un", "une", "pour", "par", "avec", "et", "chez", "appelle", "voudrais", "veux", "mon", "ma", "mes"],
};
