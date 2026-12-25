"use client";
import { useSyncExternalStore } from "react";
import { courseDoc } from "@/lib/courseDoc";

/* Every checkpoint attempt, per course, so a retake can be compared with the last one. Kept on this device and synced to the account. */
export type Attempt = {
  at: string;           // ISO date
  mode: "guided" | "challenge";
  tasks: number;
  total: number;
  hints: number;
  skips: number;
  fixes: number;        // corrections the AI grader flagged (0 in the scripted version)
  turns: number;        // things the learner said
  minutes: number;
  score: number;        // 0-100
  ai: boolean;
};
type Store = Record<string, Attempt[]>;

const EMPTY: Store = {};
const doc = courseDoc<Store>("talkly-checkpoints-v1", "checkpoints", () => ({}), (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Store) : {}));
const read = () => doc.read();
const write = (next: Store) => doc.write(next);

/** Tasks are 60 points, doing it without hints 20, and speaking without needing corrections 20. */
export function scoreOf(a: Pick<Attempt, "tasks" | "total" | "hints" | "fixes" | "mode">) {
  const tasks = a.total ? (a.tasks / a.total) * 60 : 0;
  const independence = a.mode === "challenge" ? 20 : Math.max(0, 20 - a.hints * 5);
  const accuracy = Math.max(0, 20 - a.fixes * 5);
  return { tasks: Math.round(tasks), independence, accuracy, total: Math.round(tasks + independence + accuracy) };
}

export function saveAttempt(unitId: number, a: Attempt) { const s = read(); write({ ...s, [unitId]: [...(s[unitId] ?? []), a].slice(-20) }); }
export const attemptsFor = (s: Store, unitId: number) => s[unitId] ?? [];
export function useAttempts(): Store {
  return useSyncExternalStore(doc.subscribe, () => doc.read(), () => EMPTY);
}

/** For syncing with the account, one per course (see learnerSync). */
export const syncables = doc.syncables;
/** Every course's attempts, for trophies. */
export const allAttempts = (): Attempt[] => doc.all().flatMap((s) => Object.values(s).flat());
