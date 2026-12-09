// Types for the JSON mock data. Keep these in sync with the .json files.

export type TutorTurn = { id: string; speaker: "tutor"; text: string };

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
