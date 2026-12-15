"use client";

import { useSyncExternalStore } from "react";
import { intervalDays, units as baseUnits, type Phrase, type Unit } from "@/lib/mock/course";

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
  /** Set when a phrase from 2 months or more is forgotten: the stage a right answer tomorrow returns it to. */
  resume?: number;
};

export type Saved = {
  unitsDone: number[];
  lessonsDone: Record<number, number>;
  /** Minutes practised on each day. A day with an entry counts for the streak. */
  days: Record<string, number>;
  streak: number;
  longest: number;
  lastDay: string | null;
  minutesSpoken: number;
  cards: Record<string, Card>;
  reviewedOn: string | null;
  checkpointsOn: Record<string, number>;
  /** Recent speaking results, 0–100, newest last. */
  speaking: number[];
  goal: string;
  dailyGoal: number;
  onboarded: boolean;
  sounds: boolean;
  updatedAt: number;
};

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
  speaking: [],
  goal: "travel",
  dailyGoal: 10,
  onboarded: false,
  sounds: true,
  updatedAt: 0,
};

/* ---------- dates ---------- */

const pad = (n: number) => String(n).padStart(2, "0");
const dayOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => dayOf(new Date());
export function addDays(day: string, n: number) {
  const [y, m, d] = day.split("-").map(Number);
  return dayOf(new Date(y, m - 1, d + n));
}

/* ---------- storage ---------- */

const listeners = new Set<() => void>();
let cache: Saved | null = null;

function read(): Saved {
  if (typeof window === "undefined") return initialSaved;
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...initialSaved, ...(JSON.parse(raw) as Partial<Saved>) } : initialSaved;
  } catch {
    cache = initialSaved;
  }
  return cache;
}

function write(next: Saved, touch = true) {
  cache = touch ? { ...next, updatedAt: Date.now() } : next;
  try { window.localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode: keep in memory */ }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; cb(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
}

/** For ProgressSync: the whole saved state, and a way to replace it with the account's copy. */
export const getSaved = read;
export function replaceSaved(next: Saved) { write({ ...initialSaved, ...next }, false); }
export const onSavedChange = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };

/* ---------- actions ---------- */

/** Count practice today: adds minutes and moves the streak on. */
function practise(s: Saved, minutes: number): Saved {
  const today = todayStr();
  const days = { ...s.days, [today]: (s.days[today] ?? 0) + minutes };
  let { streak } = s;
  if (s.lastDay !== today) streak = s.lastDay === addDays(today, -1) ? streak + 1 : 1;
  return { ...s, days, streak, longest: Math.max(s.longest, streak), lastDay: today, minutesSpoken: s.minutesSpoken + minutes };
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
  write(practise({
    ...s,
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
    checkpointsOn: { [today]: (s.checkpointsOn[today] ?? 0) + 1 },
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
  write({ ...s, cards: { ...s.cards, [ph.es]: { ...ph, stage: 0, due: addDays(todayStr(), intervalDays[0]), misses: 0 } } });
}

/** Finish a review session. */
export function finishReview(minutes: number) {
  const s = read();
  write(practise({ ...s, reviewedOn: todayStr() }, minutes));
}

export function getSounds() {
  return read().sounds;
}

export function setPrefs(p: Partial<Pick<Saved, "goal" | "dailyGoal" | "onboarded" | "sounds">>) {
  write({ ...read(), ...p });
}

export function resetProgress() {
  write({ ...initialSaved, onboarded: read().onboarded });
}

/** Clear everything on this device (used on sign-out). */
export function clearDevice() {
  write(initialSaved, false);
}

/* ---------- reading ---------- */

export type DayDot = { letter: string; ok: boolean; today: boolean };

export function useSaved() {
  return useSyncExternalStore(subscribe, read, () => initialSaved);
}

/** Today's date on the client; null while server rendering. Re-checks each minute so midnight rolls over. */
const subscribeClock = (cb: () => void) => { const t = setInterval(cb, 60_000); return () => clearInterval(t); };
export function useToday(): string | null {
  return useSyncExternalStore(subscribeClock, todayStr, () => null);
}

/** Lessons finished in total, across units (for the guest limit). */
export function lessonsFinished(s: Saved) {
  return baseUnits.reduce((n, u) => n + (s.unitsDone.includes(u.id) ? u.lessons.length : Math.min(u.lessons.length, s.lessonsDone[u.id] ?? 0)), 0);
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
  const firstOpen = baseUnits.find((u) => !s.unitsDone.includes(u.id))?.id;
  const units: Unit[] = baseUnits.map((u) => {
    const done = s.unitsDone.includes(u.id);
    const current = u.id === firstOpen;
    return { ...u, status: done ? "done" : current ? "current" : "locked", lessonsDone: done ? u.lessons.length : current ? (s.lessonsDone[u.id] ?? 0) : 0 };
  });
  const current = units.find((u) => u.status === "current");
  const next = current ? units.find((u) => u.id === current.id + 1) : undefined;

  const yesterday = today ? addDays(today, -1) : null;
  const streak = today && (s.lastDay === today || s.lastDay === yesterday) ? s.streak : 0;
  const due = dueCards(s, today);
  const cards = Object.values(s.cards);

  const todayInfo = {
    minutes: today ? (s.days[today] ?? 0) : 0,
    goal: s.dailyGoal,
    dueReview: due.length,
    streak,
    practisedToday: !!today && s.lastDay === today,
    reviewed: today && s.reviewedOn === today ? 1 : 0,
    checkpointsToday: today ? (s.checkpointsOn[today] ?? 0) : 0,
  };

  const week = today ? Array.from({ length: 7 }, (_, k) => addDays(today, k - 6)) : [];
  const dow = (day: string) => { const [y, m, d] = day.split("-").map(Number); return new Date(y, m - 1, d).getDay(); };
  const letter = (day: string) => "SMTWTFS"[dow(day)];
  const progress = {
    streak,
    longest: s.longest,
    minutesSpoken: s.minutesSpoken,
    phrasesLearned: cards.length,
    phrasesMastered: cards.filter((c) => c.stage >= 2).length,
    checkpointsPassed: s.unitsDone.length,
    checkpointsTotal: baseUnits.length,
    minutesByDay: week.map((day) => ({ d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dow(day)], m: s.days[day] ?? 0 })),
    speaking: s.speaking,
  };

  const days: DayDot[] = week.map((day) => ({ letter: letter(day), ok: (s.days[day] ?? 0) > 0, today: day === today }));

  return { units, current, next, today: todayInfo, progress, days, goal: s.goal, onboarded: s.onboarded, lessonsFinished: lessonsFinished(s) };
}
