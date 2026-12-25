"use client";
import { useSyncExternalStore } from "react";
import { courseDoc } from "@/lib/courseDoc";

/* How the learner is doing on each practice word, per course. Kept on this device and synced to the account. */
export type WordStat = { tries: number; right: number; last: string };
type Tally = { tries: number; right: number };
type Store = {
  words: Record<string, WordStat>;
  sessions: number;
  /** Listening: did you pick the word you heard? */
  ear: Record<string, Tally>;
  /** Best end-of-sound check score (0–100) per sound. */
  passed: Record<string, number>;
  /** Spoken tries per day, for the history chart. */
  daily: Record<string, Tally>;
  diagnosed: boolean;
};

const fresh = (): Store => ({ words: {}, sessions: 0, ear: {}, passed: {}, daily: {}, diagnosed: false });
const EMPTY: Store = fresh();
const doc = courseDoc<Store>("talkly-sounds-v1", "sounds", fresh, (v) => (v && typeof v === "object" && (v as Store).words ? { ...fresh(), ...(v as Store) } : fresh()));
const read = () => doc.read();
const write = (next: Store) => doc.write(next);

const dayKey = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const bump = (t: Tally | undefined, ok: boolean): Tally => ({ tries: (t?.tries ?? 0) + 1, right: (t?.right ?? 0) + (ok ? 1 : 0) });

export function recordWord(word: string, ok: boolean) {
  const s = read();
  const w = s.words[word] ?? { tries: 0, right: 0, last: "" };
  const d = dayKey();
  write({ ...s, words: { ...s.words, [word]: { tries: w.tries + 1, right: w.right + (ok ? 1 : 0), last: d } }, daily: { ...s.daily, [d]: bump(s.daily[d], ok) } });
}
export function recordEar(word: string, ok: boolean) { const s = read(); write({ ...s, ear: { ...s.ear, [word]: bump(s.ear[word], ok) } }); }
export function recordCheck(drillId: string, score: number) { const s = read(); write({ ...s, passed: { ...s.passed, [drillId]: Math.max(s.passed[drillId] ?? 0, score) } }); }
export const markDiagnosed = () => write({ ...read(), diagnosed: true });
export const PASS = 80;
export const recordSession = () => write({ ...read(), sessions: read().sessions + 1 });
export const resetSounds = () => write(fresh());

/** A word counts as mastered after it has been heard right twice. */
export const mastered = (w?: WordStat) => !!w && w.right >= 2;
export const weak = (w?: WordStat) => !!w && w.tries > w.right;

export function useSounds(): Store {
  return useSyncExternalStore(doc.subscribe, () => doc.read(), () => EMPTY);
}

/** For syncing with the account, one per course (see learnerSync). */
export const syncables = doc.syncables;
/** Best score of every sound check passed, in every course (for trophies). */
export const allPassedScores = (): number[] => doc.all().flatMap((s) => Object.values(s.passed));
