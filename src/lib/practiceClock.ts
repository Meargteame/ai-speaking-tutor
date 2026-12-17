"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { logPractice } from "@/lib/progressStore";

/*
 * Times real practice, for the daily goal. The clock runs only while the
 * learner is doing something: a gap with no tap, key or movement counts for
 * IDLE_MS at most, and a hidden tab or a page they have left doesn't count.
 */

const IDLE_MS = 30_000; // long enough to think, read or listen to a line
const SIGNS = ["pointerdown", "pointermove", "keydown", "scroll"] as const;

/**
 * Times practice while `on` is true. `take()` returns the minutes since it was
 * last called, exact to the second, and starts again from zero. `touch()` says
 * the learner is still busy without touching the screen (e.g. a story is playing).
 */
export function usePracticeClock(on: boolean) {
  const ms = useRef(0);
  const last = useRef<number | null>(null); // the last sign of life, or null while stopped

  const touch = useCallback(() => {
    if (last.current === null) return;
    const now = performance.now();
    ms.current += Math.min(now - last.current, IDLE_MS);
    last.current = now;
  }, []);

  const take = useCallback(() => {
    touch();
    const seconds = Math.floor(ms.current / 1000);
    ms.current -= seconds * 1000;
    return seconds / 60;
  }, [touch]);

  useEffect(() => {
    if (!on) return;
    const stop = () => { touch(); last.current = null; };
    const start = () => { last.current = performance.now(); };
    const onVisibility = () => { if (document.hidden) stop(); else start(); };
    if (!document.hidden) start();
    const opts = { capture: true, passive: true };
    SIGNS.forEach((e) => window.addEventListener(e, touch, opts));
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      SIGNS.forEach((e) => window.removeEventListener(e, touch, opts));
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [on, touch]);

  return useMemo(() => ({ take, touch }), [take, touch]);
}

/**
 * For practice with no set end (Free Talk, Stories, Sound Clinic): call `log()`
 * each time the learner answers something, and the time up to then is saved.
 * Only looking around saves nothing. Returns the minutes saved.
 */
export function useOpenPractice(on: boolean) {
  const { take, touch } = usePracticeClock(on);
  const log = useCallback(() => {
    const minutes = take();
    if (minutes > 0) logPractice(minutes);
    return minutes;
  }, [take]);
  return useMemo(() => ({ log, touch }), [log, touch]);
}
