/*
 * The V1 course: Spanish for English speakers, level A1, three units. Each
 * unit has 4–5 lessons and ends with a checkpoint. Lesson content lives in
 * lessons.ts, checkpoints in checkpoints.ts.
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
  { id: 1, title: "Hello and introductions", goal: "Greet someone, say your name and where you are from", example: "Hola, me llamo Ana. Soy de Kenia.", canDo: "I can greet people and introduce myself", status: "current", lessons: ["Hello and goodbye", "Your name", "Where you are from", "How are you?"], lessonsDone: 0, icon: "chat" },
  { id: 2, title: "At the café", goal: "Order food and drink, ask the price, pay", example: "Un café, por favor. La cuenta, por favor.", canDo: "I can order at a café", status: "locked", lessons: ["Ordering a drink", "Ordering food", "Asking the price", "Paying", "Café review"], lessonsDone: 0, icon: "coffee" },
  { id: 3, title: "Getting around", goal: "Ask for and understand simple directions", example: "¿Dónde está la estación? A la derecha.", canDo: "I can ask for and follow directions", status: "locked", lessons: ["Places in town", "Left and right", "Asking the way", "Transport", "Directions review"], lessonsDone: 0, icon: "plane" },
];

export type Phrase = { es: string; en: string };

/** A Spanish phrase and a meaning: its own, or the one a learner chose for it. */
export type Pair = [es: string, en: string];

/**
 * One practice exercise. `ref` lists the Spanish phrases it tests, so a
 * mistake can send exactly those phrases back to tomorrow's review. `fresh`
 * marks the first exercise on a phrase no earlier lesson has taught.
 */
export type Ex = (
  /** Read the Spanish, choose the English. */
  | { t: "choose"; prompt: string; options: string[]; answer: string }
  /** Read the English, choose the Spanish: picture cards if every option has an `img` (a file in public/words), otherwise text. */
  | { t: "pick"; en: string; options: { es: string; img?: string }[]; answer: string }
  /** "Write this in Spanish": `tiles` holds the words and a few that don't belong; `answers` is every word order that is right. `heard` makes it "Tap what you hear". */
  | { t: "build"; es: string; en: string; tiles: string[]; answers: string[]; heard?: boolean }
  /** `before` and `after` are the text on either side of the gap, spaces and punctuation included. */
  | { t: "gap"; before: string; after: string; options: string[]; answer: string; en: string }
  | { t: "listen"; audio: string; options: string[]; answer: string }
  /** `pairs` line up with `ref`; `right` is the order of the English column. */
  | { t: "match"; pairs: Pair[]; right: string[] }
) & { ref: string[]; fresh?: boolean };

/**
 * Days until a phrase comes back, by stage. A mistake drops it to stage 0
 * (tomorrow); see `rateCard` in progressStore.ts for what happens next.
 */
export const intervalDays = [1, 3, 7, 21, 60, 180];
export const intervalLabels = ["1 day", "3 days", "1 week", "3 weeks", "2 months", "6 months"];

/** What the tutor remembers about a learner (shown on Progress and Profile). */
export const profile = [
  { field: "Level and position", example: "A1, Unit 2, Lesson 1", use: "Which lesson comes next" },
  { field: "Phrase strength", example: "“La cuenta”: missed, due tomorrow", use: "Review order" },
  { field: "Speaking results", example: "“Me llamo Ana”: said clearly", use: "Which phrases to practise out loud" },
  { field: "Daily goal", example: "10 minutes a day", use: "Your streak and daily goals" },
  { field: "Can-do goals passed", example: "Greet and introduce", use: "Progress view" },
];
