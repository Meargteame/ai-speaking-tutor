"use client";

import { useEffect, useSyncExternalStore } from "react";
import { speechEngine } from "@/lib/listen";

/*
 * How loud the microphone hears the learner right now, for a volume indicator.
 * Our own recorder reports it (record.ts). The browser's recogniser gives no
 * access to the sound, so there we listen alongside it with a stream of our
 * own, on computers only: phones can't reliably share the microphone.
 * null means there are no readings, and then no indicator is shown.
 */

let level: number | null = null;
const listeners = new Set<() => void>();

const publish = (v: number | null) => { level = v; listeners.forEach((l) => l()); };

/** A new loudness reading (RMS of the samples). Rises at once, falls gently. */
export function reportMicLevel(rms: number) {
  const now = Math.max(0, Math.min(1, (20 * Math.log10(rms || 1e-5) + 55) / 45));
  publish(Math.max(now, (level ?? 0) * 0.75));
}

export const clearMicLevel = () => publish(null);

const phone = () => /android|iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

/** Measure the microphone until the returned function is called. */
function watchMic() {
  let done = false;
  let stop = () => {};
  void navigator.mediaDevices?.getUserMedia({ audio: true }).then((stream) => {
    const release = () => { stream.getTracks().forEach((t) => t.stop()); };
    if (done) { release(); return; }
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    void ctx.resume().catch(() => {});
    const buf = new Float32Array(analyser.fftSize);
    const tick = setInterval(() => {
      analyser.getFloatTimeDomainData(buf);
      const rms = Math.sqrt(buf.reduce((sum, v) => sum + v * v, 0) / buf.length);
      if (rms > 0) reportMicLevel(rms);
    }, 50);
    stop = () => { clearInterval(tick); release(); void ctx.close().catch(() => {}); };
  }).catch(() => {}); // blocked: the recogniser says so itself
  return () => { done = true; stop(); clearMicLevel(); };
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };

/** The level, 0 to 1, while the component is on screen. Mount it only while listening. */
export function useMicLevel() {
  useEffect(() => (speechEngine() === "browser" && !phone() ? watchMic() : undefined), []);
  return useSyncExternalStore(subscribe, () => level, () => null);
}
