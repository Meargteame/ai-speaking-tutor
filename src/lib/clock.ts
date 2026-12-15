"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000; // stable within a minute, so React sees one value per render

/**
 * The current time, to the minute, read only in the browser. During the build (prerender) it is null:
 * Next.js refuses `Date.now()` there, because the value would be frozen into the page.
 */
export function useNow(): number | null {
  return useSyncExternalStore(noop, minuteNow, () => null);
}
