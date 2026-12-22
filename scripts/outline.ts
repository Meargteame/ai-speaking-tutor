/*
 * The course outlines in content/outlines: one shared spine of situations, and
 * one file per language with its own grammar order (and, once a course is
 * about to be built, its lessons). The drafter reads them; see the README there.
 */

import { existsSync, readFileSync } from "node:fs";
import { z } from "zod";

const Level = z.enum(["A1", "A2"]);

const Spine = z.object({
  sections: z.array(z.object({ id: z.number(), title: z.string(), slots: z.array(z.number()) })),
  slots: z.array(z.object({
    slot: z.number(),
    level: Level,
    situation: z.string(),
    canDos: z.array(z.string()).min(2).max(3),
    checkpoint: z.enum(["meet someone", "tell me about", "get it done", "find out", "make plans", "pass it on"]),
    character: z.enum(["maya", "pip", "sunny", "momo"]),
    prop: z.enum(["coffee", "key", "heart", "suitcase"]).optional(),
    icon: z.enum(["chat", "key", "coffee", "plane", "smalltalk"]),
    lessons: z.array(z.string()).min(4).max(5),
  })),
});

const Unit = z.object({
  /** The unit's number in its own course. */
  n: z.number(),
  /** The spine slot it fills; null for a unit only this language has. */
  slot: z.number().nullable(),
  level: Level,
  title: z.string(),
  grammar: z.string(),
  guidePoints: z.array(z.string()).optional(),
  checkpoint: z.string().optional(),
  lessons: z.array(z.object({
    title: z.string(),
    /** [phrase in the course's language, English] */
    anchors: z.array(z.tuple([z.string(), z.string()])).min(3).max(4),
  })).min(4).max(5).optional(),
});

const Outline = z.object({ course: z.string(), language: z.string(), units: z.array(Unit) });

export type Spine = z.infer<typeof Spine>;
export type Outline = z.infer<typeof Outline>;

const read = (name: string): unknown => JSON.parse(readFileSync(`content/outlines/${name}.json`, "utf8"));

export const loadSpine = (): Spine => Spine.parse(read("spine"));

export function loadOutline(course: string): Outline {
  if (!existsSync(`content/outlines/${course}.json`)) throw new Error(`No outline for “${course}” in content/outlines.`);
  return Outline.parse(read(course));
}

/** What the drafter is told about one unit. Throws when the outline has no lesson detail for it yet. */
export function outlineTopic(course: string, n: number): string {
  const unit = loadOutline(course).units.find((u) => u.n === n);
  if (!unit) throw new Error(`The ${course} outline has no Unit ${n}.`);
  if (!unit.lessons) throw new Error(`The ${course} outline has no lessons for Unit ${n} yet. Add them to content/outlines/${course}.json first.`);
  const slot = loadSpine().slots.find((s) => s.slot === unit.slot);
  const lessons = unit.lessons.map((l, i) => `${i + 1}. ${l.title}: ${l.anchors.map(([phrase, en]) => `${phrase} (${en})`).join("; ")}`);
  return [
    `${unit.title} (level ${unit.level})`,
    `Grammar for this unit: ${unit.grammar}.`,
    slot && `The learner should be able to say: ${slot.canDos.join("; ")}.`,
    unit.checkpoint && `Checkpoint role-play${slot ? ` (${slot.checkpoint}, played by ${slot.character})` : ""}: ${unit.checkpoint}.`,
    unit.guidePoints && `The guide covers: ${unit.guidePoints.join("; ")}.`,
    `Use these lessons, in this order, and include each lesson's anchor phrases among its 6:`,
    ...lessons,
  ].filter(Boolean).join("\n");
}
