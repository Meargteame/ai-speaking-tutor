import { spanish } from "@/lib/courses/es";
import { french } from "@/lib/courses/fr";
import { italian } from "@/lib/courses/it";
import { german } from "@/lib/courses/de";
import { japanese } from "@/lib/courses/ja";
import { portugueseBr } from "@/lib/courses/pt-br";
import { english } from "@/lib/courses/en";
import { portuguesePt } from "@/lib/courses/pt-pt";
import { makeLessons } from "./practice";
import { addDrafts, type DraftUnit } from "./withDrafts";
import type { Course, CourseData, CourseId, Drill } from "./types";

/*
 * Every course the app teaches, and the one way to read them: getCourse(id).
 * A learner picks a course (src/lib/courseStore.ts); their progress is kept
 * apart per course. Spanish is the default, and the course of every learner
 * who signed up before there was a choice.
 */

export const DEFAULT_COURSE: CourseId = "es";

/** Where this device remembers the learner's course (read by courseStore and the pre-paint script in layout.tsx). */
export const COURSE_STORAGE_KEY = "talkly-course";

function makeCourse(data: CourseData): Course {
  const first = Number(Object.keys(data.checkpoints)[0] ?? 1);
  return {
    ...data,
    ...makeLessons(data),
    checkpointFor: (unitId) => data.checkpoints[unitId] ?? data.checkpoints[first],
    guideFor: (unitId) => data.guides[unitId] ?? null,
  };
}

const data: Record<CourseId, CourseData> = { es: spanish, fr: french, it: italian, de: german, "pt-br": portugueseBr, "pt-pt": portuguesePt, en: english, ja: japanese };
const courses: Record<CourseId, Course> = { es: makeCourse(spanish), fr: makeCourse(french), it: makeCourse(italian), de: makeCourse(german), "pt-br": makeCourse(portugueseBr), "pt-pt": makeCourse(portuguesePt), en: makeCourse(english), ja: makeCourse(japanese) };

/**
 * The courses a learner can pick, in the order they are offered: those with
 * at least one unit. A course still being written (no units yet) stays out of
 * the app, its progress areas and its content checks until its first unit lands.
 */
export const COURSES: Course[] = Object.values(courses).filter((c) => c.units.length > 0);

/** Any course the app knows, open or still being written (the content drafter works on both). */
export const isCourseId = (v: unknown): v is CourseId => typeof v === "string" && Object.hasOwn(courses, v);

/** A course a learner can pick now. */
export const isOpenCourse = (v: unknown): v is CourseId => COURSES.some((c) => c.meta.id === v);

/**
 * A course by id. Anything unknown (an old link, a course since withdrawn)
 * gets the default; so does a course that isn't open yet, so a stale choice
 * never shows a learner an empty course.
 */
export function getCourse(id?: string | null): Course {
  return isOpenCourse(id) ? courses[id] : courses[DEFAULT_COURSE];
}

/** A course by id even if it isn't open yet: for the content tools only. */
export function getDraftCourse(id: CourseId): Course {
  return courses[id];
}

/** A course with draft units added after its live ones, in memory: for the content tools only (see withDrafts.ts). */
export function getCourseWithDrafts(id: CourseId, drafts: DraftUnit[]): Course {
  return drafts.length ? makeCourse(addDrafts(data[id], drafts)) : courses[id];
}
export type { DraftUnit };
export { PLANNED_COURSES, comingSoon } from "./planned";
export type { PlannedCourse } from "./planned";

/** Every word or pair a sound drill practises. */
export const wordsOf = (d: Drill) => d.items.flat();

/** Days until a phrase comes back, by stage. A mistake drops it to stage 0 (tomorrow); see `rateCard` in progressStore.ts. */
export const intervalDays = [1, 3, 7, 21, 60, 180];
export const intervalLabels = ["1 day", "3 days", "1 week", "3 weeks", "2 months", "6 months"];

export { secondTry, shaky, speakersOf } from "./practice";
export type * from "./types";
