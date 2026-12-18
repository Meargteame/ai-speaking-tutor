"use client";
import { useSyncExternalStore } from "react";
import type { Lesson } from "@/app/api/translate/route";

/* Everything the learner has translated, so it survives a reload. Kept on this device only. */
export type Entry = { en: string; es: string; lesson?: Lesson; at: string; star: boolean };
const KEY = "talkly-translations-v1";
const MAX = 50;
const EMPTY: Entry[] = [];
let cache: Entry[] | null = null;
const subs = new Set<() => void>();

function read(): Entry[] {
  if (cache) return cache;
  try { const v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); cache = Array.isArray(v) ? (v as Entry[]).filter((e) => e && typeof e.en === "string" && typeof e.es === "string") : []; } catch { cache = []; }
  return cache;
}
function write(n: Entry[]) { cache = n; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private mode */ } subs.forEach((f) => f()); }

export function addEntry(e: { en: string; es: string; lesson?: Lesson }) {
  const have = read();
  const prev = have.find((x) => x.en.toLowerCase() === e.en.toLowerCase());
  const rest = have.filter((x) => x !== prev);
  // Keep starred items even when the list is full.
  const next = [{ ...e, at: new Date().toISOString(), star: prev?.star ?? false }, ...rest];
  const keep = next.filter((x, i) => i < MAX || x.star);
  write(keep);
}
export const toggleStar = (en: string) => write(read().map((x) => (x.en === en ? { ...x, star: !x.star } : x)));
export const removeEntry = (en: string) => write(read().filter((x) => x.en !== en));
export const clearHistory = () => write(read().filter((x) => x.star));
export function useEntries(): Entry[] { return useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => (typeof window === "undefined" ? EMPTY : read()), () => EMPTY); }

/** For syncing with the account (see learnerSync). */
export const syncable = { ns: "translations", get: () => read() as unknown, set: (d: unknown) => write(d as Entry[]), clear: () => write([]), subscribe: (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; } };
