"use client";

import { clearMicLevel, reportMicLevel } from "@/lib/micLevel";

/*
 * Record one spoken answer from the microphone. Used when the browser can't
 * recognise speech itself (see listen.ts): the recording goes to our server
 * to be transcribed.
 *
 * Recording stops by itself a moment after the learner stops talking, or when
 * stop() is called. The result is the browser's own recording (for playback)
 * and, where the browser can decode it, a 16 kHz mono WAV copy (small, and
 * accepted by every speech service) and the loudness shape for drawing a
 * waveform.
 */

/** `peaks`: loudness in 0..1 across the recording, for drawing it. */
export type Recording = { audio: Blob; wav: Blob | null; peaks: number[] | null; seconds: number };
export type RecordResult = { ok: true; rec: Recording } | { ok: false; reason: "unsupported" | "blocked" | "silence" | "other" };
/** `stop()` ends the answer and keeps it; `cancel()` throws it away (e.g. on leaving the screen). */
export type Recorder = { done: Promise<RecordResult>; stop: () => void; cancel: () => void };

type Ctx = typeof AudioContext;
const audioContextClass = (): Ctx | null =>
  typeof window === "undefined" ? null : (window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctx }).webkitAudioContext ?? null);

/** True when this browser can record from the microphone. */
export function canRecord() {
  return typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder !== "undefined" && audioContextClass() !== null;
}

const QUIET_MS = 1500; // stop this long after the learner goes quiet (beginners pause mid-sentence)
const WAIT_MS = 7000; // give up if nothing is said
const MAX_MS = 15000; // longest answer we record
const DEAF_MS = 6000; // when we can't measure loudness at all, record this long (or until stopped)
const MIN_LEVEL = 0.02; // loudness (RMS) that counts as speech, at the least
const SPEECH_TICKS = 3; // ~150 ms of loudness before we believe it's speech, not a tap or a click
const RATE = 16000;
const PEAKS = 48; // bars in a drawn waveform

/**
 * Start recording now. Call it straight from the tap, before any await: iOS
 * only lets audio start inside the tap itself.
 */
export function startRecording(): Recorder {
  const C = audioContextClass();
  let ctx: AudioContext | null = null;
  try { ctx = C ? new C() : null; } catch { ctx = null; }
  let requested = false; // stop() or cancel() was called
  let manual = false; // stop(): the learner says they're done
  let cancelled = false; // cancel(): discard the recording
  let requestStop = () => {};
  const close = () => { void ctx?.close().catch(() => {}); };

  const done = (async (): Promise<RecordResult> => {
    if (!ctx || !canRecord()) { close(); return { ok: false, reason: "unsupported" }; }
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) {
      close();
      const name = e instanceof DOMException ? e.name : "";
      return { ok: false, reason: ["NotAllowedError", "SecurityError", "NotFoundError", "NotReadableError"].includes(name) ? "blocked" : "other" };
    }
    const release = () => { stream.getTracks().forEach((t) => t.stop()); };
    if (requested) { release(); close(); return { ok: false, reason: "silence" }; }
    void ctx.resume().catch(() => {});

    const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"].find((t) => MediaRecorder.isTypeSupported?.(t));
    let rec: MediaRecorder;
    try { rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined); } catch { release(); close(); return { ok: false, reason: "unsupported" }; }
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    const stopped = new Promise<void>((resolve) => { rec.onstop = () => resolve(); });

    // Watch the loudness to tell when the learner starts and stops talking.
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    const t0 = performance.now();
    let live = false; // any sound reaches the analyser (not if iOS keeps the audio context asleep)
    let floor = 0.01; // background noise, learned before the learner speaks
    let loudTicks = 0;
    let heard = false;
    let lastLoud = t0;
    const tick = setInterval(() => {
      analyser.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      const now = performance.now();
      const elapsed = now - t0;
      if (rms > 0) live = true;
      if (live) reportMicLevel(rms);
      if (!live && elapsed > 1000) {
        // Can't measure loudness here: record a fixed time, or until the learner taps stop.
        if (elapsed > DEAF_MS) requestStop();
        return;
      }
      if (rms > Math.max(MIN_LEVEL, floor * 3)) {
        loudTicks++;
        lastLoud = now;
        if (loudTicks >= SPEECH_TICKS) heard = true;
      } else {
        loudTicks = 0;
        if (!heard) floor = Math.min(0.05, floor * 0.9 + rms * 0.1);
      }
      if ((heard && now - lastLoud > QUIET_MS) || (!heard && elapsed > WAIT_MS) || elapsed > MAX_MS) requestStop();
    }, 50);

    requestStop = () => {
      clearInterval(tick);
      clearMicLevel();
      if (rec.state !== "inactive") rec.stop();
    };
    rec.start();
    if (requested) requestStop();
    await stopped;
    release();
    const seconds = (performance.now() - t0) / 1000;
    const audio = new Blob(chunks, { type: rec.mimeType || type || "audio/webm" });
    // Nothing loud enough to be speech. Still checked: a manual stop (the learner may speak
    // softly), and a recording we couldn't measure.
    const maybeSpeech = heard || !live || (manual && seconds > 0.5);
    if (cancelled || !maybeSpeech || audio.size === 0) { close(); return { ok: false, reason: "silence" }; }
    // Without a decoded copy, the server gets the original recording and there's no waveform.
    const decoded = await audio.arrayBuffer().then((b) => ctx.decodeAudioData(b)).catch(() => null);
    close();
    const mono = decoded ? downmix(decoded) : null;
    const wav = decoded && mono ? encodeWav(resample(mono, decoded.sampleRate, RATE), RATE) : null;
    return { ok: true, rec: { audio, wav, peaks: mono ? peaksOf(mono, PEAKS) : null, seconds } };
  })();

  return {
    done,
    stop: () => { requested = true; manual = true; requestStop(); },
    cancel: () => { requested = true; cancelled = true; requestStop(); },
  };
}

/** The loudest moment in each of `n` slices, scaled so the loudest slice is 1. */
function peaksOf(data: Float32Array, n: number): number[] {
  const size = Math.max(1, Math.floor(data.length / n));
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    let max = 0;
    for (let j = i * size; j < Math.min(data.length, (i + 1) * size); j++) max = Math.max(max, Math.abs(data[j]));
    out.push(max);
  }
  const top = Math.max(...out, 1e-4);
  return out.map((v) => v / top);
}

function downmix(b: AudioBuffer): Float32Array {
  if (b.numberOfChannels === 1) return b.getChannelData(0);
  const out = new Float32Array(b.length);
  for (let c = 0; c < b.numberOfChannels; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < d.length; i++) out[i] += d[i] / b.numberOfChannels;
  }
  return out;
}

/** Simple resampling: average the source samples behind each output sample (enough for speech). */
function resample(data: Float32Array, from: number, to: number): Float32Array {
  if (from === to) return data;
  const ratio = from / to;
  const out = new Float32Array(Math.floor(data.length / ratio));
  for (let i = 0; i < out.length; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(data.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    for (let j = start; j < end; j++) sum += data[j];
    out[i] = end > start ? sum / (end - start) : data[start] ?? 0;
  }
  return out;
}

function encodeWav(samples: Float32Array, rate: number): Blob {
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const text = (at: number, s: string) => { for (let i = 0; i < s.length; i++) view.setUint8(at + i, s.charCodeAt(i)); };
  text(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true); // format chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // mono
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true); // bytes per second
  view.setUint16(32, 2, true); // bytes per sample
  view.setUint16(34, 16, true); // bits per sample
  text(36, "data");
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([view.buffer], { type: "audio/wav" });
}
