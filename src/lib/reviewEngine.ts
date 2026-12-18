"use client";
import { useEffect } from "react";
import { addSuggested, autoRoom, useSaved, useToday } from "@/lib/progressStore";
import { useSounds } from "@/lib/soundStore";
import { useStories } from "@/lib/storyStore";
import { useSessions } from "@/lib/talkStore";
import { useEntries } from "@/lib/translateStore";
import { suggestCards } from "@/lib/engine/review";
import { useActiveCourse } from "@/lib/courseStore";

/** Feeds review with phrases from free talk, starred translations, sounds and stories, a few a day. */
export function useAutoReview() {
  const course = useActiveCourse(), saved = useSaved(), today = useToday(), talk = useSessions(), translations = useEntries(), sounds = useSounds(), stories = useStories();
  useEffect(() => {
    if (!today) return;
    const room = autoRoom(saved, today);
    if (room <= 0) return;
    const list = suggestCards({ course, cards: saved.cards, seen: saved.autoSeen ?? [], talk, translations, soundWords: sounds.words, stories }, room);
    if (list.length) addSuggested(list);
  }, [course, saved, today, talk, translations, sounds, stories]);
}
