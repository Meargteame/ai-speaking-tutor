import { useSyncExternalStore } from "react";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { clipKey } from "@/lib/audioKey";
import { getCourse, type CourseId } from "@/lib/course";
import { activeCourseId, onCourseChange } from "@/lib/courseStore";
import { openLivePlayer, type LivePlayer } from "@/lib/livePlayer";
import { wavOf } from "@/lib/pcm";
import { spokenText } from "@/lib/textNorm";

/*
 * The characters' voices. Course phrases play from recordings made once with
 * Gemini, one voice per character (scripts/make-audio.mjs), so they sound the
 * same on every device and work offline. A line a character has no recording
 * of plays in Maya's voice. Anything not recorded at all (AI replies,
 * translator results, the learner's own name) is spoken live by
 * Gemini in the same voices (/api/speak) or, when it can't, by the browser's
 * own voice.
 *
 * Each course has its own recordings (clips.json for Spanish, clips.<id>.json
 * for the others, in public/audio/<id>/), and speaks in its own language.
 * Only the learner's course's list is downloaded, when the app starts or the
 * course changes; until it arrives, lines play in the browser's voice.
 */

type Lines = Record<string, (string | null)[]>;
/** `clips` is Maya's voice, `cast` the others'. */
type Clips = { voice: string | null; clips: Lines; cast?: Partial<Record<BuddyKind, Lines>>; units: Record<string, string[]> };
const sources: Record<CourseId, () => Promise<{ default: unknown }>> = {
  es: () => import("@/lib/audio/clips.json"),
  fr: () => import("@/lib/audio/clips.fr.json"),
  it: () => import("@/lib/audio/clips.it.json"),
  de: () => import("@/lib/audio/clips.de.json"),
  "pt-br": () => import("@/lib/audio/clips.pt-br.json"),
  ja: () => import("@/lib/audio/clips.ja.json"),
  en: () => import("@/lib/audio/clips.en.json"),
  "pt-pt": () => import("@/lib/audio/clips.pt-pt.json"),
};
const NONE: Clips = { voice: null, clips: {}, units: {} };
const manifests: Partial<Record<CourseId, Clips>> = {};
const loading: Partial<Record<CourseId, Promise<Clips>>> = {};
/** A course's list of recordings, downloaded once. */
function loadManifest(c: CourseId): Promise<Clips> {
  return (loading[c] ??= sources[c]().then(
    (m) => (manifests[c] = m.default as Clips),
    () => { delete loading[c]; return NONE; }, // offline or a failed download: try again next time
  ));
}
const manifestOf = (c: CourseId) => manifests[c] ?? (void loadManifest(c), NONE);
if (typeof window !== "undefined") {
  void loadManifest(activeCourseId());
  onCourseChange(() => void loadManifest(activeCourseId()));
}
const audioDir = (c: CourseId) => `/audio/${c}/`;
/** Keeps the characters apart in the browser's voice too. */
const PITCH: Record<BuddyKind, number> = { maya: 1, pip: 0.7, sunny: 1.4, momo: 1.15 };

function clipFor(text: string, slow: boolean, who: BuddyKind): { file: string; rate: number } | null {
  const k = clipKey(text);
  // Match cards and tapped words drop the question marks: fall back to the question's recording.
  const find = (lines?: Lines) => lines?.[k] ?? lines?.[k.endsWith("?") ? k.slice(0, -1) : `${k}?`];
  const manifest = manifestOf(activeCourseId());
  const entry = find(manifest.cast?.[who]) ?? find(manifest.clips);
  if (!entry) return null;
  const [normal, slowed] = entry;
  // A missing speed borrows the other recording; a normal one is slowed down by the player.
  if (slow) return slowed ? { file: slowed, rate: 1 } : normal ? { file: normal, rate: 0.75 } : null;
  return normal ? { file: normal, rate: 1 } : slowed ? { file: slowed, rate: 1 } : null;
}

/** Paths of every recording a unit of the current course uses, to keep that unit ready offline. */
export async function unitAudio(unitId: number): Promise<string[]> {
  const c = activeCourseId();
  return ((await loadManifest(c)).units[String(unitId)] ?? []).map((f) => `${audioDir(c)}${f}.mp3`);
}

/* Who can be heard right now, so the character on screen moves their mouth with the sound. */
let talker: BuddyKind | null = null;
let turn = 0; // the newest line: an older one ending late mustn't change who is talking
const talkerListeners = new Set<() => void>();
function setTalker(who: BuddyKind | null) {
  if (who === talker) return;
  talker = who;
  for (const f of talkerListeners) f();
}
const onTalker = (f: () => void) => { talkerListeners.add(f); return () => { talkerListeners.delete(f); }; };
/** Whether this character's voice is sounding now: not while a line is still on its way. */
export const useIsTalking = (who: BuddyKind) => useSyncExternalStore(onTalker, () => talker === who, () => false);

let player: HTMLAudioElement | null = null;
let pending: (() => void) | null = null; // the onEnd of the line playing (or on its way) now

/** When Gemini can't speak (today's allowance is used, or it's down), the browser's voice takes over until this time. */
let restUntil = 0;
const REST_MS = 5 * 60_000;
let asking: AbortController | null = null; // the line on its way
let live: LivePlayer | null = null; // the line playing while it arrives
/** The last lines Gemini spoke, newest last, so hearing one again is instant. */
const spoken = new Map<string, string>();
const KEEP = 20;
/** A hundredth of a second of silence. */
const SILENCE = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";

/**
 * Have Gemini say a line, through our server. `now` plays it while it arrives.
 * Resolves to the whole line's playable address, or null if it can't.
 */
async function askServer(line: string, now: LivePlayer | null): Promise<string | null> {
  const mine = (asking = new AbortController());
  const giveUp = setTimeout(() => { restUntil = Date.now() + REST_MS; mine.abort(); }, 10_000); // no sound yet
  try {
    const res = await fetch("/api/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: line, signal: mine.signal });
    clearTimeout(giveUp);
    if (res.status === 429 || res.status >= 500) restUntil = Date.now() + REST_MS;
    if (!res.ok || !res.body) return null;
    const pieces: Uint8Array[] = [];
    const reader = res.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      pieces.push(value);
      now?.add(value);
    }
    const src = URL.createObjectURL(new Blob([wavOf(pieces)], { type: "audio/wav" }));
    spoken.set(line, src);
    for (const [old, oldSrc] of spoken) {
      if (spoken.size <= KEEP) break;
      spoken.delete(old);
      URL.revokeObjectURL(oldSrc);
    }
    return src;
  } catch {
    return null; // offline, too slow, cut off, or another line took over
  } finally {
    clearTimeout(giveUp);
    now?.end();
  }
}

/** Stop the tutor mid-sentence. As with the browser voice, the interrupted line still reports its end. */
export function stopSpeaking() {
  if (typeof window === "undefined") return;
  turn++;
  setTalker(null);
  asking?.abort();
  asking = null;
  live?.stop();
  live = null;
  player?.pause();
  const end = pending;
  pending = null;
  window.speechSynthesis?.cancel();
  end?.();
}

/** Say `text` in Maya's voice. */
export const speak = (text: string, slow = false, onEnd?: () => void) => speakAs("maya", text, slow, onEnd);

/** Say `text` in another language than the course's (the translator), in Maya's voice. */
export function speakIn(locale: string, text: string, slow = false) {
  if (typeof window === "undefined") return;
  stopSpeaking();
  say({ who: "maya", text, slow, locale, clip: null, askGemini: true });
}

/**
 * Say `text` in the course's language in a character's voice, normal or slow. `onEnd` runs
 * when it has finished, or right away if this browser can't speak. `faster` speeds the
 * playback up (1.2 is a fifth faster).
 */
export function speakAs(who: BuddyKind, text: string, slow = false, onEnd?: () => void, faster = 1) {
  if (typeof window === "undefined") { onEnd?.(); return; }
  stopSpeaking();
  const c = activeCourseId();
  // Until the course's list of recordings is here we can't tell what is recorded, so don't pay Gemini to say it again.
  say({ who, text, slow, locale: getCourse(c).meta.locale, clip: clipFor(text, slow, who), askGemini: !!manifests[c], onEnd, faster });
}

type Line = { who: BuddyKind; text: string; slow: boolean; locale: string; clip: { file: string; rate: number } | null; /** Gemini may say it if there's no recording. */ askGemini: boolean; onEnd?: () => void; faster?: number };

/** Play a line's recording, or have Gemini say it, or else the browser. */
function say({ who, text, slow, locale, clip, askGemini, onEnd, faster = 1 }: Line) {
  // One shared element: once a tap has started it, iPhones let it play again without a tap.
  const a = (player ??= new Audio());
  const mine = ++turn;
  const heard = (on: boolean) => { if (mine === turn) setTalker(on ? who : null); };
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    heard(false);
    if (pending === finish) pending = null;
    onEnd?.();
  };
  const fallBack = () => {
    if (over || pending !== finish) return; // a newer line took over
    over = true;
    pending = null;
    heard(false);
    browserVoice(who, text, slow, locale, heard, onEnd, faster);
  };
  const play = (src: string, rate = 1) => {
    a.onended = finish;
    a.onerror = fallBack;
    a.onplaying = () => { if (!over) heard(true); };
    a.onpause = () => heard(false);
    a.src = src;
    a.playbackRate = rate * faster;
    a.play().catch(fallBack);
  };
  pending = finish;

  if (clip) { play(`${audioDir(activeCourseId())}${clip.file}.mp3`, clip.rate); return; }
  const line = JSON.stringify({ text, lang: locale, who, slow });
  const again = spoken.get(line);
  if (again) { play(again); return; }
  if (!askGemini || !navigator.onLine || Date.now() < restUntil) { fallBack(); return; }
  // The answer takes a moment. Play silence meanwhile, inside the tap, or an iPhone won't let the line play when it comes.
  a.onended = a.onerror = a.onplaying = a.onpause = null;
  a.src = SILENCE;
  a.play().catch(() => {});
  // Speeding it up needs the finished line: only the shared element can do that without raising the pitch.
  const now = (live = faster === 1 ? openLivePlayer(finish, () => heard(true)) : null);
  void askServer(line, now).then((src) => { if (over || now?.started()) return; if (src) play(src); else fallBack(); });
}

function browserVoice(who: BuddyKind, text: string, slow: boolean, locale: string, heard: (on: boolean) => void, onEnd?: () => void, faster = 1) {
  if (!("speechSynthesis" in window)) { onEnd?.(); return; }
  const u = new SpeechSynthesisUtterance(spokenText(text, locale)); // Japanese is written in romaji: the voice reads kana
  u.lang = locale;
  u.rate = (slow ? 0.55 : 0.9) * faster;
  u.pitch = PITCH[who];
  u.onstart = () => heard(true);
  u.onend = u.onerror = () => { heard(false); onEnd?.(); };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export { norm } from "@/lib/textNorm";
