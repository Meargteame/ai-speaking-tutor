"use client";
import { useSyncExternalStore } from "react";
import type { Lesson } from "@/app/api/translate/route";
import { courseDoc } from "@/lib/courseDoc";

/* Everything the learner has translated, per course, so it survives a reload. Kept on this device and synced to the account. */
export type Entry = { en: string; es: string; lesson?: Lesson; at: string; star: boolean };
const MAX = 50;
const EMPTY: Entry[] = [];
const doc = courseDoc<Entry[]>("talkly-translations-v1", "translations", () => [], (v) => (Array.isArray(v) ? (v as Entry[]).filter((e) => e && typeof e.en === "string" && typeof e.es === "string") : []));
const read = () => doc.read();
const write = (n: Entry[]) => doc.write(n);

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
export function useEntries(): Entry[] { return useSyncExternalStore(doc.subscribe, () => doc.read(), () => EMPTY); }

/** For syncing with the account, one per course (see learnerSync). */
export const syncables = doc.syncables;
