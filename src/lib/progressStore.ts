"use client";

import { useSyncExternalStore } from "react";
import { progress as baseProgress, today as baseToday, units as baseUnits, type Unit } from "@/lib/mock/course";
import { learner } from "@/lib/mock/data";

/*
 * Prototype progress, kept in this browser's localStorage (no backend).
 * Doing a lesson lights up the path, passing a checkpoint opens the next
 * unit, and the streak, minutes and review counts all follow. "Reset" in
 * Settings starts the story again.
 */

const KEY = "talkly-progress-v1";
const TODAY = "2026-12-10"; // the prototype's "today" for the week dots (the mock week ends the day before)
export const MAX_FREEZES = 2;

/* ---------- dates (local calendar days as YYYY-MM-DD) ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const addDays = (iso: string, n: number) => { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const weekday = (iso: string) => new Date(iso + "T00:00:00Z").getUTCDay();

export type Saved = {
  unitsDone: number[];
  lessonsDone: Record<number, number>;
  minutesToday: number;
  minutesSpoken: number;
  phrasesMastered: number;
  streak: number;
  longest: number;
  practisedToday: boolean;
  reviewedToday: number;
  checkpointsToday: number;
  goal: string;
  dailyGoal: number;
  onboarded: boolean;
  sounds: boolean;
  /* streak kindness: a freeze covers a missed day, a rest day is skipped, pause holds everything */
  today: string;          // the day the daily counters were last reset
  lastPractised: string;  // the last day that counted towards the streak
  freezes: number;        // automatic streak freezes in hand (max 2)
  freezesUsed: number;    // how many were spent when the learner came back
  restDay: number;        // weekday that never breaks the streak (0 = Sunday), -1 for none
  paused: boolean;        // while on, missed days never break the streak
  showStreak: boolean;    // hide the streak everywhere if it adds pressure
};

const initial: Saved = {
  unitsDone: [1, 2],
  lessonsDone: { 3: 0 },
  minutesToday: 0,
  minutesSpoken: baseProgress.minutesSpoken,
  phrasesMastered: baseProgress.phrasesMastered,
  streak: baseProgress.streak,
  longest: baseProgress.longest,
  practisedToday: false,
  reviewedToday: 0,
  checkpointsToday: 0,
  goal: "travel",
  dailyGoal: baseToday.goal,
  onboarded: false,
  sounds: true,
  today: "",
  lastPractised: "",
  freezes: 1,
  freezesUsed: 0,
  restDay: -1,
  paused: false,
  showStreak: true,
};

/**
 * Brings the saved state up to the real date. Runs once per day: resets the
 * daily counters, then walks every missed day since the learner last practised.
 * A rest day is skipped, a freeze is spent automatically, and only when
 * neither is left does the streak go back to zero. While paused nothing breaks.
 */
function reconcile(s: Saved): Saved {
  const t = isoToday();
  if (s.today === t) return s;
  const yesterday = addDays(t, -1);
  let n: Saved = { ...s, today: t, practisedToday: false, minutesToday: 0, reviewedToday: 0, checkpointsToday: 0 };
  if (!n.lastPractised) n.lastPractised = yesterday; // first visit: the starting streak carries on
  if (n.paused) {
    if (n.lastPractised < yesterday) n.lastPractised = yesterday;
    return n;
  }
  for (let d = addDays(n.lastPractised, 1); d <= yesterday; d = addDays(d, 1)) {
    if (weekday(d) === n.restDay) continue;
    if (n.freezes > 0) { n = { ...n, freezes: n.freezes - 1, freezesUsed: n.freezesUsed + 1 }; continue; }
    n = { ...n, streak: 0 };
    break;
  }
  return n;
}

const listeners = new Set<() => void>();
let cache: Saved | null = null;

function read(): Saved {
  if (typeof window === "undefined") return initial;
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    const loaded: Saved = raw ? { ...initial, ...(JSON.parse(raw) as Partial<Saved>) } : initial;
    cache = reconcile(loaded);
    if (cache !== loaded) window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    cache = reconcile(initial);
  }
  return cache;
}

function write(next: Saved) {
  cache = next;
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: keep in memory */ }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; cb(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
}

/* ---------- actions ---------- */

function practise(s: Saved): Saved {
  if (s.practisedToday) return s;
  const streak = s.streak + 1;
  const freezes = streak % 7 === 0 ? Math.min(MAX_FREEZES, s.freezes + 1) : s.freezes; // a week in a row earns a freeze
  return { ...s, practisedToday: true, lastPractised: isoToday(), streak, freezes, longest: Math.max(s.longest, streak) };
}

/** Finish lesson `idx` (0-based) of a unit. Only the next lesson counts; replays give no reward. */
export function completeLesson(unitId: number, idx: number) {
  const s = reconcile(read());
  if ((s.lessonsDone[unitId] ?? 0) !== idx) return;
  write(practise({
    ...s,
    lessonsDone: { ...s.lessonsDone, [unitId]: idx + 1 },
    minutesToday: s.minutesToday + 7,
    minutesSpoken: s.minutesSpoken + 7,
    phrasesMastered: s.phrasesMastered + 6,
  }));
}

/** Pass a unit's checkpoint: the unit is done and the next one opens. */
export function passCheckpoint(unitId: number) {
  const s = reconcile(read());
  if (s.unitsDone.includes(unitId)) return;
  write(practise({
    ...s,
    unitsDone: [...s.unitsDone, unitId],
    minutesToday: s.minutesToday + 4,
    minutesSpoken: s.minutesSpoken + 4,
    phrasesMastered: s.phrasesMastered + 4,
    checkpointsToday: s.checkpointsToday + 1,
  }));
}

/** Finish the daily review (n phrases). Counts once a day. */
export function finishReview(n: number) {
  const s = reconcile(read());
  if (s.reviewedToday > 0) return;
  write(practise({ ...s, reviewedToday: Math.max(1, n), minutesToday: s.minutesToday + 2, minutesSpoken: s.minutesSpoken + 2 }));
}

export function getSounds() {
  return read().sounds;
}

export function setPrefs(p: Partial<Pick<Saved, "goal" | "dailyGoal" | "onboarded" | "sounds" | "restDay" | "paused" | "showStreak">>) {
  write({ ...reconcile(read()), ...p });
}

/** Clears the note that a freeze was just spent, once the learner has seen it. */
export function dismissFreezeNote() {
  const s = read();
  if (s.freezesUsed > 0) write({ ...s, freezesUsed: 0 });
}

export function resetProgress() {
  write(reconcile(initial));
}

/* ---------- reading ---------- */

export type DayDot = { letter: string; ok: boolean; today: boolean };

export function useSaved() {
  return useSyncExternalStore(subscribe, read, () => initial);
}

/** Everything the screens show, computed from the saved state and the mock course. */
export function useCourse() {
  const s = useSaved();
  const firstOpen = baseUnits.find((u) => !s.unitsDone.includes(u.id))?.id;
  const units: Unit[] = baseUnits.map((u) => {
    const done = s.unitsDone.includes(u.id);
    const current = u.id === firstOpen;
    return { ...u, status: done ? "done" : current ? "current" : "locked", lessonsDone: done ? u.lessons.length : current ? (s.lessonsDone[u.id] ?? 0) : 0 };
  });
  const current = units.find((u) => u.status === "current");
  const next = current ? units.find((u) => u.id === current.id + 1) : undefined;

  const today = {
    minutes: s.minutesToday,
    goal: s.dailyGoal,
    dueReview: s.reviewedToday > 0 ? 0 : baseToday.dueReview,
    streak: s.streak,
    freezes: s.freezes,
    freezesUsed: s.freezesUsed,
    restDay: s.restDay,
    paused: s.paused,
    showStreak: s.showStreak,
    practisedToday: s.practisedToday,
    reviewed: s.reviewedToday,
    checkpointsToday: s.checkpointsToday,
  };

  const progress = {
    ...baseProgress,
    streak: s.streak,
    longest: s.longest,
    minutesSpoken: s.minutesSpoken,
    phrasesMastered: s.phrasesMastered,
    checkpointsPassed: s.unitsDone.length,
    minutesByDay: [...baseProgress.minutesByDay.slice(1), { d: "Thu", m: s.minutesToday }],
  };

  const days: DayDot[] = [
    ...learner.lastSevenDays.slice(1).map((d) => ({ letter: "SMTWTFS"[new Date(d.date + "T00:00:00Z").getUTCDay()], ok: d.practised, today: false })),
    { letter: "SMTWTFS"[new Date(TODAY + "T00:00:00Z").getUTCDay()], ok: s.practisedToday, today: true },
  ];

  return { units, current, next, today, progress, days, goal: s.goal, onboarded: s.onboarded };
}
