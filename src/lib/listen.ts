"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { canRecord, startRecording, type Recorder, type Recording } from "@/lib/record";
import { norm } from "@/lib/speak";

/*
 * Hearing what the learner says, in one of two ways:
 * - "browser": the browser's own recogniser (Web Speech API). Free and quick;
 *   Chrome, Edge, Safari and Firefox 160+ have one.
 * - "server": we record the answer and our server has Gemini write down
 *   exactly what was said (see /api/transcribe). Used in the installed iPhone
 *   app, where the browser's recogniser has been reported missing; in browsers
 *   without a recogniser; and on a device where the recogniser failed.
 * Either way we learn which words were heard, not how well they were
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

/* ---------- which way to listen ---------- */

export type SpeechEngine = "browser" | "server";

/** Set on this device after the browser's recogniser fails, or from the dev menu for testing. */
const ENGINE_KEY = "talkly-speech-engine";
const engineListeners = new Set<() => void>();

function chosen(): SpeechEngine | null {
  try { const v = localStorage.getItem(ENGINE_KEY); return v === "browser" || v === "server" ? v : null; } catch { return null; }
}

/** Always use one engine on this device, or `null` to decide automatically. */
export function setSpeechEngine(engine: SpeechEngine | null) {
  try { if (engine) localStorage.setItem(ENGINE_KEY, engine); else localStorage.removeItem(ENGINE_KEY); } catch { /* private mode */ }
  engineListeners.forEach((l) => l());
}

/** An iPhone or iPad running the app from its Home Screen. */
function installedOnIOS() {
  const n = navigator as Navigator & { standalone?: boolean };
  const ios = /iphone|ipad|ipod/i.test(n.userAgent) || (/macintosh/i.test(n.userAgent) && n.maxTouchPoints > 1);
  return ios && (n.standalone === true || !!window.matchMedia?.("(display-mode: standalone)").matches);
}

/** How this device listens, or null if it can't. */
export function speechEngine(): SpeechEngine | null {
  if (typeof window === "undefined") return null;
  const browser = ctor() !== null;
  const server = canRecord();
  const want = chosen() ?? (installedOnIOS() ? "server" : "browser");
  if (want === "server" && server) return "server";
  if (browser) return "browser";
  return server ? "server" : null;
}

function subscribeEngine(cb: () => void) {
  engineListeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === ENGINE_KEY) cb(); };
  window.addEventListener("storage", onStorage);
  return () => { engineListeners.delete(cb); window.removeEventListener("storage", onStorage); };
}

/** True when this device can hear the learner one way or another (false while server rendering). */
export function useCanListen() {
  return useSyncExternalStore(subscribeEngine, () => speechEngine() !== null, () => false);
}

/** The engine in use, and the one chosen on this device if any (for the dev menu). */
export function useSpeechEngine() {
  const engine = useSyncExternalStore(subscribeEngine, speechEngine, () => null);
  const choice = useSyncExternalStore(subscribeEngine, chosen, () => null);
  return { engine, choice, setEngine: setSpeechEngine };
}

/* ---------- listening ---------- */

type Reason = "unsupported" | "blocked" | "silence" | "network" | "retry" | "unavailable" | "other";

/** What was heard (one or more guesses, best first), or why nothing was. `audio` is the recording, when there is one. */
export type HeardResult = { ok: true; alternatives: string[]; audio?: Blob } | { ok: false; reason: Reason };

const reasonOf = (e: string): Reason =>
  e === "not-allowed" || e === "audio-capture" ? "blocked" : e === "no-speech" ? "silence" : e === "network" ? "network" : "other";

/** Browser errors that mean its speech service won't work on this device, so we switch to recording. */
const brokenService = (e: string) =>
  e === "service-not-allowed" || e === "language-not-supported" || (e === "network" && navigator.onLine);

export const listenMessage: Record<Reason, string> = {
  unsupported: "This browser can’t use the microphone.",
  blocked: "The microphone is blocked. Allow it in your browser’s site settings, then try again.",
  silence: "I didn’t hear anything. Tap the mic and speak a little louder.",
  network: typeof navigator !== "undefined" && "brave" in navigator
    ? "Brave blocks the speech service this app uses. Open Talkly in Chrome or Edge to practise speaking."
    : "Checking your speech needs an internet connection. Check it and try again.",
  retry: "Let’s try that once more. Tap the mic and say it again.",
  unavailable: "Speech checking isn’t available right now. Try again in a minute, or skip this one.",
  other: "Something went wrong while listening. Try again.",
};

/** Send a recorded answer to our server (as WAV, or the browser's own format) and get back what was said. */
async function transcribe(rec: Recording, lang: string): Promise<HeardResult> {
  const body = rec.wav ?? rec.audio;
  const type = rec.wav ? "audio/wav" : rec.audio.type.split(";")[0];
  let res: Response;
  try {
    res = await fetch(`/api/transcribe?lang=${encodeURIComponent(lang)}`, { method: "POST", headers: { "Content-Type": type }, body });
  } catch {
    return { ok: false, reason: "network" };
  }
  const out = (await res.json().catch(() => ({}))) as { text?: string };
  if (!res.ok) return { ok: false, reason: res.status === 429 || res.status === 503 ? "unavailable" : "other" };
  const text = out.text?.trim() ?? "";
  console.info("[listen] server heard:", text);
  return text ? { ok: true, alternatives: [text] } : { ok: false, reason: "silence" };
}

/**
 * Listen once in Spanish. Call `listen()` straight from a tap; it resolves
 * with what was heard or why nothing was. `stop()` ends the answer early.
 * `checking` is true while the server works out what was said.
 */
export function useListen(lang = "es-ES") {
  const [state, setState] = useState<"idle" | "listening" | "checking">("idle");
  const rec = useRef<Recognizer | null>(null);
  const recorder = useRef<Recorder | null>(null);
  const turn = useRef(0); // only the latest answer may change the state

  // Leaving the screen mid-answer: let go of the microphone.
  useEffect(() => () => { rec.current?.abort(); recorder.current?.cancel(); }, []);

  const listen = useCallback(async (): Promise<HeardResult> => {
    const engine = speechEngine();
    if (!engine) return { ok: false, reason: "unsupported" };
    rec.current?.abort();
    recorder.current?.cancel();
    const mine = ++turn.current;
    const set = (s: "idle" | "listening" | "checking") => { if (turn.current === mine) setState(s); };

    if (engine === "server") {
      const r = startRecording(); // before any await: iOS only starts audio inside the tap
      recorder.current = r;
      set("listening");
      const got = await r.done;
      if (recorder.current === r) recorder.current = null;
      if (!got.ok) { set("idle"); return { ok: false, reason: got.reason }; }
      set("checking");
      const heard = await transcribe(got.rec, lang);
      set("idle");
      return heard.ok ? { ...heard, audio: got.rec.audio } : heard;
    }

    const C = ctor();
    if (!C) return { ok: false, reason: "unsupported" };
    return new Promise((resolve) => {
      const r = new C();
      rec.current = r;
      r.lang = lang;
      r.interimResults = false;
      r.continuous = false;
      r.maxAlternatives = 5;
      let settled = false;
      const done = (v: HeardResult) => { if (!settled) { settled = true; set("idle"); resolve(v); } };
      // The browser's speech service is unusable here: record from now on, and ask for the answer again.
      const switchToServer = () => { setSpeechEngine("server"); done({ ok: false, reason: "retry" }); };
      r.onresult = (e) => {
        const alts: string[] = [];
        for (let i = 0; i < e.results.length; i++) for (let j = 0; j < e.results[i].length; j++) alts.push(e.results[i][j].transcript);
        console.info("[listen] heard:", alts);
        done(alts.length ? { ok: true, alternatives: alts } : { ok: false, reason: "silence" });
      };
      r.onerror = (e) => {
        console.info("[listen] recogniser error:", e.error);
        if (brokenService(e.error) && canRecord()) switchToServer();
        else done({ ok: false, reason: reasonOf(e.error) });
      };
      r.onend = () => { if (!settled) console.info("[listen] recogniser stopped without hearing any words"); done({ ok: false, reason: "silence" }); };
      set("listening");
      try { r.start(); } catch { if (canRecord()) switchToServer(); else done({ ok: false, reason: "other" }); }
    });
  }, [lang]);

  const stop = useCallback(() => { rec.current?.stop(); recorder.current?.stop(); }, []);
  return { listen, stop, listening: state === "listening", checking: state === "checking" };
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

/**
 * True when what was heard fits any of the answer patterns: whole words,
 * accents and case ignored, where "_" stands for any one word the learner
 * chooses. "soy de _" fits "Hola, soy de Etiopía" but not "soy de".
 */
export function fitsPattern(alternatives: string[], patterns: string[]) {
  const res = patterns.map((p) => new RegExp(`(^| )${p.split(/\s+/).map((w) => (w === "_" ? "[a-z0-9]+" : norm(w))).join(" ")}( |$)`));
  return alternatives.some((a) => { const s = norm(a); return res.some((re) => re.test(s)); });
}

/** True when what was heard contains any of the keys as whole words (accents and case ignored). */
export function heardAny(alternatives: string[], keys: string[]) {
  return alternatives.some((a) => { const s = ` ${norm(a)} `; return keys.some((k) => s.includes(` ${norm(k)} `)); });
}
