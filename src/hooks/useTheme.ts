"use client";

import { useSyncExternalStore } from "react";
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
