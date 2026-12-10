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
  /** A right answer: one bright note. */
  right: () => { tone(784, 0, 0.14); tone(1175, 0.09, 0.2); },
  /** A miss: a soft low note, never harsh. */
  miss: () => tone(262, 0, 0.22, "triangle", 0.1),
  /** Lesson done: a quick rising run. */
  win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22)); },
  /** Checkpoint passed: a longer fanfare. */
  fanfare: () => { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.3, "triangle", 0.13)); },
};
