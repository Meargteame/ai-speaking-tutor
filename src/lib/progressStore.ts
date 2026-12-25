"use client";

import { useSyncExternalStore } from "react";
import { COURSES, DEFAULT_COURSE, getCourse, intervalDays, type CourseId, type Phrase, type Unit } from "@/lib/course";
import { activeCourseId, onCourseChange, useCourseId } from "@/lib/courseStore";
import { progressArea } from "@/lib/learnerAreas";
import { MAX_NEW_PER_DAY, norm, type CardSource, type Suggestion } from "@/lib/engine/review";

/*
 * The learner's progress. Kept in this browser's localStorage; when the
 * learner is signed in, ProgressSync mirrors it to their account.
 *
 * Dates are the learner's local calendar days (YYYY-MM-DD). "Today" is read
 * on the client only, so server rendering never depends on the clock.
 */

const KEY = "talkly-progress-v2";

/** Lessons a guest can finish before we ask them to sign up. */
export const GUEST_LESSON_LIMIT = 2;

/** One phrase in the review schedule. */
export type Card = Phrase & {
  /** 0 = missed (back tomorrow), then 1..5 = 3 days, 1 week, 3 weeks, 2 months, 6 months. */
  stage: number;
  due: string;
  misses: number;
  /** Where the card came from (missing on older cards = a lesson). */
  source?: CardSource;
  why?: string;
  /** Set when a phrase from 2 months or more is forgotten: the stage a right answer tomorrow returns it to. */
  resume?: number;
};

export type Saved = {
  unitsDone: number[];
  lessonsDone: Record<number, number>;
  /** Minutes practised on each day, exact to the second (so not whole numbers). A day with an entry counts for the streak. */
  days: Record<string, number>;
  streak: number;
  longest: number;
  lastDay: string | null;
  minutesSpoken: number;
  cards: Record<string, Card>;
  reviewedOn: string | null;
  checkpointsOn: Record<string, number>;
  /** Lessons finished per day, replays included. */
  lessonsOn: Record<string, number>;
  /** Recent speaking results, 0–100, newest last. */
  speaking: number[];
  goal: string;
  dailyGoal: number;
  onboarded: boolean;
  sounds: boolean;
  updatedAt: number;
  /* streak kindness: a freeze covers a missed day, a rest day is skipped, pause holds the streak */
  freezes: number;           // automatic streak freezes in hand (max MAX_FREEZES)
  restDay: number;           // weekday that never breaks the streak (0 = Sunday), -1 for none
  paused: boolean;           // while on, missed days never break the streak
  pausedFrom: string | null; // the day the pause began
  showStreak: boolean;       // hide the streak everywhere if it adds pressure
  /* review engine: phrases it has suggested (never re-added once removed), and how many it added today */
  autoSeen: string[];
  autoAdded: { day: string; n: number };
  /** Trophies earned (see achievements.ts): key -> the day first earned. Only grows; kept through a reset, synced with the rest of this document. */
  earned: Record<string, string>;
};

export const MAX_FREEZES = 2;

export const initialSaved: Saved = {
  unitsDone: [],
  lessonsDone: {},
  days: {},
  streak: 0,
  longest: 0,
  lastDay: null,
  minutesSpoken: 0,
  cards: {},
  reviewedOn: null,
  checkpointsOn: {},
  lessonsOn: {},
  speaking: [],
  goal: "travel",
  dailyGoal: 10,
  onboarded: false,
  sounds: true,
  updatedAt: 0,
  freezes: 1,
  restDay: -1,
  paused: false,
  pausedFrom: null,
  showStreak: true,
  autoSeen: [],
  autoAdded: { day: "", n: 0 },
  earned: {},
};

/** Two earned records together: every trophy in either, with its earlier date. */
export function mergeEarned(a: Record<string, string> | undefined, b: Record<string, string> | undefined): Record<string, string> {
  const out: Record<string, string> = { ...(a ?? {}) };
  for (const [k, d] of Object.entries(b ?? {})) if (!out[k] || d < out[k]) out[k] = d;
  return out;
}

/** Add one to today's count in a per-day history, keeping the earlier days. */
export const bumpDay = (history: Record<string, number> | undefined, today: string): Record<string, number> => ({ ...(history ?? {}), [today]: (history?.[today] ?? 0) + 1 });

/* ---------- dates ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const dayOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => dayOf(new Date());
export function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  return dayOf(new Date(y, m - 1, d + n));
}

const weekdayOf = (day: string) => { const [y, m, d] = day.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };

/**
 * Days since the learner last practised that would break the streak, leaving
 * out their rest day. A freeze covers one each; with none left the streak ends.
 */
export function missedDays(s: Saved, today: string): number {
  if (!s.lastDay) return 0;
  let n = 0;
  for (let d = addDays(s.lastDay, 1); d < today; d = addDays(d, 1)) if (weekdayOf(d) !== s.restDay) n++;
  return n;
}

/** Is the streak still going on `today`? (Read-only: nothing is spent until the learner practises.) */
export function streakAlive(s: Saved, today: string | null): boolean {
  if (!today || !s.lastDay || s.streak === 0) return false;
  return s.lastDay === today || s.paused || missedDays(s, today) <= s.freezes;
}

/* ---------- storage ---------- */

/*
 * Progress belongs partly to a course (lessons, units, review cards) and
 * partly to the learner (streak, minutes, goal, settings). The main document
 * holds the learner's part and the default course's (Spanish) part, as it did
 * before there was a choice of course, and ProgressSync mirrors it to the
 * "progress" table. Another course keeps its part in a document of its own
 * (KEY:fr), synced as the learner area "progress:fr". `read` puts the two
 * together for the current course, and `write` takes them apart again.
 */
const COURSE_FIELDS = ["unitsDone", "lessonsDone", "cards", "reviewedOn", "checkpointsOn", "lessonsOn", "speaking", "autoSeen", "autoAdded"] as const;
type CourseFields = Pick<Saved, (typeof COURSE_FIELDS)[number]>;
const courseFields = (s: Partial<Saved>): CourseFields => Object.fromEntries(COURSE_FIELDS.map((k) => [k, s[k] ?? initialSaved[k]])) as CourseFields;
const courseKey = (c: CourseId) => `${KEY}:${c}`;

/** Screens: told of every change, and of a switch to another course. */
const listeners = new Set<() => void>();
/** ProgressSync: told when the main document changes. */
const mainListeners = new Set<() => void>();
/** Learner sync, per other course: told when that course's part changes. */
const courseListeners = new Map<CourseId, Set<() => void>>();
let main: Saved | null = null;
const parts = new Map<CourseId, CourseFields>();
const merged = new Map<CourseId, Saved>();

function readMain(): Saved {
  if (main) return main;
  try {
    const raw = window.localStorage.getItem(KEY);
    main = raw ? { ...initialSaved, ...(JSON.parse(raw) as Partial<Saved>) } : initialSaved;
  } catch {
    main = initialSaved;
  }
  return main;
}

function readPart(c: CourseId): CourseFields {
  const hit = parts.get(c);
  if (hit) return hit;
  let v: CourseFields;
  try { v = courseFields(JSON.parse(window.localStorage.getItem(courseKey(c)) ?? "{}") as Partial<Saved>); } catch { v = courseFields({}); }
  parts.set(c, v);
  return v;
}

function read(): Saved {
  if (typeof window === "undefined") return initialSaved;
  const c = activeCourseId();
  if (c === DEFAULT_COURSE) return readMain();
  const hit = merged.get(c);
  if (hit) return hit;
  const s = { ...readMain(), ...readPart(c) };
  merged.set(c, s);
  return s;
}

function writeMain(next: Saved) {
  main = next;
  merged.clear();
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: keep in memory */ }
  mainListeners.forEach((l) => l());
}

function writePart(c: CourseId, part: CourseFields) {
  parts.set(c, part);
  merged.delete(c);
  try { window.localStorage.setItem(courseKey(c), JSON.stringify(part)); } catch { /* private mode: keep in memory */ }
  courseListeners.get(c)?.forEach((l) => l());
}

function write(next: Saved, touch = true) {
  const s = touch ? { ...next, updatedAt: Date.now() } : next;
  const c = activeCourseId();
  if (c === DEFAULT_COURSE) {
    writeMain(s);
  } else {
    // This course's part on its own; the rest to the main document, which keeps the default course's part as it was.
    const m = readMain();
    writePart(c, courseFields(s));
    writeMain({ ...s, ...courseFields(m) });
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const offCourse = onCourseChange(cb);
  const onStorage = (e: StorageEvent) => { if (e.key?.startsWith(KEY)) { main = null; parts.clear(); merged.clear(); cb(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); offCourse(); window.removeEventListener("storage", onStorage); };
}

/** For ProgressSync: the main document (learner and default course), and a way to replace it with the account's copy. */
export const getSaved = () => (typeof window === "undefined" ? initialSaved : readMain());
export function replaceSaved(next: Saved) {
  // Trophies are never lost: keep any earned here that the account's copy doesn't have yet, and the earlier date of both.
  const earned = mergeEarned(readMain().earned, next.earned);
  writeMain({ ...initialSaved, ...next, earned });
  listeners.forEach((l) => l());
}
export const onSavedChange = (cb: () => void) => { mainListeners.add(cb); return () => { mainListeners.delete(cb); }; };

/** For learner sync: each other course's part of the progress (see learnerAreas). */
export const courseProgress = COURSES.filter((c) => c.meta.id !== DEFAULT_COURSE).map(({ meta: { id } }) => ({
  ns: progressArea(id),
  get: () => readPart(id) as unknown,
  set: (d: unknown) => { writePart(id, courseFields((d ?? {}) as Partial<Saved>)); listeners.forEach((l) => l()); },
  clear: () => { writePart(id, courseFields({})); listeners.forEach((l) => l()); },
  subscribe: (cb: () => void) => {
    const s = courseListeners.get(id) ?? new Set<() => void>();
    courseListeners.set(id, s);
    s.add(cb);
    return () => { s.delete(cb); };
  },
}));

/* ---------- actions ---------- */

/** Count practice today: adds minutes and moves the streak on. */
function practise(s: Saved, time: number): Saved {
  const minutes = Math.max(time, 1 / 60); // a day with practice always has an entry above 0
  const today = todayStr();
  const days = { ...s.days, [today]: (s.days[today] ?? 0) + minutes };
  let { streak, freezes } = s;
  if (s.lastDay !== today) {
    if (streakAlive(s, today)) {
      if (!s.paused) freezes -= missedDays(s, today); // each missed day spends a freeze
      streak += 1;
      if (streak % 7 === 0) freezes = Math.min(MAX_FREEZES, freezes + 1); // a week in a row earns one
    } else {
      streak = 1;
    }
  }
  return { ...s, days, streak, freezes, longest: Math.max(s.longest, streak), lastDay: today, minutesSpoken: s.minutesSpoken + minutes };
}

/**
 * Move a card along the ladder (intervalDays). Right: the next gap. Wrong:
 * back tomorrow. A phrase forgotten after 2 months or more isn't sent back
 * to the start: get it right tomorrow and it returns two stages down (a
 * 6-month phrase to 3 weeks, a 2-month one to 1 week). Miss it again and it
 * starts over.
 */
export function rateCard(c: Card, ok: boolean, today: string): Card {
  const { resume, ...card } = c;
  if (ok) {
    const stage = card.stage === 0 && resume ? resume : Math.min(intervalDays.length - 1, card.stage + 1);
    return { ...card, stage, due: addDays(today, intervalDays[stage]) };
  }
  const back = card.stage - 2;
  return { ...card, stage: 0, due: addDays(today, intervalDays[0]), misses: card.misses + 1, ...(back > 1 ? { resume: back } : {}) };
}

/** Put phrases into the review schedule after a lesson: missed ones tomorrow, the rest in 3 days. */
function schedule(cards: Record<string, Card>, phrases: Phrase[], missed: Set<string>): Record<string, Card> {
  const today = todayStr();
  const out = { ...cards };
  for (const ph of phrases) {
    const had = out[ph.es];
    if (!had) {
      out[ph.es] = missed.has(ph.es)
        ? { ...ph, stage: 0, due: addDays(today, intervalDays[0]), misses: 1 }
        : { ...ph, stage: 1, due: addDays(today, intervalDays[1]), misses: 0 };
    } else if (missed.has(ph.es)) {
      out[ph.es] = rateCard(had, false, today);
    } else if (had.stage === 0) {
      out[ph.es] = rateCard(had, true, today);
    }
  }
  return out;
}

/** Finish lesson `idx` (0-based) of a unit. Replays still schedule phrases but don't move the path. */
export function completeLesson(unitId: number, idx: number, phrases: Phrase[], missed: string[], minutes: number) {
  const s = read();
  const isNext = (s.lessonsDone[unitId] ?? 0) === idx;
  const today = todayStr();
  write(practise({
    ...s,
    lessonsOn: bumpDay(s.lessonsOn, today),
    lessonsDone: isNext ? { ...s.lessonsDone, [unitId]: idx + 1 } : s.lessonsDone,
    cards: schedule(s.cards, phrases, new Set(missed)),
  }, minutes));
}

/** Save a speaking result (0–100). */
export function recordSpeaking(score: number) {
  const s = read();
  write({ ...s, speaking: [...s.speaking, Math.round(score)].slice(-30) });
}

/** Pass a unit's checkpoint: the unit is done and the next one opens. */
export function passCheckpoint(unitId: number, minutes: number) {
  const s = read();
  if (s.unitsDone.includes(unitId)) { write(practise(s, minutes)); return; }
  const today = todayStr();
  write(practise({
    ...s,
    unitsDone: [...s.unitsDone, unitId],
    checkpointsOn: bumpDay(s.checkpointsOn, today),
  }, minutes));
}

/** Rate one review card (see rateCard). Returns the card as rescheduled. */
export function reviewCard(es: string, ok: boolean): Card | null {
  const s = read();
  const c = s.cards[es];
  if (!c) return null;
  const next = rateCard(c, ok, todayStr());
  write({ ...s, cards: { ...s.cards, [es]: next } });
  return next;
}

/** Add a phrase of the learner's own (from the translator) to review, due tomorrow. */
export function addToReview(ph: Phrase) {
  const s = read();
  if (s.cards[ph.es]) return;
  write({ ...s, cards: { ...s.cards, [ph.es]: { ...ph, stage: 0, due: addDays(todayStr(), intervalDays[0]), misses: 0, source: "manual" } } });
}

/** How many more cards the review engine may add today. */
export function autoRoom(s: Saved, today: string) {
  return MAX_NEW_PER_DAY - (s.autoAdded?.day === today ? s.autoAdded.n : 0);
}

/** Add the review engine's suggestions, due tomorrow like any new card. */
export function addSuggested(list: Suggestion[]) {
  if (!list.length) return;
  const s = read();
  const today = todayStr();
  const cards = { ...s.cards };
  for (const x of list) if (!cards[x.es]) cards[x.es] = { es: x.es, en: x.en, stage: 0, due: addDays(today, intervalDays[0]), misses: 0, source: x.source, why: x.why };
  const n = (s.autoAdded?.day === today ? s.autoAdded.n : 0) + list.length;
  write({ ...s, cards, autoSeen: [...(s.autoSeen ?? []), ...list.map((x) => norm(x.es))].slice(-500), autoAdded: { day: today, n } });
}

/** Remember newly earned trophies (key -> day). Earlier dates win; nothing is ever removed. */
export function recordEarned(entries: Record<string, string>) {
  const s = read();
  const earned = mergeEarned(s.earned, entries);
  if (Object.keys(earned).length === Object.keys(s.earned ?? {}).length) return;
  write({ ...s, earned });
}

/** The progress of every course, each with the learner's own part (for trophies, which count across courses). */
export function allCourseSaved(): { id: CourseId; saved: Saved }[] {
  if (typeof window === "undefined") return [];
  return COURSES.map((c) => ({ id: c.meta.id, saved: c.meta.id === activeCourseId() ? read() : { ...readMain(), ...(c.meta.id === DEFAULT_COURSE ? {} : readPart(c.meta.id)) } }));
}

/** Take a card out of review for good. */
export function removeCard(es: string) {
  const s = read();
  if (!s.cards[es]) return;
  const cards = { ...s.cards };
  delete cards[es];
  write({ ...s, cards });
}

/** Count practice that isn't a lesson, review or checkpoint (see practiceClock). */
export function logPractice(minutes: number) {
  write(practise(read(), minutes));
}

/** Finish a review session. */
export function finishReview(minutes: number) {
  const s = read();
  write(practise({ ...s, reviewedOn: todayStr() }, minutes));
}

export function getSounds() {
  return read().sounds;
}

export function setPrefs(p: Partial<Pick<Saved, "goal" | "dailyGoal" | "onboarded" | "sounds" | "restDay" | "showStreak">>) {
  write({ ...read(), ...p });
}

/** Pause or resume the streak. Resuming forgives the days it was paused. */
export function setPaused(on: boolean) {
  const s = read();
  const today = todayStr();
  if (on === s.paused) return;
  if (on) {
    // a streak that is already over stays over: pausing doesn't bring it back
    write({ ...s, paused: true, pausedFrom: today, streak: streakAlive(s, today) ? s.streak : 0 });
  } else {
    const yesterday = addDays(today, -1);
    write({ ...s, paused: false, pausedFrom: null, lastDay: s.streak > 0 && s.lastDay && s.lastDay < yesterday ? yesterday : s.lastDay });
  }
}

export function resetProgress() {
  const s = read();
  write({ ...initialSaved, onboarded: s.onboarded, restDay: s.restDay, showStreak: s.showStreak, earned: s.earned });
}

/** Clear everything on this device (used on sign-out). */
export function clearDevice() {
  writeMain(initialSaved);
  for (const c of COURSES) if (c.meta.id !== DEFAULT_COURSE) writePart(c.meta.id, courseFields({}));
  listeners.forEach((l) => l());
}

/* ---------- reading ---------- */

/** The current course's units, as written (before the learner's progress is applied). */
export const courseUnits = () => getCourse(activeCourseId()).units;

/** The progress of the current course, with the learner's streak and settings (outside React). */
export const getCurrentSaved = () => read();

/** Minutes as shown: only full ones count. (The small extra absorbs rounding in sums of seconds.) */
export const wholeMinutes = (m: number) => Math.floor(m + 1e-6);

export type DayDot = { letter: string; ok: boolean; today: boolean };

export function useSaved() {
  return useSyncExternalStore(subscribe, read, () => initialSaved);
}

/** Today's date on the client; null while server rendering. Re-checks each minute so midnight rolls over. */
const subscribeClock = (cb: () => void) => { const t = setInterval(cb, 60_000); return () => clearInterval(t); };
export function useToday(): string | null {
  return useSyncExternalStore(subscribeClock, todayStr, () => null);
}

/** Lessons finished in total in a course (the current one unless `units` says), across units (for the guest limit). */
export function lessonsFinished(s: Saved, units: Unit[] = courseUnits()) {
  return units.reduce((n, u) => n + (s.unitsDone.includes(u.id) ? u.lessons.length : Math.min(u.lessons.length, s.lessonsDone[u.id] ?? 0)), 0);
}

/** Lessons finished in every course together. The guest limit counts these, so switching course doesn't hand out new free lessons. */
export function guestLessonsUsed(): number {
  if (typeof window === "undefined") return 0;
  return COURSES.reduce((n, c) => n + lessonsFinished({ ...initialSaved, ...(c.meta.id === DEFAULT_COURSE ? readMain() : readPart(c.meta.id)) }, c.units), 0);
}

/** Cards due on `today`, weakest first. */
export function dueCards(s: Saved, today: string | null): Card[] {
  if (!today) return [];
  return Object.values(s.cards)
    .filter((c) => c.due <= today)
    .sort((a, b) => a.stage - b.stage || b.misses - a.misses || a.due.localeCompare(b.due));
}

/** Everything the screens show, computed from the saved state and the course. */
export function useCourse() {
  const s = useSaved();
  const today = useToday();
  const guestLessons = useSyncExternalStore(subscribe, guestLessonsUsed, () => 0);
  // Through the hook, not courseUnits(): while the page hydrates it must match the server (the default course).
  const baseUnits = getCourse(useCourseId()).units;
  const firstOpen = baseUnits.find((u) => !s.unitsDone.includes(u.id))?.id;
  const units: Unit[] = baseUnits.map((u) => {
    const done = s.unitsDone.includes(u.id);
    const current = u.id === firstOpen;
    return { ...u, status: done ? "done" : current ? "current" : "locked", lessonsDone: done ? u.lessons.length : current ? (s.lessonsDone[u.id] ?? 0) : 0 };
  });
  const current = units.find((u) => u.status === "current");
  const next = current ? units.find((u) => u.id === current.id + 1) : undefined;

  const streak = streakAlive(s, today) ? s.streak : 0;
  const covered = today && streak > 0 && !s.paused ? missedDays(s, today) : 0; // days a freeze will cover
  const due = dueCards(s, today);
  const cards = Object.values(s.cards);

  const todayInfo = {
    minutes: today ? wholeMinutes(s.days[today] ?? 0) : 0,
    goal: s.dailyGoal,
    dueReview: due.length,
    streak,
    freezes: s.freezes,
    freezeCovers: covered,
    restDay: s.restDay,
    paused: s.paused,
    showStreak: s.showStreak,
    practisedToday: !!today && s.lastDay === today,
    reviewed: today && s.reviewedOn === today ? 1 : 0,
    checkpointsToday: today ? (s.checkpointsOn[today] ?? 0) : 0,
    lessonsToday: today ? (s.lessonsOn[today] ?? 0) : 0,
  };

  const week = today ? Array.from({ length: 7 }, (_, k) => addDays(today, k - 6)) : [];
  const dow = (day: string) => { const [y, m, d] = day.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };
  const letter = (day: string) => "SMTWTFS"[dow(day)];
  const progress = {
    streak,
    longest: s.longest,
    minutesSpoken: wholeMinutes(s.minutesSpoken),
    phrasesLearned: cards.length,
    phrasesMastered: cards.filter((c) => c.stage >= 2).length,
    checkpointsPassed: s.unitsDone.length,
    checkpointsTotal: baseUnits.length,
    minutesByDay: week.map((day) => ({ d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dow(day)], m: s.days[day] ?? 0 })),
    speaking: s.speaking,
  };

  const days: DayDot[] = week.map((day) => ({ letter: letter(day), ok: (s.days[day] ?? 0) > 0, today: day === today }));

  return { units, current, next, today: todayInfo, progress, days, goal: s.goal, onboarded: s.onboarded, lessonsFinished: lessonsFinished(s, baseUnits), guestLessons };
}
