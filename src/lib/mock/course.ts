/*
 * Mock course for the learning-process spec: Spanish A1, five units. Unit 3
 * (At the café) is the current one. Everything here is sample content.
 */

export type UnitStatus = "done" | "current" | "locked";

export type Unit = {
  id: number;
  title: string;
  goal: string;
  example: string;
  canDo: string;
  status: UnitStatus;
  lessons: string[];
  lessonsDone: number;
  icon: "chat" | "key" | "coffee" | "plane" | "smalltalk";
};

export const course = {
  language: "Spanish",
  level: "A1",
  native: "English",
};

export const units: Unit[] = [
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you are from", example: "Hola, me llamo Ana. Soy de Kenia.", canDo: "I can greet people and introduce myself", status: "done", lessons: ["Greetings", "Your name", "Where you are from", "Meeting someone", "Review"], lessonsDone: 5, icon: "chat" },
  { id: 2, title: "Numbers and prices", goal: "Understand and say prices and quantities", example: "¿Cuánto cuesta? Son tres euros.", canDo: "I can understand and say prices", status: "done", lessons: ["Numbers 1–10", "Numbers 11–100", "Prices", "Quantities"], lessonsDone: 4, icon: "key" },
  { id: 3, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un café, por favor. La cuenta, por favor.", canDo: "I can order at a café", status: "current", lessons: ["Ordering a drink", "Ordering food", "Asking the price", "Paying", "Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 4, title: "Getting around", goal: "Ask for and understand simple directions", example: "¿Dónde está la estación? A la derecha.", canDo: "I can ask for and follow directions", status: "locked", lessons: ["Places in town", "Left and right", "Asking the way", "Transport", "Directions review"], lessonsDone: 0, icon: "plane" },
  { id: 5, title: "Talking about yourself", goal: "Talk about family, work and hobbies", example: "Tengo dos hermanos. Me gusta leer.", canDo: "I can talk about my family, work and hobbies", status: "locked", lessons: ["Family", "Work", "Hobbies", "Likes and dislikes", "Describing people", "Review"], lessonsDone: 0, icon: "smalltalk" },
];

export const today = { minutes: 4, goal: 10, dueReview: 7, streak: 6 };

export type Phrase = { es: string; en: string };

export const warmUp: Phrase[] = [
  { es: "Hola", en: "Hello" },
  { es: "Gracias", en: "Thank you" },
  { es: "¿Cuánto cuesta?", en: "How much is it?" },
];

export const newPhrases: Phrase[] = [
  { es: "Un café", en: "A coffee" },
  { es: "Un té", en: "A tea" },
  { es: "Un agua", en: "A water" },
  { es: "Por favor", en: "Please" },
  { es: "Un café, por favor", en: "A coffee, please" },
  { es: "Para mí, un té", en: "For me, a tea" },
];

export type Ex =
  | { t: "choose"; prompt: string; options: string[]; answer: string }
  | { t: "build"; en: string; words: string[] }
  | { t: "gap"; before: string; after: string; options: string[]; answer: string; en: string }
  | { t: "listen"; audio: string; options: string[]; answer: string }
  | { t: "type"; audio: string }
  | { t: "match"; pairs: [string, string][] };

export const exercises: Ex[] = [
  { t: "choose", prompt: "Para mí, un té", options: ["For me, a tea", "For me, a coffee", "A tea, please"], answer: "For me, a tea" },
  { t: "build", en: "A coffee, please", words: ["Un", "café", "por", "favor"] },
  { t: "listen", audio: "un agua", options: ["un té", "un agua", "un café"], answer: "un agua" },
  { t: "choose", prompt: "Un café, por favor", options: ["A coffee, please", "A tea, please", "The bill, please"], answer: "A coffee, please" },
  { t: "gap", before: "La", after: ", por favor", options: ["cuenta", "café", "té"], answer: "cuenta", en: "The bill, please" },
  { t: "match", pairs: [["Un café", "A coffee"], ["Un té", "A tea"], ["Un agua", "A water"], ["Por favor", "Please"], ["Gracias", "Thank you"]] },
  { t: "type", audio: "Un café, por favor" },
];

export const speakPhrase = "Un café, por favor";
export const speakScores = [
  { key: "almost", label: "Almost", tip: "Your “café” was close. The stress falls on the last sound: ca-FÉ. Hear it slowly, then try again." },
  { key: "great", label: "Great", tip: "That sounded natural. Say it once more to lock it in." },
  { key: "great", label: "Great", tip: "Clear and steady. You can order a drink now." },
] as const;

/* ---------- checkpoint ---------- */
export const checkpoint = {
  title: "At the café",
  scene: "You are in a café in Madrid. Order a drink and something to eat, ask how much it costs, and pay.",
  tasks: [
    { id: "drink", label: "Order a drink", doneWhen: "The waiter understood what was ordered" },
    { id: "food", label: "Order food", doneWhen: "The waiter understood what was ordered" },
    { id: "price", label: "Ask the price", doneWhen: "You asked in Spanish" },
    { id: "pay", label: "Pay", doneWhen: "You asked for the bill or said how you will pay" },
  ],
  turns: [
    { waiter: "¡Hola! ¿Qué quieres?", en: "Hello! What would you like?", you: "Hola. Un café, por favor.", completes: "drink" },
    { waiter: "Muy bien. ¿Y para comer?", en: "Very good. And to eat?", you: "Un bocadillo, por favor.", hint: "un bocadillo", completes: "food" },
    { waiter: "Perfecto. Un café y un bocadillo.", en: "Perfect. A coffee and a sandwich.", you: "¿Cuánto cuesta?", completes: "price" },
    { waiter: "Son seis euros.", en: "That's six euros.", you: "La cuenta, por favor.", completes: "pay" },
  ],
  closing: { waiter: "Claro, la cuenta. Aquí tiene.", en: "Of course, the bill. Here you are." },
} as const;

/* ---------- review (spaced repetition) ---------- */
export const intervals = ["1 day", "3 days", "1 week", "3 weeks"];
export const reviewDeck: (Phrase & { stage: number; weak?: boolean })[] = [
  { es: "La cuenta, por favor", en: "The bill, please", stage: 0, weak: true },
  { es: "¿Cuánto cuesta?", en: "How much is it?", stage: 1 },
  { es: "Son tres euros", en: "It's three euros", stage: 1 },
  { es: "Me llamo Ana", en: "My name is Ana", stage: 2 },
  { es: "Soy de Kenia", en: "I am from Kenya", stage: 2 },
  { es: "Gracias", en: "Thank you", stage: 3 },
  { es: "Hola", en: "Hello", stage: 3 },
];

/* ---------- progress ---------- */
export const progress = {
  minutesByDay: [{ d: "Thu", m: 6 }, { d: "Fri", m: 10 }, { d: "Sat", m: 8 }, { d: "Sun", m: 0, skip: true }, { d: "Mon", m: 12 }, { d: "Tue", m: 9 }, { d: "Wed", m: 4 }],
  pronunciation: [52, 58, 61, 66, 70, 74],
  minutesSpoken: 47,
  phrasesMastered: 38,
  checkpointsPassed: 2,
  checkpointsTotal: 5,
  streak: 6,
  longest: 12,
};

export const profile = [
  { field: "Level and position", example: "A1, Unit 3, Lesson 1", use: "Which lesson comes next" },
  { field: "Phrase strength", example: "“La cuenta”: weak, due tomorrow", use: "Review order" },
  { field: "Recurring mistakes", example: "Mixes up el / la; drops the r sound", use: "Targeted review, checkpoint focus areas" },
  { field: "Pronunciation scores", example: "Trilled rr: 45/100", use: "Extra speaking drills" },
  { field: "Goal and interests", example: "Travel; likes football", use: "Scenario choice in later levels" },
  { field: "Can-do goals passed", example: "Greet and introduce, understand prices", use: "Progress view and certificate" },
];
