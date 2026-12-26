"use client";

import { useSyncExternalStore } from "react";
import { createHtmlAttributeStore, STORAGE_KEYS } from "@/lib/htmlAttributeStore";

const store = createHtmlAttributeStore<"full" | "mini">({
  attribute: "data-sidebar",
  storageKey: STORAGE_KEYS.sidebar,
  fallback: "full",
  isValid: (v): v is "full" | "mini" => v === "full" || v === "mini",
});

/**
 * Whether the learner minimized the desktop sidebar to its icons, remembered on this device.
 * The look follows <html data-sidebar="mini"> through the `mini:` variant (globals.css), so it is right from the first paint.
 */
export function useSidebar() {
  const mini = useSyncExternalStore(store.subscribe, store.get, store.getServerSnapshot) === "mini";
  return { mini, toggle: () => store.set(mini ? "full" : "mini") };
}
