"use client";
import { useSyncExternalStore } from "react";
import { BASE_STORAGE_KEY, DEFAULT_BASE, isBaseLang, type BaseLang } from "@/lib/baseLanguage";

/*
 * Which language the English course explains itself in. Kept on this device
 * only (not yet synced to the account). Used only while the learner studies the
 * English course; every other course ignores it.
 */

let current: BaseLang | null = null;
const listeners = new Set<() => void>();

export function activeBase(): BaseLang {
  if (typeof window === "undefined") return DEFAULT_BASE;
  if (current) return current;
  try {
    const v = localStorage.getItem(BASE_STORAGE_KEY);
    current = isBaseLang(v) ? v : DEFAULT_BASE;
  } catch {
    current = DEFAULT_BASE;
  }
  return current;
}

export function setBase(b: BaseLang) {
  if (b === activeBase()) return;
  current = b;
  try { localStorage.setItem(BASE_STORAGE_KEY, b); } catch { /* private mode: this visit only */ }
  listeners.forEach((f) => f());
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === BASE_STORAGE_KEY && isBaseLang(e.newValue)) { current = e.newValue; cb(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
};

export const useBase = (): BaseLang => useSyncExternalStore(subscribe, activeBase, () => DEFAULT_BASE);
