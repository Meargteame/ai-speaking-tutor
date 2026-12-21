import { COURSES, DEFAULT_COURSE, type CourseId } from "@/lib/course";

/*
 * The areas of learner data synced to the account ("learnerData" rows, one
 * per area). Shared by the browser (learnerSync) and the server (api/learner),
 * so both agree on the names.
 *
 * Course areas are kept apart per course. The default course (Spanish) keeps
 * the plain names it had before there was a choice, so nobody's data moves;
 * other courses add their id: "stories:fr". Their progress has an area too
 * ("progress:fr"); Spanish progress stays in the "progress" table.
 */

export const COURSE_AREAS = ["sounds", "stories", "translations", "talk", "checkpoints"] as const;
/** About the learner, whatever they study: what the tutor remembers, and which course they chose. */
export const SHARED_AREAS = ["memory", "course"] as const;

export const areaFor = (base: string, course: CourseId) => (course === DEFAULT_COURSE ? base : `${base}:${course}`);
export const progressArea = (course: CourseId) => `progress:${course}`;

/** Every area the server accepts. */
export const ALL_AREAS = new Set<string>([
  ...SHARED_AREAS,
  ...COURSES.flatMap((c) => [...COURSE_AREAS.map((a) => areaFor(a, c.meta.id)), ...(c.meta.id === DEFAULT_COURSE ? [] : [progressArea(c.meta.id)])]),
]);
