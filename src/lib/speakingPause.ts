"use client";

import { useSyncExternalStore } from "react";

/*
 * "Can't speak now": turns the microphone items off for an hour on this
 * device (on a bus, in a library). Lessons skip saying the phrase, review
 * cards show the answer instead, and the checkpoint takes typed answers.
 * Kept on this device only, on purpose: being somewhere quiet here shouldn't
 * silence another device.
 */

const KEY = "talkly-speaking-paused-until";
export const PAUSE_MINUTES = 60;

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function stored(): number {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}

/** When the pause ends (ms since 1970), or 0 when speaking is on. */
function snapshot(): number {
  if (typeof window === "undefined") return 0;
  const until = stored();
  return until > Date.now() ? until : 0;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const timer = setInterval(cb, 30_000); // so the pause ends on time while a screen is open
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); clearInterval(timer); window.removeEventListener("storage", onStorage); };
}

export function pauseSpeaking(minutes = PAUSE_MINUTES) {
  try { localStorage.setItem(KEY, String(Date.now() + minutes * 60_000)); } catch { /* private mode */ }
  emit();
}

export function resumeSpeaking() {
  try { localStorage.removeItem(KEY); } catch { /* private mode */ }
  emit();
}

/** Whether speaking is paused right now, and until when (as a time like "4:15 PM"). */
export function useSpeakingPause() {
  const until = useSyncExternalStore(subscribe, snapshot, () => 0);
  return {
    paused: until > 0,
    untilLabel: until ? new Date(until).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "",
    pause: () => pauseSpeaking(),
    resume: resumeSpeaking,
  };
}
