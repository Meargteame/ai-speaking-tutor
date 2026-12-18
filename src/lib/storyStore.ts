"use client";
import { useSyncExternalStore } from "react";

/* Reading progress for each story. Kept on this device only. */
export type StoryStat = { tries: number; best: number; readAloud: number; last: string };
type Store = Record<string, StoryStat>;

const KEY = "talkly-stories-v1";
const EMPTY: Store = {};
let cache: Store | null = null;
const subs = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "{}"); cache = v && typeof v === "object" && !Array.isArray(v) ? (v as Store) : {}; } catch { cache = {}; }
  return cache;
}
function write(n: Store) { cache = n; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ } subs.forEach((f) => f()); }
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const base = (s?: StoryStat): StoryStat => s ?? { tries: 0, best: -1, readAloud: 0, last: "" };

/** Comprehension result, 0-100. */
export function recordQuiz(id: string, pct: number) { const s = read(), c = base(s[id]); write({ ...s, [id]: { ...c, tries: c.tries + 1, best: Math.max(c.best, pct), last: today() } }); }
/** Average spoken score over the lines read aloud, 0-100. */
export function recordReadAloud(id: string, pct: number) { const s = read(), c = base(s[id]); write({ ...s, [id]: { ...c, readAloud: Math.max(c.readAloud, pct), last: today() } }); }
export const resetStories = () => write({});
export function useStories(): Store { return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => (typeof window === "undefined" ? EMPTY : read()), () => EMPTY); }
/** Understood = most of the questions right. */
export const understood = (s?: StoryStat) => !!s && s.best >= 67;

/** For syncing with the account (see learnerSync). */
export const syncable = { ns: "stories", get: () => read() as unknown, set: (d: unknown) => write(d as Store), clear: () => write({}), subscribe: (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; } };
