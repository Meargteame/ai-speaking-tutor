import { spanish } from "@/lib/courses/es";
import { makeLessons } from "./practice";
import type { Course, CourseData, CourseId, Drill } from "./types";

/*
 * Every course the app teaches, and the one way to read them: getCourse(id).
 * A learner picks a course (src/lib/courseStore.ts); their progress is kept
 * apart per course. Spanish is the default, and the course of every learner
 * who signed up before there was a choice.
 */

export const DEFAULT_COURSE: CourseId = "es";

function makeCourse(data: CourseData): Course {
  const first = Number(Object.keys(data.checkpoints)[0] ?? 1);
  return {
    ...data,
    ...makeLessons(data),
    checkpointFor: (unitId) => data.checkpoints[unitId] ?? data.checkpoints[first],
    guideFor: (unitId) => data.guides[unitId] ?? null,
  };
}

const courses: Partial<Record<CourseId, Course>> = { es: makeCourse(spanish) };

/** The courses a learner can pick, in the order they are offered. */
export const COURSES: Course[] = Object.values(courses);

export const isCourseId = (v: unknown): v is CourseId => typeof v === "string" && v in courses;

/** A course by id. Anything unknown (an old link, a course since withdrawn) gets the default. */
export function getCourse(id?: string | null): Course {
  return (isCourseId(id) && courses[id]) || courses[DEFAULT_COURSE]!;
}

/** Every word or pair a sound drill practises. */
export const wordsOf = (d: Drill) => d.items.flat();

/** Days until a phrase comes back, by stage. A mistake drops it to stage 0 (tomorrow); see `rateCard` in progressStore.ts. */
export const intervalDays = [1, 3, 7, 21, 60, 180];
export const intervalLabels = ["1 day", "3 days", "1 week", "3 weeks", "2 months", "6 months"];

export { secondTry, shaky, speakerOf } from "./practice";
export type * from "./types";
