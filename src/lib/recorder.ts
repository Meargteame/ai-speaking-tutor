"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Records the learner's voice in the browser so they can hear themselves next
 * to the model. Nothing is uploaded: the audio lives in memory until the page
 * closes. If the microphone or MediaRecorder isn't available, start() quietly
 * does nothing and the drill still works without playback.
 */
export function useRecorder() {
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const chunks = useRef<Blob[]>([]);
  const urls = useRef<string[]>([]);
  const last = useRef<Blob | null>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    urls.current.forEach((u) => URL.revokeObjectURL(u));
  }, []);

  const start = useCallback(async () => {
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) { setSupported(false); return; }
    try {
      stream.current ??= await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks.current = [];
      const r = new MediaRecorder(stream.current);
      r.ondataavailable = (e) => { if (e.data.size) chunks.current.push(e.data); };
      rec.current = r;
      r.start();
    } catch { setSupported(false); }
  }, []);

  /** Stops and returns a playable URL for what was recorded, or null. */
  const stop = useCallback((): Promise<string | null> => new Promise((resolve) => {
    const r = rec.current;
    if (!r || r.state === "inactive") { resolve(null); return; }
    r.onstop = () => {
      if (!chunks.current.length) { resolve(null); return; }
      last.current = new Blob(chunks.current, { type: r.mimeType || "audio/webm" });
      const url = URL.createObjectURL(last.current);
      urls.current.push(url);
      resolve(url);
    };
    r.stop();
  }), []);

  /** The most recent recording, for scoring. */
  const blob = useCallback(() => last.current, []);
  return { start, stop, blob, supported };
}
