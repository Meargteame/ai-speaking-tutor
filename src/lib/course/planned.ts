/*
 * The languages Talkly will teach next, in the order they are planned. The app
 * shows them as "coming soon" wherever a learner picks a language. When one of
 * them gets its first unit (src/lib/courses/<id>/), it is added to the courses
 * in index.ts and drops out of this list by itself: no screen needs to change.
 */
export type PlannedCourse = {
  /** A stable key, also the flag tile's name (see FlagTile). */
  id: string;
  language: string;
  /** The language's own name, set in the language's own script. */
  ownName: string;
  /** For lang="" on the own name. */
  htmlLang: string;
  /** The course id it will become, if it is one of the open ids' kind (not yet in CourseId). */
  course: string;
};

export const PLANNED_COURSES: PlannedCourse[] = [
  { id: "it", language: "Italian", ownName: "Italiano", htmlLang: "it", course: "it" },
  { id: "de", language: "German", ownName: "Deutsch", htmlLang: "de", course: "de" },
  { id: "pt-br", language: "Portuguese (Brazil)", ownName: "Português do Brasil", htmlLang: "pt-BR", course: "pt-br" },
  { id: "pt-pt", language: "Portuguese (Portugal)", ownName: "Português de Portugal", htmlLang: "pt-PT", course: "pt-pt" },
  { id: "en", language: "English", ownName: "English", htmlLang: "en", course: "en" },
  { id: "ja", language: "Japanese", ownName: "日本語", htmlLang: "ja", course: "ja" },
];

/** The planned languages that are not open yet, given the ids of the open courses. */
export const comingSoon = (openIds: readonly string[]) => PLANNED_COURSES.filter((p) => !openIds.includes(p.course));
