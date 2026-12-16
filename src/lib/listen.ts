"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { norm } from "@/lib/speak";

/*
 * Speech recognition with the browser's own recogniser (Web Speech API).
 * Free, no backend. Works best in Chrome and Edge (which send the audio to
 * their own speech service); Safari supports it on recent versions; Firefox
 * does not. It tells us which words were heard, not how well they were
 * pronounced.
 */

type Alt = { transcript: string; confidence: number };
type RecEvent = { results: ArrayLike<ArrayLike<Alt> & { isFinal: boolean }> };
type RecError = { error: string };
type Recognizer = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecEvent) => void) | null;
  onerror: ((e: RecError) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecCtor = new () => Recognizer;

function ctor(): RecCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const noop = () => () => {};
/** True when this browser can recognise speech (false while server rendering). */
export function useCanListen() {
  return useSyncExternalStore(noop, () => ctor() !== null, () => false);
}

export type HeardResult = { ok: true; alternatives: string[] } | { ok: false; reason: "unsupported" | "blocked" | "silence" | "network" | "other" };

const reasonOf = (e: string): Exclude<HeardResult, { ok: true }>["reason"] =>
  e === "not-allowed" || e === "service-not-allowed" || e === "audio-capture" ? "blocked" : e === "no-speech" ? "silence" : e === "network" ? "network" : "other";

export const listenMessage: Record<Exclude<HeardResult, { ok: true }>["reason"], string> = {
  unsupported: "This browser can’t listen. Try Chrome or Edge.",
  blocked: "The microphone is blocked. Allow it in your browser’s site settings, then try again.",
  silence: "I didn’t hear anything. Tap the mic and speak a little louder.",
  network: typeof navigator !== "undefined" && "brave" in navigator
    ? "Brave blocks the speech service this app uses. Open Talkly in Chrome or Edge to practise speaking."
    : "Couldn’t reach the speech service. Check your connection, or try Chrome or Edge.",
  other: "Something went wrong while listening. Try again.",
};

/** Listen once in Spanish. `listen()` resolves with what was heard (several guesses) or why it failed. */
export function useListen(lang = "es-ES") {
  const [listening, setListening] = useState(false);
  const rec = useRef<Recognizer | null>(null);

  const listen = useCallback((): Promise<HeardResult> => {
    const C = ctor();
    if (!C) return Promise.resolve({ ok: false, reason: "unsupported" });
    rec.current?.abort();
    return new Promise((resolve) => {
      const r = new C();
      rec.current = r;
      r.lang = lang;
      r.interimResults = false;
      r.continuous = false;
      r.maxAlternatives = 5;
      let settled = false;
      const done = (v: HeardResult) => { if (!settled) { settled = true; setListening(false); resolve(v); } };
      r.onresult = (e) => {
        const alts: string[] = [];
        for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) alts.push(e.results[i][j].transcript);
        console.info("[listen] heard:", alts);
        done(alts.length ? { ok: true, alternatives: alts } : { ok: false, reason: "silence" });
      };
      r.onerror = (e) => { console.info("[listen] recogniser error:", e.error); done({ ok: false, reason: reasonOf(e.error) }); };
      r.onend = () => { if (!settled) console.info("[listen] recogniser stopped without hearing any words"); done({ ok: false, reason: "silence" }); };
      setListening(true);
      try { r.start(); } catch { done({ ok: false, reason: "other" }); }
    });
  }, [lang]);

  const stop = useCallback(() => rec.current?.stop(), []);
  return { listen, stop, listening };
}

/* ---------- scoring ---------- */

export type WordMark = { word: string; heard: boolean };
export type Score = { score: number; heard: string; words: WordMark[] };

/** How many of the target's words were heard, in order (longest common subsequence). */
function compare(target: string, heard: string): Score {
  const shown = target.split(/\s+/).filter(Boolean);
  const t = shown.map(norm);
  const h = norm(heard).split(" ").filter(Boolean);
  const L = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--) L[i][j] = t[i] === h[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const marks: WordMark[] = shown.map((w) => ({ word: w, heard: false }));
  for (let i = 0, j = 0; i < t.length && j < h.length;) {
    if (t[i] === h[j]) { marks[i].heard = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const n = marks.filter((m) => m.heard).length;
  return { score: t.length ? Math.round((n / t.length) * 100) : 0, heard, words: marks };
}

/** Score the best of the recogniser's guesses against the target phrase. */
export function scoreSpeech(target: string, alternatives: string[]): Score {
  return alternatives.map((a) => compare(target, a)).sort((a, b) => b.score - a.score)[0] ?? compare(target, "");
}

/** True when what was heard contains any of the keys as whole words (accents and case ignored). */
export function heardAny(alternatives: string[], keys: string[]) {
  return alternatives.some((a) => { const s = ` ${norm(a)} `; return keys.some((k) => s.includes(` ${norm(k)} `)); });
}
