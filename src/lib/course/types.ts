import type { BuddyKind } from "@/components/buddy/Buddy";

/*
 * The shape of a course. Every language (src/lib/courses/<id>/) fills the same
 * shape, and the app reads it through getCourse() (./index.ts).
 *
 * A note on names: phrases keep the field name `es` from when Spanish was the
 * only course. It means "the phrase in the course's language", whatever that is.
 */

export type CourseId = "es" | "fr" | "it" | "de" | "pt-br" | "pt-pt" | "en" | "ja";

/** About a course: what it is called, and how its language is spoken and heard. */
export type CourseMeta = {
  id: CourseId;
  /** "Spanish" */
  language: string;
  /** The language's own name: "Español" */
  ownName: string;
  /** Who the course is for: "English" (speakers). */
  forSpeakers: string;
  level: "A1";
  /** For speech recognition and voices: "es-ES" */
  locale: string;
  /** For lang="" attributes: "es" */
  htmlLang: string;
  /** Where the course's language is from: "Spain" */
  variety: string;
  /** The tutor's name in role-plays and free talk. */
  partner: string;
  /** Who the partner is, for free talk: simple facts they can share about themselves, in words an A1 learner knows. */
  partnerAbout: string;
  /** Language facts the AI prompts and the translator need. */
  teach: Teach;
};

/** How the AI talks about this language. Examples are written in the language itself. */
export type Teach = {
  /** The other big variety, shown as the alternative wording: "Latin America". */
  otherVariety: string;
  /** Informal and formal "you": "tú" / "usted". */
  informal: string;
  formal: string;
  /** Labels for the six present-tense persons, in table order (yo, tú, él, nosotros, vosotros, ellos). */
  persons: [string, string, string, string, string, string];
  /** Nouns with their article, for the translator: '"la mesa", "el tren"'. */
  articles: string;
  /** The articles themselves, as norm() writes them ("l'" is "l"): picture recall accepts a noun with or without one. */
  articleWords: string[];
  /** Sentences that stop before the information: '"Soy de" or "Me llamo" with nothing after'. */
  cutOff: string;
  /** The same question in other words: 'for "is it far?", "¿Está cerca?" counts'. */
  sameAsk: string;
  /** A slip in the structure a question practises: '"Yo soy Etiopía" for "¿De dónde eres?" misses "de"'. */
  structureSlip: string;
};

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

export type Phrase = { es: string; en: string };

/** A phrase in the course language and a meaning: its own, or the one a learner chose for it. */
export type Pair = [es: string, en: string];

/**
 * One practice exercise. `ref` lists the phrases it tests, so a mistake can
 * send exactly those phrases back to tomorrow's review. `fresh` marks the
 * first exercise on a phrase no earlier lesson has taught. `word` marks an
 * exercise on single words instead of phrases.
 */
export type Ex = (
  /** Read the phrase, choose the English. */
  | { t: "choose"; prompt: string; options: string[]; answer: string }
  /** Read the English, choose the phrase: picture cards if every option has an `img` (a file in public/words), otherwise text. */
  | { t: "pick"; en: string; options: { es: string; img?: string }[]; answer: string }
  /** "Write this": `tiles` holds the words and a few that don't belong; `answers` is every word order that is right. `heard` makes it "Tap what you hear". */
  | { t: "build"; es: string; en: string; tiles: string[]; answers: string[]; heard?: boolean }
  /** `before` and `after` are the text on either side of the gap, spaces and punctuation included. */
  | { t: "gap"; before: string; after: string; options: string[]; answer: string; en: string }
  | { t: "listen"; audio: string; options: string[]; answer: string }
  /** `pairs` line up with `ref`; `right` is the order of the English column. */
  | { t: "match"; pairs: Pair[]; right: string[] }
  /** Say the phrase out loud. `recall`: only the English is shown, so it has to be remembered. */
  | { t: "say"; es: string; en: string; recall: boolean }
) & { ref: string[]; fresh?: boolean; word?: boolean };

/**
 * "Answer the tutor": Maya asks a real question and the learner answers in
 * their own words. Any answer that fits one of `accept` counts: words to find
 * (accents and case ignored), where "_" stands for any word the learner
 * chooses, as in "soy de _" (any country).
 */
export type Ask = {
  q: string;
  en: string;
  accept: string[];
  /** A model answer; "…" marks where the learner's own details go. */
  hint: string;
  /** What to try after a miss. */
  tip: string;
  /** Maya's reply to a good answer. */
  reply: string;
  replyEn: string;
  /** The answer is the learner's name: the hint can use it. */
  own?: "name";
};

/**
 * One lesson as written: six phrases, the one to say out loud and a tip for it.
 * `words`: every word in the phrases that no earlier lesson's list has taught,
 * lowercase, in the order they come up. The practice then teaches each one just
 * before the first phrase that needs it. Without it, practice starts from phrases.
 */
export type LessonDef = { speak: Phrase; tip: string; phrases: Phrase[]; words?: Phrase[] };

export type LessonContent = {
  warmUp: Phrase[];
  phrases: Phrase[];
  /** The single words this lesson teaches, if it has a list. */
  words: Phrase[];
  /** Every phrase met so far, this lesson's first, then its words. Wrong answers can come from any of them. */
  known: Phrase[];
  speak: Phrase;
  speakTip: string;
  ask: Ask;
};

/* ---------- Checkpoints ---------- */

export type Turn = { waiter: string; en: string; you: string; keys: string[]; hint?: string; note?: string; completes: string };
export type CheckpointDef = {
  title: string;
  who: string;
  kind: "maya" | "pip" | "sunny" | "momo";
  prop?: "coffee" | "key" | "heart" | "suitcase";
  tint: string;
  scene: string;
  headline: string;
  tasks: { id: string; label: string; doneWhen: string }[];
  turns: Turn[];
  closing: { waiter: string; en: string };
  words: string[];
};

/* ---------- Guides ---------- */

/** `show`: the two examples the guidebook shows (by position), when the first two don't make the point. All are recorded and listed for review. */
export type GuideNote = { title: string; text: string; examples: Phrase[]; show?: [number, number] };
export type GuideSound = { word: string; tip: string };
/** How a phrase differs between the course's variety and the other main one (Spain and Latin America; France and Canada). */
export type GuideRegional = { en: string; spain: string; latam: string; note?: string };
export type Guide = { intro: string; notes: GuideNote[]; sounds: GuideSound[]; regional: GuideRegional[] };

/* ---------- Stories ---------- */

/** The four recorded voices (one per tutor character). */
export type Voice = "maya" | "pip" | "sunny" | "momo";
export type StoryLine = { who: string; es: string; en: string };
export type Question = { q: string; options: string[]; answer: number };
export type Story = { id: string; unit: number; level: 1 | 2; minutes: number; title: string; intro: string; hero: string; lines: StoryLine[]; questions: Question[] };
export type PictureWord = { es: string; en: string; picture: string };

/* ---------- Sound clinic ---------- */

export type Word = { es: string; en: string };
export type Drill = {
  id: string;
  title: string;
  /** One line for the sound map. */
  short: string;
  /** Plain-English tip, written for an English speaker. */
  tip: string;
  /** How to make the sound, step by step. */
  steps: string[];
  /** What English speakers usually do instead. */
  mistake: string;
  /** Essential sounds come first; the rest sharpen your accent. */
  level: "Essential" | "Next" | "Challenge";
  /** Which kind of check fits: `word` matches one word, `accent` must also respect the written accent, `phrase` scores a whole phrase. */
  check: "word" | "accent" | "phrase";
  items: Word[][]; // each entry is a pair (or a single word) to practise
  /** Short everyday sentences using the sound, for the "In sentences" stage. */
  sentences: Word[];
};

/* ---------- Phrasebook and free talk ---------- */

export type PhraseEntry = { es: string; en: string; note?: string };
export type Category = { id: string; title: string; phrases: PhraseEntry[] };

export type Goal = { id: string; label: string };
/** A line of the example chat shown before free talk opens: the partner or the learner. */
export type TasteLine = { who: "partner" | "you"; es: string; en?: string };
export type Scenario = { id: string; title: string; blurb: string; icon: "plane" | "coffee" | "key" | "briefcase" | "chat" | "target"; tint: string; role: string; setting: string; goals: Goal[]; starters: string[] };

/* ---------- A whole course ---------- */

/** The language rules the practice generator needs to make good wrong answers. */
export type LangRules = {
  /** Phrases an English speaker could translate the same way. Never a wrong answer for each other. */
  twins: [string, string][];
  /** Words that would also make a phrase right, so they are never offered as wrong ones. */
  alsoRight: Record<string, string[]>;
  /** Words learners really do mix up, the likeliest first. */
  mixUps: Record<string, string[]>;
  /** Phrases with a picture in public/words. */
  pictures: Record<string, string>;
  /** The word for "and": it stays in place when the parts of a sentence swap. */
  and: string;
  /** Words a finished phrase can't end on ("Soy de", "Me llamo"): the checkpoint grader won't accept a quote that ends on one. Lowercase, no accents. */
  dangling: string[];
};

/** Everything a language provides. */
export type CourseData = {
  meta: CourseMeta;
  units: Unit[];
  /** Lessons by unit, in order. */
  defs: Record<number, LessonDef[]>;
  /** Maya's question for each lesson, by unit, in lesson order. */
  asks: Record<number, Ask[]>;
  rules: LangRules;
  checkpoints: Record<number, CheckpointDef>;
  guides: Record<number, Guide>;
  /** "Good to know" notes for single phrases, keyed by the phrase as the lessons write it. */
  phraseNotes: Record<string, string>;
  stories: Story[];
  /** Which recorded voice each story character speaks in. Every speaker in `stories` needs one, and no two speakers in one story share a voice. */
  storyVoices: Record<string, Voice>;
  pictureWords: Record<number, PictureWord[]>;
  /** Story words with meanings, for tap-a-word. Lowercase, no punctuation. */
  glossary: Record<string, string>;
  drills: Drill[];
  /** Sound clinic words the speech engine may write another way although they were said right ("vu" → "vue", "deux" → "2"). Keys and values as norm() writes them. */
  heardAs: Record<string, string[]>;
  phrasebook: Category[];
  scenarios: Scenario[];
  /** A short example of free talk, shown to learners who can't open it yet. */
  taste: TasteLine[];
};

/** A course with its lessons worked out: what the app uses. */
export type Course = CourseData & {
  lessonContent(unitId: number, idx: number): LessonContent;
  lessonPractice(unitId: number, idx: number): Ex[];
  unitPhrases(unitId: number): Phrase[];
  checkpointFor(unitId: number): CheckpointDef;
  guideFor(unitId: number): Guide | null;
  /** How many lessons and questions a unit really has (0 when it has none), for the content check. */
  contentCounts(unitId: number): { lessons: number; asks: number };
};

export type { BuddyKind };
