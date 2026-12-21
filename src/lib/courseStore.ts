"use client";
import { useSyncExternalStore } from "react";
import { useEffect } from "react";
import { COURSE_STORAGE_KEY, DEFAULT_COURSE, getCourse, isOpenCourse, type Course, type CourseId } from "@/lib/course";

/*
 * Which course the learner is studying. Kept on this device and synced to the
 * account (area "course"), so a new device opens the same course. Every
 * course-specific store (progress, stories, sounds…) reads it to know whose
 * data to show.
 *
 * Server rendering always uses the default course; the browser switches to
 * the learner's course as soon as it starts. So that a learner of another
 * course doesn't see the default one flash by, the pre-paint script in
 * layout.tsx marks <html data-course="…"> and the page stays hidden until
 * <CourseReady /> says the switch is done (globals.css).
 */

const KEY = COURSE_STORAGE_KEY;
let current: CourseId | null = null;
const listeners = new Set<() => void>();
/** Sync only: told when the learner picks a course here, not when the account's choice arrives. */
const own = new Set<() => void>();

export function activeCourseId(): CourseId {
  if (typeof window === "undefined") return DEFAULT_COURSE;
  if (current) return current;
  try {
    const v = localStorage.getItem(KEY);
    current = isOpenCourse(v) ? v : DEFAULT_COURSE;
  } catch {
    current = DEFAULT_COURSE;
  }
  return current;
}

function apply(id: CourseId) {
  if (id === activeCourseId()) return false;
  current = id;
  try { localStorage.setItem(KEY, id); } catch { /* private mode: this visit only */ }
  if (id === DEFAULT_COURSE) document.documentElement.removeAttribute("data-course");
  else document.documentElement.setAttribute("data-course", id);
  listeners.forEach((f) => f());
  return true;
}

/** Switch to another course. Each course keeps its own progress, so nothing is lost. */
export function setCourse(id: CourseId) {
  if (apply(id)) own.forEach((f) => f());
}

/** Told when the course changes, here or in another tab. */
export function onCourseChange(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => { if (e.key === KEY && isOpenCourse(e.newValue)) apply(e.newValue); });
}

export const useCourseId = (): CourseId => useSyncExternalStore(onCourseChange, activeCourseId, () => DEFAULT_COURSE);

/** The course the learner is studying, with its units, lessons and everything else. */
export const useActiveCourse = (): Course => getCourse(useCourseId());

/** Shows the page once it is drawn in the learner's course (see the note at the top). */
export function CourseReady() {
  const id = useCourseId();
  useEffect(() => {
    if (id === activeCourseId()) document.documentElement.setAttribute("data-course-ready", "");
  }, [id]);
  return null;
}

/** For syncing with the account (see learnerSync). */
export const syncable = {
  ns: "course",
  get: () => ({ id: activeCourseId() }) as unknown,
  set: (d: unknown) => { const id = (d as { id?: unknown } | null)?.id; if (isOpenCourse(id)) apply(id); },
  clear: () => { apply(DEFAULT_COURSE); },
  subscribe: (cb: () => void) => { own.add(cb); return () => { own.delete(cb); }; },
};
