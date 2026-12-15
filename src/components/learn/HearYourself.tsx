"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { listenMessage } from "@/lib/listen";
import { canRecord, startRecording, type Recorder } from "@/lib/record";
import { speak, stopSpeaking } from "@/lib/speak";
import { panel } from "./ui";

type Take = { url: string; peaks: number[] | null };
type Playing = "maya" | "you" | null;

const noop = () => () => {};
const btn = "inline-flex h-11 items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-3.5 text-[15px] font-bold text-accent-ink shadow-[0_3px_0_var(--color-line)] transition-[transform,box-shadow] duration-fast hover:bg-primary-soft active:translate-y-[3px] active:shadow-none disabled:opacity-50";

/**
 * Record and compare: record yourself saying the phrase, then play Maya and
 * yourself back to back. No score and no limit on tries; the recording stays
 * on this device. `onBusy` reports while recording, so the scored mic can
 * wait (they can't share the microphone).
 */
export function HearYourself({ text, disabled, onBusy }: { text: string; disabled?: boolean; onBusy?: (recording: boolean) => void }) {
  const can = useSyncExternalStore(noop, canRecord, () => false);
  const [recording, setRecording] = useState(false);
  const [playing, setPlaying] = useState<Playing>(null);
  const [take, setTake] = useState<Take | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const recorder = useRef<Recorder | null>(null);
  const player = useRef<HTMLAudioElement | null>(null); // stops by itself when this panel goes away
  const turn = useRef(0); // a new play or record cancels the callbacks of the one before
  const youTurn = useRef(0);

  useEffect(() => { onBusy?.(recording); }, [recording, onBusy]);
  useEffect(() => () => { if (take) URL.revokeObjectURL(take.url); }, [take]);
  useEffect(() => () => {
    recorder.current?.cancel();
    stopSpeaking();
  }, []);

  if (!can) return null;

  const stopPlaying = () => {
    turn.current++;
    player.current?.pause();
    stopSpeaking();
    setPlaying(null);
  };

  const record = async () => {
    stopPlaying();
    setProblem(null);
    const r = startRecording();
    recorder.current = r;
    setRecording(true);
    const got = await r.done;
    recorder.current = null;
    setRecording(false);
    if (!got.ok) { setProblem(got.reason === "silence" ? "I didn’t hear anything. Tap record and say the phrase." : listenMessage[got.reason]); return; }
    setTake({ url: URL.createObjectURL(got.rec.audio), peaks: got.rec.peaks });
  };

  const playYou = (mine = ++turn.current) => {
    const a = player.current;
    if (!a) return;
    youTurn.current = mine;
    a.currentTime = 0;
    setPlaying("you");
    void a.play().catch(() => { if (turn.current === mine) setPlaying(null); });
  };

  const playMaya = (then?: () => void) => {
    const mine = ++turn.current;
    setPlaying("maya");
    speak(text, false, () => { if (turn.current !== mine) return; setPlaying(null); then?.(); });
    return mine;
  };

  const playBoth = () => {
    stopPlaying();
    // Start (silently) and pause the recording inside the tap, so iPhones let it play later, after Maya.
    const a = player.current;
    let unlocked: Promise<void> = Promise.resolve();
    if (a) {
      a.muted = true;
      unlocked = a.play().then(() => a.pause()).catch(() => {}).finally(() => { a.muted = false; });
    }
    const mine: number = playMaya(() => { void unlocked.then(() => playYou(mine)); });
  };

  const busy = disabled || recording;
  return (
    <section className={cx(panel, "mt-4")} aria-labelledby="hear-yourself">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 id="hear-yourself" className="font-display text-xl">Hear yourself</h2>
        <p className="text-sm text-ink-muted">No score. Record as often as you like; it stays on this device.</p>
      </div>
      {take?.peaks && (
        <div className="mt-4 flex items-center gap-3">
          <span className="w-10 shrink-0 text-sm font-bold text-ink-muted">You</span>
          <div aria-hidden="true" className="flex h-12 min-w-0 flex-1 items-center gap-[2px]">
            {take.peaks.map((p, i) => (
              <span key={i} className={cx("min-w-[2px] flex-1 rounded-full transition-colors", playing === "you" ? "bg-primary" : "bg-primary/60")} style={{ height: `${Math.max(8, p * 100)}%` }} />
            ))}
          </div>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {recording ? (
          <button type="button" onClick={() => recorder.current?.stop()} className={cx(btn, "animate-pulse")}>
            <Icon name="stop" size={16} /> Stop
          </button>
        ) : (
          <button type="button" onClick={() => { void record(); }} disabled={busy} className={btn}>
            <Icon name="mic" size={16} /> {take ? "Record again" : "Record yourself"}
          </button>
        )}
        {take && (
          <>
            <button type="button" onClick={() => { const was = playing; stopPlaying(); if (was !== "maya") playMaya(); }} disabled={busy} aria-pressed={playing === "maya"} className={btn}>
              <Icon name="play" size={16} /> Maya
            </button>
            <button type="button" onClick={() => { const was = playing; stopPlaying(); if (was !== "you") playYou(); }} disabled={busy} aria-pressed={playing === "you"} className={btn}>
              <Icon name="play" size={16} /> You
            </button>
            <button type="button" onClick={playBoth} disabled={busy} className={btn}>
              <Icon name="replay" size={16} /> Maya, then you
            </button>
          </>
        )}
      </div>
      <p className="mt-2 min-h-6 text-sm text-ink-muted" aria-live="polite">
        {recording ? `Recording… say “${text}”` : problem ?? (take ? "Listen to Maya, then to yourself. What sounds different?" : "")}
      </p>
      {take && <audio ref={player} src={take.url} preload="auto" onEnded={() => { if (turn.current === youTurn.current) setPlaying(null); }} />}
    </section>
  );
}
