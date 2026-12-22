"use client";
import { useMemo } from "react";
import { useCourse, useSaved, useToday } from "@/lib/progressStore";
import { useSounds } from "@/lib/soundStore";
import { useStories } from "@/lib/storyStore";
import { useSessions } from "@/lib/talkStore";
import { usePremium } from "@/lib/premium";
import { useLearnerModel } from "@/lib/learnerModel";
import { useActiveCourse } from "@/lib/courseStore";
import { planDay, type PlanItem } from "@/lib/engine/plan";

/** Today's plan for this learner, or null until the date is known (client only). */
export function useDailyPlan(): { items: PlanItem[]; goal: number; minutesToday: number } | null {
  const { drills, stories } = useActiveCourse(), course = useCourse(), saved = useSaved(), today = useToday(), sounds = useSounds(), storyStats = useStories(), talk = useSessions(), premium = usePremium(), model = useLearnerModel();
  return useMemo(() => {
    if (!today || !model) return null;
    const cur = course.current;
    const lessonsLeft = cur ? cur.lessonsDone < cur.lessons.length : false;
    const weakSound = model.weakSpots.find((w) => w.kind === "sound");
    const weakStory = model.weakSpots.find((w) => w.kind === "story");
    const unread = stories.find((s) => s.unit <= (cur?.id ?? 99) && !(storyStats[s.id]?.tries > 0));
    const story = weakStory ? { id: weakStory.id, title: weakStory.label, weak: true } : unread ? { id: unread.id, title: unread.title, weak: false } : null;
    const items = planDay({
      dailyGoal: saved.dailyGoal,
      dueReview: course.today.dueReview,
      reviewedToday: saved.reviewedOn === today,
      lesson: cur && lessonsLeft ? { unit: cur.id, title: cur.lessons[cur.lessonsDone] } : null,
      checkpoint: cur && !lessonsLeft ? { unit: cur.id, title: cur.title } : null,
      checkpointToday: (saved.checkpointsOn[today] ?? 0) > 0,
      focus: model.nextFocus,
      weakSound: weakSound ? { id: weakSound.id, title: drills.find((d) => d.id === weakSound.id)?.title ?? weakSound.label } : null,
      story,
      premium,
      done: {
        sound: (sounds.daily[today]?.tries ?? 0) > 0,
        story: Object.values(storyStats).some((s) => s.last === today),
        talk: talk.some((s) => s.at.slice(0, 10) === today),
      },
    });
    return { items, goal: saved.dailyGoal, minutesToday: course.today.minutes };
  }, [drills, stories, course, saved, today, sounds, storyStats, talk, premium, model]);
}
