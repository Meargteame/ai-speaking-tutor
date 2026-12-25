"use client";
import { useSyncExternalStore } from "react";
import { courseDoc } from "@/lib/courseDoc";

/* Free-talk sessions, per course, so fixes and progress add up over time. Kept on this device and synced to the account. */
export type Fix = { youSaid: string; tryInstead: string; en: string; why: string };
export type Session = { at: string; title: string; scenario: string | null; turns: number; minutes: number; goalsMet: number; goalsTotal: number; fixes: Fix[] };

const MAX = 30;
const EMPTY: Session[] = [];
const doc = courseDoc<Session[]>("talkly-talk-v1", "talk", () => [], (v) => (Array.isArray(v) ? (v as Session[]) : []));
const read = () => doc.read();
const write = (n: Session[]) => doc.write(n);
export const saveSession = (s: Session) => write([s, ...read()].slice(0, MAX));
export const clearSessions = () => write([]);
export function useSessions(): Session[] { return useSyncExternalStore(doc.subscribe, () => doc.read(), () => EMPTY); }

/** The fixes that keep coming up, most frequent first. */
export function commonFixes(list: Session[]) {
  const m = new Map<string, { fix: Fix; n: number }>();
  for (const s of list) for (const f of s.fixes) { const k = f.tryInstead.toLowerCase(); const c = m.get(k); m.set(k, { fix: f, n: (c?.n ?? 0) + 1 }); }
  return [...m.values()].sort((a, b) => b.n - a.n);
}

/** For syncing with the account, one per course (see learnerSync). */
export const syncables = doc.syncables;
/** Every course's sessions, for trophies. */
export const allSessions = (): Session[] => doc.all().flat();
