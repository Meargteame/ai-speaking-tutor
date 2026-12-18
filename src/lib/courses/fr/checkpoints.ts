import type { CheckpointDef } from "@/lib/course/types";

/*
 * One role-play checkpoint per unit, as in the Spanish course. In each turn
 * the learner answers out loud and the AI grader decides which tasks they
 * completed.
 */

export const checkpoints: Record<number, CheckpointDef> = {};
