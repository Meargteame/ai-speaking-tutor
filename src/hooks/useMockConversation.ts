"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import conversationData from "@/lib/mock/conversation.json";
import type { MockConversation, Turn } from "@/lib/mock/types";

const conversation = conversationData as MockConversation;

/**
 * Fake conversation states for UI work. No audio, no network.
 *
 *  idle → (start) → listening → processing → tutor-thinking → idle …
 *
 * `mic-denied` can be forced to design the permission-error state.
 */
export type ConversationStatus =
  | "idle"
  | "listening"
  | "processing"
  | "tutor-thinking"
  | "mic-denied"
  | "done";

/** Fake latencies in ms. Tweak to feel how the UI behaves under lag. */
const TIMINGS = { listening: 2500, processing: 900, tutorThinking: 1200 };

export function useMockConversation() {
  // The first tutor turn is visible from the start.
  const [visibleCount, setVisibleCount] = useState(1);
  const [status, setStatus] = useState<ConversationStatus>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const after = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  /** Simulate the learner speaking one turn, then the tutor replying. */
  const startSpeaking = useCallback(() => {
    if (visibleCount >= conversation.turns.length) {
      setStatus("done");
      return;
    }
    const total = conversation.turns.length;
    const withLearner = visibleCount + 1; // learner turn ("what we heard")
    const withTutor = Math.min(visibleCount + 2, total); // tutor reply

    clearTimers();
    setStatus("listening");
    after(TIMINGS.listening, () => {
      setStatus("processing");
      after(TIMINGS.processing, () => {
        setVisibleCount(withLearner);
        if (withLearner >= total) return setStatus("done");
        setStatus("tutor-thinking");
        after(TIMINGS.tutorThinking, () => {
          setVisibleCount(withTutor);
          setStatus(withTutor >= total ? "done" : "idle");
        });
      });
    });
  }, [visibleCount]);

  const reset = useCallback(() => {
    clearTimers();
    setVisibleCount(1);
    setStatus("idle");
  }, []);

  const simulateMicDenied = useCallback(() => {
    clearTimers();
    setStatus("mic-denied");
  }, []);

  const turns: Turn[] = conversation.turns.slice(0, visibleCount);

  return {
    tutorName: conversation.tutorName,
    level: conversation.level,
    turns,
    status,
    startSpeaking,
    reset,
    simulateMicDenied,
  };
}
