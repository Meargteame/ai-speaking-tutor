import { onIOS } from "@/lib/onIOS";
import { PCM_RATE, sampleReader } from "@/lib/pcm";

/*
 * Plays a line while Gemini is still making the rest of it. Not on iPhones and
 * iPads: there the ringer switch silences this kind of sound, so they play the
 * finished line instead (speak.ts).
 */

const LEAD = 0.25; // seconds of speech in hand before we start, so small delays aren't heard

let ctx: AudioContext | null = null;

export type LivePlayer = { add: (piece: Uint8Array) => void; /** No more is coming. */ end: () => void; stop: () => void; /** It is speaking, and will report the end itself. */ started: () => boolean };

/** Call it inside the tap. `onStart` runs when the sound begins. Null where a line can't be played this way. */
export function openLivePlayer(onEnd: () => void, onStart?: () => void): LivePlayer | null {
  if (typeof AudioContext === "undefined" || onIOS()) return null;
  try { ctx ??= new AudioContext({ sampleRate: PCM_RATE }); } catch { return null; }
  const c = ctx;
  void c.resume().catch(() => {});
  const read = sampleReader();
  const playing = new Set<AudioBufferSourceNode>();
  let waiting: Float32Array<ArrayBuffer>[] = [];
  let held = 0; // samples in `waiting`
  let started = false, ended = false, stopped = false;
  let next = 0; // when the next piece should start
  const check = () => { if (ended && !stopped && started && playing.size === 0) { stopped = true; onEnd(); } };
  const flush = () => {
    // Without a tap the browser may keep us silent: then speak.ts plays the finished line its own way.
    if (stopped || !held || (!started && c.state !== "running")) return;
    const buffer = c.createBuffer(1, held, PCM_RATE);
    let at = 0;
    for (const w of waiting) { buffer.copyToChannel(w, 0, at); at += w.length; }
    waiting = [];
    held = 0;
    const node = c.createBufferSource();
    node.buffer = buffer;
    node.connect(c.destination);
    node.onended = () => { playing.delete(node); check(); };
    next = Math.max(next, c.currentTime + 0.03);
    node.start(next);
    next += buffer.duration;
    playing.add(node);
    if (!started) { started = true; onStart?.(); }
  };
  return {
    add: (piece) => {
      const s = read(piece);
      if (stopped || !s.length) return;
      waiting.push(s);
      held += s.length;
      if (started || held >= LEAD * PCM_RATE) flush();
    },
    end: () => { flush(); ended = true; check(); },
    stop: () => { stopped = true; for (const n of playing) n.stop(); playing.clear(); },
    started: () => started,
  };
}
