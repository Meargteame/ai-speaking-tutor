import type { CheckpointDef, Course, Scenario, Unit } from "@/lib/course";
import { heardAny } from "@/lib/speechMatch";

/*
 * The free role-play in Free talk: a unit's checkpoint played from its script.
 * Every line is written and recorded already and answers are checked against
 * the turn's own words, so a whole talk needs no AI model, only
 * speech-to-text. The checkpoint itself is separate and still counts.
 */

/** Which unit to rehearse: the one whose checkpoint is next, else the last one finished, else the first. */
export function rehearsalUnit(units: Unit[]): number {
  const ready = units.find((u) => u.status === "current" && u.lessonsDone >= u.lessons.length);
  const done = units.filter((u) => u.status === "done").at(-1);
  return (ready ?? done ?? units[0]).id;
}

/** The checkpoint in the shape of a free-talk situation: its tasks are the goals. */
export function rehearsalScene(course: Course, unitId: number): { cp: CheckpointDef; scene: Scenario } {
  const cp = course.checkpointFor(unitId);
  return { cp, scene: { id: `rehearsal-${unitId}`, title: cp.title, blurb: cp.scene, icon: "chat", tint: cp.tint, role: cp.who, setting: cp.scene, goals: cp.tasks.map(({ id, label }) => ({ id, label })), starters: [] } };
}

/** What happens after the learner answers turn `step`: the goal reached and the next line, or null if the answer didn't fit. */
export function rehearse(cp: CheckpointDef, step: number, alternatives: string[]): { goal: string; line: { es: string; en: string }; over: boolean } | null {
  const turn = cp.turns[step];
  if (!turn || !heardAny(alternatives, turn.keys)) return null;
  const next = cp.turns[step + 1] ?? cp.closing;
  return { goal: turn.completes, line: { es: next.waiter, en: next.en }, over: step + 1 >= cp.turns.length };
}
