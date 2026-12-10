"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import conversationData from "@/lib/mock/conversation.json";
import reportData from "@/lib/mock/report.json";
import type { LearnerTurn, MockConversation, TutorTurn } from "@/lib/mock/types";

const conversation = conversationData as MockConversation;
const TOTAL = conversation.turns.length;
/** Tutor turns that ask something (the closing line doesn't). */
const QUESTION_TOTAL = conversation.turns.filter((turn) => turn.speaker === "tutor" && turn.focusPhrase).length;

/**
 * Fake conversation states for UI work. No audio, no network.
 *
 *   idle → (tap mic) → listening → processing → tutor-thinking → idle … → done
 *
 * Tapping the mic while listening finishes early. `preview()` jumps straight
 * to any state (including mic-denied) for design review.
 */
export type ConversationStatus =
  | "idle"
  | "listening"
  | "processing"
  | "tutor-thinking"
  | "mic-denied"
  | "done";

/** Fake latencies in ms. Tweak to feel how the UI behaves under lag. */
const TIMINGS = { listening: 3200, processing: 1100, tutorThinking: 1400, speaking: 1800 };

/** How many turns are visible when previewing each state. */
const PREVIEW_COUNTS: Record<ConversationStatus, number> = {
  idle: 3,
  listening: 3,
  processing: 3,
  "tutor-thinking": 4,
  "mic-denied": 3,
  done: TOTAL,
};

// One source for the minutes figures, so every place that shows them agrees.
const minutesLimit = reportData.minutesLimitToday;
const minutesLeft = reportData.minutesLimitToday - reportData.minutesUsedToday;
const sessionMinutes = reportData.durationMinutes;

export function useMockConversation({ initialVisible = 1 }: { initialVisible?: number } = {}) {
  const [visibleCount, setVisibleCount] = useState(initialVisible);
  const [status, setStatus] = useState<ConversationStatus>(
    initialVisible >= TOTAL ? "done" : "idle",
  );
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  /** True for a moment while the tutor "says" a new line (or a replay). */
  const [speaking, setSpeaking] = useState(false);
  const speakTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  /** Answers the learner typed instead of spoke, by turn id. */
  const [typed, setTyped] = useState<Record<string, string>>({});

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  const schedule = useCallback((ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  useEffect(() => clearTimers, [clearTimers]);
  useEffect(() => () => clearTimeout(speakTimer.current), []);

  const speak = useCallback((on: boolean) => {
    clearTimeout(speakTimer.current);
    setSpeaking(on);
    if (on) speakTimer.current = setTimeout(() => setSpeaking(false), TIMINGS.speaking);
  }, []);

  const turns = conversation.turns.slice(0, visibleCount);
  const upcoming = conversation.turns[visibleCount];
  const nextLearnerTurn: LearnerTurn | undefined =
    upcoming?.speaker === "learner" ? upcoming : undefined;
  const last = turns[turns.length - 1];
  /** The tutor question waiting for an answer, if any. */
  const openQuestion: TutorTurn | undefined =
    last?.speaker === "tutor" && status !== "done" ? last : undefined;

  /** The learner finished: show what we heard, then the tutor's reply. */
  const respond = useCallback(
    (fromCount: number) => {
      const withLearner = Math.min(fromCount + 1, TOTAL);
      const withTutor = Math.min(fromCount + 2, TOTAL);
      setStatus("processing");
      schedule(TIMINGS.processing, () => {
        setVisibleCount(withLearner);
        if (withLearner >= TOTAL) {
          setStatus("done");
          return;
        }
        setStatus("tutor-thinking");
        schedule(TIMINGS.tutorThinking, () => {
          setVisibleCount(withTutor);
          setStatus(withTutor >= TOTAL ? "done" : "idle");
          speak(true);
        });
      });
    },
    [schedule, speak],
  );

  /** The mic button: start listening, or finish early if already listening. */
  const toggleMic = useCallback(() => {
    if (status === "listening") {
      clearTimers();
      respond(visibleCount);
      return;
    }
    if ((status !== "idle" && status !== "mic-denied") || !nextLearnerTurn) return;
    clearTimers();
    speak(false);
    setStatus("listening");
    schedule(TIMINGS.listening, () => respond(visibleCount));
  }, [status, visibleCount, nextLearnerTurn, respond, clearTimers, schedule, speak]);

  /** Send a typed answer instead of speaking. */
  const submitText = useCallback(
    (text: string) => {
      if ((status !== "idle" && status !== "mic-denied") || !nextLearnerTurn || !text.trim()) return;
      clearTimers();
      setTyped((prev) => ({ ...prev, [nextLearnerTurn.id]: text.trim() }));
      respond(visibleCount);
    },
    [status, nextLearnerTurn, visibleCount, respond, clearTimers],
  );

  /** The last answer can be redone while its follow-up question is open. */
  const canSayAgain =
    status === "idle" && turns.at(-2)?.speaker === "learner" && turns.at(-1)?.speaker === "tutor";

  /** "Not right? Say it again": hide the last answer and listen again. */
  const sayAgain = useCallback(() => {
    if (!canSayAgain) return;
    const from = visibleCount - 2;
    clearTimers();
    speak(false);
    setTyped((prev) => {
      const next = { ...prev };
      delete next[conversation.turns[from].id];
      return next;
    });
    setVisibleCount(from);
    setStatus("listening");
    schedule(TIMINGS.listening, () => respond(from));
  }, [canSayAgain, visibleCount, clearTimers, speak, schedule, respond]);

  /** "Replay": no audio in the mock, so the tutor just looks like she talks. */
  const replay = useCallback(() => speak(true), [speak]);

  /** Jump to any state for design review. */
  const preview = useCallback(
    (next: ConversationStatus) => {
      clearTimers();
      speak(false);
      setVisibleCount(PREVIEW_COUNTS[next]);
      setStatus(next);
    },
    [clearTimers, speak],
  );

  const reset = useCallback(() => {
    clearTimers();
    speak(false);
    setTyped({});
    setVisibleCount(initialVisible);
    setStatus("idle");
  }, [clearTimers, initialVisible, speak]);

  return {
    tutorName: conversation.tutorName,
    level: conversation.level,
    turns,
    status,
    openQuestion,
    nextLearnerTurn,
    questionTotal: QUESTION_TOTAL,
    minutesLeft,
    minutesLimit,
    sessionMinutes,
    speaking,
    typed,
    toggleMic,
    submitText,
    replay,
    canSayAgain,
    sayAgain,
    preview,
    reset,
  };
}

export type MockConversationState = ReturnType<typeof useMockConversation>;
