"use client";
import { useSyncExternalStore } from "react";
import { courseDoc } from "@/lib/courseDoc";

/* Reading progress for each story, per course. Kept on this device and synced to the account. */
export type StoryStat = { tries: number; best: number; readAloud: number; last: string };
type Store = Record<string, StoryStat>;

const EMPTY: Store = {};
const doc = courseDoc<Store>("talkly-stories-v1", "stories", () => ({}), (v) => (v && typeof v === "object" && !Array.isArray(v) ? (v as Store) : {}));
const read = () => doc.read();
const write = (n: Store) => doc.write(n);
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const base = (s?: StoryStat): StoryStat => s ?? { tries: 0, best: -1, readAloud: 0, last: "" };

/** Comprehension result, 0-100. */
export function recordQuiz(id: string, pct: number) { const s = read(), c = base(s[id]); write({ ...s, [id]: { ...c, tries: c.tries + 1, best: Math.max(c.best, pct), last: today() } }); }
/** Average spoken score over the lines read aloud, 0-100. */
export function recordReadAloud(id: string, pct: number) { const s = read(), c = base(s[id]); write({ ...s, [id]: { ...c, readAloud: Math.max(c.readAloud, pct), last: today() } }); }
export const resetStories = () => write({});
export function useStories(): Store { return useSyncExternalStore(doc.subscribe, () => doc.read(), () => EMPTY); }
/** Whether a story was answered or read aloud today (the daily goal). */
export const readToday = (all: Store) => Object.values(all).some((s) => s.last === today());
/** Understood = most of the questions right. */
export const understood = (s?: StoryStat) => !!s && s.best >= 67;

/** For syncing with the account, one per course (see learnerSync). */
export const syncables = doc.syncables;
/** Every course's story results, for trophies. */
export const allStories = (): StoryStat[] => doc.all().flatMap((s) => Object.values(s));
