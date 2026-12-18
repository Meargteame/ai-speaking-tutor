"use client";
import { useMemo } from "react";
import { useSaved, useToday } from "@/lib/progressStore";
import { useSounds } from "@/lib/soundStore";
import { useStories } from "@/lib/storyStore";
import { useAttempts } from "@/lib/checkpointStore";
import { useSessions } from "@/lib/talkStore";
import { buildLearnerModel, type LearnerModel } from "@/lib/engine/learner";

/** The learner model for this learner, or null until the date is known (client only). */
export function useLearnerModel(): LearnerModel | null {
  const saved = useSaved(), sounds = useSounds(), stories = useStories(), checkpoints = useAttempts(), talk = useSessions(), today = useToday();
  return useMemo(() => (today ? buildLearnerModel({ saved, sounds, stories, checkpoints, talk }, today) : null), [saved, sounds, stories, checkpoints, talk, today]);
}
