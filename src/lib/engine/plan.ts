/**
 * The daily plan: up to 3 things to do today, sized to the learner's daily
 * minutes. Pure: the caller passes what it knows, this decides.
 *
 * Order: review what is due, then the path (next lesson, or the checkpoint
 * once a unit's lessons are done), then, only while the
 * daily minutes aren't covered, the learner model's focus and fill-ins.
 */
import type { SkillId } from "./learner";

export type PlanKind = "review" | "lesson" | "checkpoint" | "sound" | "story" | "talk";
export type PlanItem = { kind: PlanKind; title: string; why: string; minutes: number; href: string; done: boolean };

export type PlanInput = {
  dailyGoal: number;
  dueReview: number;
  reviewedToday: boolean;
  /** The next lesson on the path, or null when the unit's lessons are done / course finished. */
  lesson: { unit: number; title: string } | null;
  /** A checkpoint whose lessons are all done but which isn't passed yet. */
  checkpoint: { unit: number; title: string } | null;
  checkpointToday: boolean;
  focus: SkillId | null;
  /** A sound the learner is weak on, if any. */
  weakSound: { id: string; title: string } | null;
  /** The story to suggest (one not understood, or the next unread). */
  story: { id: string; title: string; weak: boolean } | null;
  premium: boolean;
  done: { sound: boolean; story: boolean; talk: boolean };
};

export const MAX_ITEMS = 3;
export const MINUTES: Record<PlanKind, number> = { review: 3, lesson: 10, checkpoint: 8, sound: 5, story: 5, talk: 10 };

export function reviewMinutes(due: number) {
  return Math.max(2, Math.min(8, Math.ceil(due * 0.4)));
}

export function planDay(p: PlanInput): PlanItem[] {
  const items: PlanItem[] = [];
  const has = (k: PlanKind) => items.some((i) => i.kind === k);
  const total = () => items.reduce((n, i) => n + i.minutes, 0);

  const make: Record<Exclude<PlanKind, "review" | "lesson" | "checkpoint">, (why?: string) => PlanItem | null> = {
    sound: (why) => ({
      kind: "sound", href: "/sound-clinic", minutes: MINUTES.sound, done: p.done.sound,
      title: p.weakSound ? `Practise “${p.weakSound.title}”` : "Sound clinic",
      why: why ?? (p.weakSound ? "This sound is still tricky for you" : "Sharpen your accent"),
    }),
    story: (why) => (p.story ? {
      kind: "story", href: "/story", minutes: MINUTES.story, done: p.done.story,
      title: p.story.weak ? `Read “${p.story.title}” again` : `Read “${p.story.title}”`,
      why: why ?? (p.story.weak ? "Last time some of it was unclear" : "Train your ear with a short story"),
    } : null),
    talk: (why) => (p.premium ? {
      kind: "talk", href: "/free-talk", minutes: MINUTES.talk, done: p.done.talk,
      title: "Free talk", why: why ?? "Use what you know in a real conversation",
    } : null),
  };
  const add = (i: PlanItem | null) => { if (i && !has(i.kind) && items.length < MAX_ITEMS) items.push(i); };

  // 1. Review: always first while anything is due (and kept, ticked, once done today).
  if (p.dueReview > 0 || p.reviewedToday) {
    add({ kind: "review", href: "/review", minutes: reviewMinutes(p.dueReview), done: p.reviewedToday && p.dueReview === 0,
      title: p.dueReview > 0 ? `Review ${p.dueReview} phrase${p.dueReview > 1 ? "s" : ""}` : "Review", why: "Just before you would forget them" });
  }

  // 2. The path.
  if (p.checkpoint) {
    add({ kind: "checkpoint", href: "/checkpoint", minutes: MINUTES.checkpoint, done: p.checkpointToday,
      title: `Unit ${p.checkpoint.unit} checkpoint`, why: `Pass it to open the next unit` });
  } else if (p.lesson) {
    add({ kind: "lesson", href: "/lesson", minutes: MINUTES.lesson, done: false, title: p.lesson.title, why: `Next on your path in Unit ${p.lesson.unit}` });
  }

  // 3. What the learner model says needs work, if there is still time for it.
  const extra = (i: PlanItem | null) => { if (total() < p.dailyGoal) add(i); };
  const focusWhy = "Your weakest skill right now";
  switch (p.focus) {
    case "pronunciation": extra(make.sound(focusWhy)); break;
    case "listening": extra(make.story(focusWhy)); break;
    case "conversation": extra(make.talk(focusWhy) ?? make.story()); break;
    case "speaking": extra(make.talk(focusWhy) ?? make.sound(focusWhy)); break;
    default: break;
  }

  // 4. Fill until the daily minutes are covered.
  for (const k of ["sound", "story", "talk"] as const) extra(make[k]());
  return items;
}
