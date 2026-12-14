"use client";

import { useSyncExternalStore } from "react";

/*
 * The browser's own "install this app" prompt. Chrome, Edge and Android fire
 * `beforeinstallprompt` once the PWA is installable; we keep the event so a
 * button can show the prompt later. iPhone Safari never fires it, so there we
 * point to the Share → Add to Home Screen steps on /install.
 */

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const DISMISS_KEY = "talkly-install-dismissed";
let deferred: PromptEvent | null = null;
let installed = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

if (typeof window !== "undefined") {
  installed = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e as PromptEvent; emit(); });
  window.addEventListener("appinstalled", () => { installed = true; deferred = null; emit(); });
}

type InstallState = "installed" | "ready" | "ios" | "unavailable";

function state(): InstallState {
  if (installed) return "installed";
  if (deferred) return "ready";
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return "ios";
  return "unavailable";
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };

/** "ready": we can show the browser prompt. "ios": show the manual steps. */
export function useInstall() {
  const s = useSyncExternalStore(subscribe, state, () => "unavailable" as InstallState);
  const dismissed = useSyncExternalStore(subscribe, () => localStorage.getItem(DISMISS_KEY) === "1", () => true);
  return {
    state: s,
    dismissed,
    async install() {
      if (!deferred) return false;
      const e = deferred;
      deferred = null;
      await e.prompt();
      const { outcome } = await e.userChoice;
      emit();
      return outcome === "accepted";
    },
    dismiss() { localStorage.setItem(DISMISS_KEY, "1"); emit(); },
  };
}
