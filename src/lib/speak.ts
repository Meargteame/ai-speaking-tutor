import recorded from "@/lib/audio/clips.json";
import { clipKey } from "@/lib/audioKey";

/*
 * The tutor's voice. Course phrases play from recordings made once with one
 * Gemini voice (scripts/make-audio.mjs), so they sound the same on every
 * device and work offline. Anything not recorded (translator results, the
 * learner's own name) falls back to the browser's speech voice.
 */

type Clips = { voice: string | null; clips: Record<string, (string | null)[]>; units: Record<string, string[]> };
const manifest = recorded as Clips;
const AUDIO = "/audio/es/";

function clipFor(text: string, slow: boolean): { file: string; rate: number } | null {
  const k = clipKey(text);
  // Match cards and tapped words drop the question marks: fall back to the question's recording.
  const entry = manifest.clips[k] ?? manifest.clips[k.endsWith("?") ? k.slice(0, -1) : `${k}?`];
  if (!entry) return null;
  const [normal, slowed] = entry;
  // A missing speed borrows the other recording; a normal one is slowed down by the player.
  if (slow) return slowed ? { file: slowed, rate: 1 } : normal ? { file: normal, rate: 0.75 } : null;
  return normal ? { file: normal, rate: 1 } : slowed ? { file: slowed, rate: 1 } : null;
}

/** Paths of every recording a unit uses, to keep that unit ready offline. */
export function unitAudio(unitId: number): string[] {
  return (manifest.units[String(unitId)] ?? []).map((f) => `${AUDIO}${f}.mp3`);
}

let player: HTMLAudioElement | null = null;
let pending: (() => void) | null = null; // the onEnd of the recording playing now

/** Stop the tutor mid-sentence. As with the browser voice, the interrupted line still reports its end. */
export function stopSpeaking() {
  if (typeof window === "undefined") return;
  player?.pause();
  const end = pending;
  pending = null;
  window.speechSynthesis?.cancel();
  end?.();
}

/**
 * Say `text` in Spanish, normal or slow. `onEnd` runs when it has finished,
 * or right away if this browser can't speak.
 */
export function speak(text: string, slow = false, onEnd?: () => void) {
  if (typeof window === "undefined") { onEnd?.(); return; }
  stopSpeaking();
  const clip = clipFor(text, slow);
  if (!clip) { browserVoice(text, slow, onEnd); return; }

  // One shared element: once a tap has started it, iPhones let it play again without a tap.
  const a = (player ??= new Audio());
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    if (pending === finish) pending = null;
    onEnd?.();
  };
  const fallBack = () => {
    if (over || pending !== finish) return; // a newer line took over
    over = true;
    pending = null;
    browserVoice(text, slow, onEnd);
  };
  pending = finish;
  a.onended = finish;
  a.onerror = fallBack;
  a.src = `${AUDIO}${clip.file}.mp3`;
  a.playbackRate = clip.rate;
  a.play().catch(fallBack);
}

function browserVoice(text: string, slow: boolean, onEnd?: () => void) {
  if (!("speechSynthesis" in window)) { onEnd?.(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES";
  u.rate = slow ? 0.55 : 0.9;
  if (onEnd) { u.onend = () => onEnd(); u.onerror = () => onEnd(); }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** Compare typed answers loosely: ignore case, accents and punctuation. */
export function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}
