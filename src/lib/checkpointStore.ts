"use client";
import { useSyncExternalStore } from "react";

/* Every checkpoint attempt, so a retake can be compared with the last one. Kept on this device only. */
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

const KEY = "talkly-checkpoints-v1";
const EMPTY: Store = {};
let cache: Store | null = null;
const subs = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); cache = v && typeof v === "object" && !Array.isArray(v) ? (v as Store) : {}; } catch { cache = {}; }
  return cache;
}
function write(next: Store) { cache = next; try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ } subs.forEach((f) => f()); }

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
  return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => (typeof window === "undefined" ? EMPTY : read()), () => EMPTY);
}

/** For syncing with the account (see learnerSync). */
export const syncable = { ns: "checkpoints", get: () => read() as unknown, set: (d: unknown) => write(d as Store), clear: () => write({}), subscribe: (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; } };
