"use client";
import { useSyncExternalStore } from "react";

/* Free-talk sessions, so fixes and progress add up over time. Kept on this device only. */
export type Fix = { youSaid: string; tryInstead: string; en: string; why: string };
export type Session = { at: string; title: string; scenario: string | null; turns: number; minutes: number; goalsMet: number; goalsTotal: number; fixes: Fix[] };

const KEY = "talkly-talk-v1";
const MAX = 30;
const EMPTY: Session[] = [];
let cache: Session[] | null = null;
const subs = new Set<() => void>();
function read(): Session[] {
  if (cache) return cache;
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); cache = Array.isArray(v) ? (v as Session[]) : []; } catch { cache = []; }
  return cache;
}
function write(n: Session[]) { cache = n; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ } subs.forEach((f) => f()); }
export const saveSession = (s: Session) => write([s, ...read()].slice(0, MAX));
export const clearSessions = () => write([]);
export function useSessions(): Session[] { return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => (typeof window === "undefined" ? EMPTY : read()), () => EMPTY); }

/** The fixes that keep coming up, most frequent first. */
export function commonFixes(list: Session[]) {
  const m = new Map<string, { fix: Fix; n: number }>();
  for (const s of list) for (const f of s.fixes) { const k = f.tryInstead.toLowerCase(); const c = m.get(k); m.set(k, { fix: f, n: (c?.n ?? 0) + 1 }); }
  return [...m.values()].sort((a, b) => b.n - a.n);
}

/** For syncing with the account (see learnerSync). */
export const syncable = { ns: "talk", get: () => read() as unknown, set: (d: unknown) => write(d as Session[]), clear: () => write([]), subscribe: (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; } };
