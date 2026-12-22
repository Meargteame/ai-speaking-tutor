import type { CourseMeta, Unit } from "@/lib/course/types";

/*
 * The Spanish course: Spanish for English speakers, level A1, the Spanish of
 * Spain. Each unit has 4–5 lessons and ends with a checkpoint. Lesson content
 * lives in lessons.ts, checkpoints in checkpoints.ts.
 */

export const meta: CourseMeta = {
  id: "es",
  language: "Spanish",
  ownName: "Español",
  forSpeakers: "English",
  level: "A1",
  locale: "es-ES",
  htmlLang: "es",
  variety: "Spain",
  partner: "Lucía",
  partnerAbout: "29, from Madrid. She works in a bookshop and lives with her cat, Churro. She loves cooking, coffee with friends, walking in the park on Sundays and old films. She has a brother in Valencia",
  teach: {
    otherVariety: "Latin America",
    informal: "tú",
    formal: "usted",
    persons: ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"],
    articles: `"la mesa", "el tren"`,
    articleWords: ["el", "la", "los", "las", "un", "una", "unos", "unas"],
    cutOff: `"Soy de" or "Me llamo" with nothing after, "Quiero" without what`,
    sameAsk: `for "is it far?", "¿Está cerca?" counts`,
    structureSlip: `"Yo soy Etiopía" for "¿De dónde eres?" misses "de"`,
  },
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you are from", example: "Hola, me llamo Ana. Soy de Kenia.", canDo: "I can greet people and introduce myself", status: "current", lessons: ["Hello and goodbye", "Your name", "Where you are from", "How are you?"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un café, por favor. La cuenta, por favor.", canDo: "I can order at a café", status: "locked", lessons: ["Ordering a drink", "Ordering food", "Asking the price", "Paying", "Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask for and understand simple directions", example: "¿Dónde está la estación? A la derecha.", canDo: "I can ask for and follow directions", status: "locked", lessons: ["Places in town", "Left and right", "Asking the way", "Transport", "Directions review"], lessonsDone: 0, icon: "plane" },
];
