// Types for the JSON mock data. Keep these in sync with the .json files.

import type { Dictionary } from "@/lib/i18n";

export type TutorTurn = {
  id: string;
  speaker: "tutor";
  text: string;
  /** A reusable chunk of the question the learner can echo in their answer. */
  focusPhrase?: string;
  /** Sentence starter shown when the learner taps "Hint". */
  hint?: string;
};

export type Correction = {
  original: string;
  corrected: string;
  changes: { from: string; to: string }[];
  tip: string;
};

export type LearnerTurn = {
  id: string;
  speaker: "learner";
  /** What the speech recogniser heard, shown before any correction. */
  heard: string;
  correction: Correction | null;
};

export type Turn = TutorTurn | LearnerTurn;

export type MockConversation = {
  scenarioId: string;
  tutorName: string;
  level: string;
  turns: Turn[];
};

/** Scenario titles and notes live in the dictionaries under this key. */
export type ScenarioKey = keyof Dictionary["scenarios"];
export type ScenarioTopic = "work" | "daily" | "travel";

export type Scenario = {
  id: string;
  key: ScenarioKey;
  topic: ScenarioTopic;
  minutes: number;
  level: string;
};

export type Learner = {
  name: string;
  level: string;
  tutorName: string;
  todayScenarioId: string;
  streakDays: number;
  longestStreakDays: number;
  /** Oldest first; the last entry is today. Dates are ISO (YYYY-MM-DD). */
  lastSevenDays: { date: string; practised: boolean }[];
};
