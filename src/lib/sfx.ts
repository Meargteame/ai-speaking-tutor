"use client";

import { getSounds } from "@/lib/progressStore";

/*
 * Tiny sound effects made with the browser's own audio (no files, no network).
 * They only play after a tap, and only if "Sound effects" is on in Settings.
 */
let ctx: AudioContext | null = null;

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", gain = 0.12) {
  if (typeof window === "undefined" || !getSounds()) return;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = ctx ?? new AC();
  const t = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  /** A right answer: a fast upward sparkle that lands on a ringing high note. */
  right: () => {
    [784, 988, 1175].forEach((f, i) => tone(f, i * 0.055, 0.12, "triangle", 0.13));
    tone(1568, 0.165, 0.45, "triangle", 0.15);
    tone(3136, 0.165, 0.3, "sine", 0.04); // an octave up, for the bell-like shine
    tone(2349, 0.24, 0.35, "sine", 0.05);
  },
  /** A miss: two falling "uh-oh" notes, high and loud enough for laptop and phone speakers. */
  miss: () => {
    tone(440, 0, 0.18, "triangle", 0.28);
    tone(311, 0.15, 0.38, "triangle", 0.3);
    tone(622, 0.15, 0.25, "sine", 0.08); // an octave up, so small speakers carry it
  },
  /** Lesson done: a quick rising run. */
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22)); },
  /** Checkpoint passed: a longer fanfare. */
  fanfare: () => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.3, "triangle", 0.13)); },
};
