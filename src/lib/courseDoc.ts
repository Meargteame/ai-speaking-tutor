"use client";
import { COURSES, DEFAULT_COURSE, type CourseId } from "@/lib/course";
import { activeCourseId, onCourseChange } from "@/lib/courseStore";
import { areaFor } from "@/lib/learnerAreas";

/*
 * One JSON document on this device per course, for the learner stores
 * (stories, sounds, free talk…). Reads and writes go to the learner's current
 * course unless told otherwise. The default course keeps the store's original
 * key, so data saved before there was a choice of course stays where it was.
 */

export type CourseDocSync = { ns: string; get: () => unknown; set: (d: unknown) => void; clear: () => void; subscribe: (cb: () => void) => () => void };

/** `parse` turns whatever was stored (or synced) into a valid document, or a fresh one. */
export function courseDoc<T>(key: string, area: string, fresh: () => T, parse: (v: unknown) => T) {
  const cache = new Map<CourseId, T>();
  /** The screens: told of every change, and of a switch to another course. */
  const ui = new Set<() => void>();
  /** Sync, per course: told only when that course's document changes here. */
  const own = new Map<CourseId, Set<() => void>>();
  const keyOf = (c: CourseId) => (c === DEFAULT_COURSE ? key : `${key}:${c}`);

  function read(c: CourseId = activeCourseId()): T {
    if (typeof window === "undefined") return fresh();
    const hit = cache.get(c);
    if (hit !== undefined) return hit;
    let v: T;
    try { v = parse(JSON.parse(localStorage.getItem(keyOf(c)) ?? "null")); } catch { v = fresh(); }
    cache.set(c, v);
    return v;
  }

  function write(v: T, c: CourseId = activeCourseId()) {
    cache.set(c, v);
    try { localStorage.setItem(keyOf(c), JSON.stringify(v)); } catch { /* private mode: keep in memory */ }
    ui.forEach((f) => f());
    own.get(c)?.forEach((f) => f());
  }

  onCourseChange(() => ui.forEach((f) => f()));
  const subscribe = (cb: () => void) => { ui.add(cb); return () => { ui.delete(cb); }; };

  const syncables: CourseDocSync[] = COURSES.map(({ meta: { id } }) => ({
    ns: areaFor(area, id),
    get: () => read(id) as unknown,
    set: (d: unknown) => write(parse(d), id),
    clear: () => write(fresh(), id),
    subscribe: (cb: () => void) => {
      const s = own.get(id) ?? new Set<() => void>();
      own.set(id, s);
      s.add(cb);
      return () => { s.delete(cb); };
    },
  }));

  /** The document of every course (for trophies, which count across courses). */
  const all = (): T[] => COURSES.map(({ meta: { id } }) => read(id));

  return { read, write, subscribe, syncables, all };
}
