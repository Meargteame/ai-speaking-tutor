"use client";

import { useSyncExternalStore } from "react";
import { intervalDays, units as baseUnits, type Phrase, type Unit } from "@/lib/mock/course";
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
};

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
  write({ ...initialSaved, onboarded: s.onboarded, restDay: s.restDay, showStreak: s.showStreak });
}

/** Clear everything on this device (used on sign-out). */
export function clearDevice() {
  write(initialSaved, false);
}

/* ---------- reading ---------- */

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

  return { units, current, next, today: todayInfo, progress, days, goal: s.goal, onboarded: s.onboarded, lessonsFinished: lessonsFinished(s) };
}
