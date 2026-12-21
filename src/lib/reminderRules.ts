/*
 * The daily reminder: when it goes out and what it says. Pure functions (no
 * imports), used by the hourly job in /api/reminders/send and by its tests.
 *
 * One reminder a day, at or after the hour the learner picked, in their own
 * time zone. None if they have already practised today, or if there is
 * nothing to do (course finished and no phrases due).
 */

/** A run can be skipped or late, so a reminder may still go out this many hours after the chosen hour. */
export const LATE_HOURS = 3;

export type Next = "lesson" | "checkpoint";

export type ReminderRow = {
  hour: number;
  timeZone: string;
  practisedOn: string | null;
  sentOn: string | null;
  /** Review phrases due, counted by local date. */
  due: Record<string, number>;
  next: Next | null;
  /** The course's language, as the title names it ("French"). */
  language: string;
};

export type Reminder = {
  /** The learner's local date it is for: stored as "sentOn". */
  date: string;
  title: string;
  body: string;
  /** Where tapping it goes. */
  url: string;
  /** Phrases due today, for the app badge. */
  due: number;
};

/** The learner's local date (YYYY-MM-DD) and hour (0–23) at `now`. An unknown time zone counts as UTC. */
export function localTime(now: Date, timeZone: string): { date: string; hour: number } {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(now);
  } catch {
    return timeZone === "UTC" ? { date: now.toISOString().slice(0, 10), hour: now.getUTCHours() } : localTime(now, "UTC");
  }
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { date: `${part("year")}-${part("month")}-${part("day")}`, hour: Number(part("hour")) % 24 };
}

/** Phrases due by `date`: everything scheduled on or before it. */
export function dueBy(due: Record<string, number>, date: string): number {
  let n = 0;
  for (const [day, count] of Object.entries(due)) if (day <= date && Number.isFinite(count) && count > 0) n += count;
  return n;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/**
 * Due dates kept per learner. Review gaps are at most 6 months, so at most
 * ~181 dates are today or later. Older dates are merged into the oldest one
 * kept, which is then in the past, so counts for today and later stay right.
 */
const DUE_DAYS = 200;

/** The parts of saved progress (progressStore's Saved) that reminders use. Read loosely: it comes from a browser. */
export type ProgressLike = { lastDay?: unknown; cards?: unknown; unitsDone?: unknown; lessonsDone?: unknown };
export type Activity = { practisedOn: string | null; due: Record<string, number>; next: Next | null };

/** From saved progress: the last day practised, review phrases due by date, and what's next on the course path. */
export function activityOf(p: ProgressLike, units: readonly { id: number; lessons: readonly unknown[] }[]): Activity {
  const practisedOn = typeof p.lastDay === "string" && DAY.test(p.lastDay) ? p.lastDay : null;

  const counts = new Map<string, number>();
  if (p.cards && typeof p.cards === "object") {
    for (const card of Object.values(p.cards as Record<string, unknown>)) {
      const day = card && typeof card === "object" ? (card as { due?: unknown }).due : null;
      if (typeof day === "string" && DAY.test(day)) counts.set(day, (counts.get(day) ?? 0) + 1);
    }
  }
  const days = [...counts.keys()].sort();
  const cut = Math.max(0, days.length - DUE_DAYS);
  const due: Record<string, number> = {};
  let older = 0;
  days.forEach((day, i) => {
    if (i < cut) older += counts.get(day)!;
    else due[day] = counts.get(day)! + (i === cut ? older : 0);
  });

  const unitsDone = Array.isArray(p.unitsDone) ? p.unitsDone : [];
  const lessonsDone = p.lessonsDone && typeof p.lessonsDone === "object" ? (p.lessonsDone as Record<string, unknown>) : {};
  const open = units.find((u) => !unitsDone.includes(u.id));
  const finished = open ? Number(lessonsDone[String(open.id)] ?? 0) || 0 : 0;
  const next: Next | null = !open ? null : finished < open.lessons.length ? "lesson" : "checkpoint";
  return { practisedOn, due, next };
}

/** The reminder to send to this learner now, or null. */
export function reminderFor(row: ReminderRow, now: Date): Reminder | null {
  const { date, hour } = localTime(now, row.timeZone);
  if (row.sentOn === date || row.practisedOn === date) return null;
  if (hour < row.hour || hour > row.hour + LATE_HOURS) return null;
  const due = dueBy(row.due, date);
  const title = `Time for ${row.language}!`;
  if (due > 0) return { date, due, title, body: `${due} phrase${due === 1 ? " is" : "s are"} due for review.`, url: "/review" };
  if (row.next === "lesson") return { date, due, title, body: "Your next lesson is ready.", url: "/course" };
  if (row.next === "checkpoint") return { date, due, title, body: "Your checkpoint is ready.", url: "/course" };
  return null;
}
