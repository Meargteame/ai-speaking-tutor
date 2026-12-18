"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createHtmlAttributeStore, STORAGE_KEYS } from "@/lib/htmlAttributeStore";

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];

const isTheme = (value: unknown): value is Theme =>
  value === "light" || value === "dark";

const themeStore = createHtmlAttributeStore<Theme>({
  attribute: "data-theme",
  storageKey: STORAGE_KEYS.theme,
  fallback: "light",
  isValid: isTheme,
});

/** Current theme (from <html data-theme>) and a setter that persists it. */
export function useTheme() {
  const theme = useSyncExternalStore(
    themeStore.subscribe,
    themeStore.get,
    themeStore.getServerSnapshot,
  );
  return {
    theme,
    setTheme: themeStore.set,
    toggleTheme: () => themeStore.set(theme === "dark" ? "light" : "dark"),
  };
}

/* ---------- light / dark / follow the system ---------- */

export type ThemePreference = Theme | "system";
const prefSubs = new Set<() => void>();
const systemTheme = (): Theme => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
function readPreference(): ThemePreference {
  try {
    const v = localStorage.getItem(STORAGE_KEYS.theme);
    return isTheme(v) ? v : "system";
  } catch {
    return "system";
  }
}
function setPreference(p: ThemePreference) {
  if (p === "system") {
    try { localStorage.removeItem(STORAGE_KEYS.theme); } catch { /* storage off */ }
    document.documentElement.setAttribute("data-theme", systemTheme());
  } else {
    themeStore.set(p);
  }
  prefSubs.forEach((f) => f());
}

/** The saved choice, including "system" (no saved choice: follow the device's light/dark setting, live). */
export function useThemePreference() {
  const preference = useSyncExternalStore(
    (cb) => { prefSubs.add(cb); return () => { prefSubs.delete(cb); }; },
    readPreference,
    () => "system" as ThemePreference,
  );
  useEffect(() => {
    if (preference !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => document.documentElement.setAttribute("data-theme", systemTheme());
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, [preference]);
  return { preference, setPreference };
}
