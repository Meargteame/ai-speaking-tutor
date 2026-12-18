"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { listenMessage } from "@/lib/listen";
import { canRecord, startRecording, type Recorder } from "@/lib/record";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { speakAs, stopSpeaking } from "@/lib/speak";

type Take = { url: string; peaks: number[] | null };
type Playing = "model" | "you" | null;

const noop = () => () => {};
const btn = "inline-flex h-11 items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-3.5 text-[15px] font-bold text-accent-ink shadow-[3px_3px_0_var(--color-line)] transition-[translate,box-shadow] duration-fast enabled:hover:translate-x-[1.5px] enabled:hover:translate-y-[1.5px] enabled:hover:shadow-[1.5px_1.5px_0_var(--color-line)] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:opacity-50";

/**
 * Record and compare: record yourself saying the phrase, then play the
 * character (`who`) and yourself back to back. No score and no limit on tries; the recording stays
 * on this device. `onBusy` reports while recording, so the scored mic can
 * wait (they can't share the microphone).
 */
export function HearYourself({ text, who, name, disabled, onBusy }: { text: string; who: BuddyKind; name: string; disabled?: boolean; onBusy?: (recording: boolean) => void }) {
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

  const playModel = (then?: () => void) => {
    const mine = ++turn.current;
    setPlaying("model");
    speakAs(who, text, false, () => { if (turn.current !== mine) return; setPlaying(null); then?.(); });
    return mine;
  };

  const playBoth = () => {
    stopPlaying();
    // Start (silently) and pause the recording inside the tap, so iPhones let it play later, after the character.
    const a = player.current;
    let unlocked: Promise<void> = Promise.resolve();
    if (a) {
      a.muted = true;
      unlocked = a.play().then(() => a.pause()).catch(() => {}).finally(() => { a.muted = false; });
    }
    const mine: number = playModel(() => { void unlocked.then(() => playYou(mine)); });
  };

  const busy = disabled || recording;
  return (
    <section className="mt-3" aria-label="Hear yourself">
      <div className="flex flex-wrap justify-center gap-2">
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
            <button type="button" onClick={() => { const was = playing; stopPlaying(); if (was !== "model") playModel(); }} disabled={busy} aria-pressed={playing === "model"} className={btn}>
              <Icon name="play" size={16} /> {name}
            </button>
            <button type="button" onClick={() => { const was = playing; stopPlaying(); if (was !== "you") playYou(); }} disabled={busy} aria-pressed={playing === "you"} className={btn}>
              <Icon name="play" size={16} /> You
              {take.peaks && (
                <span aria-hidden="true" className="flex h-6 w-16 items-center gap-px max-sm:hidden">
                  {take.peaks.filter((_, i) => i % 3 === 0).map((p, i) => (
                    <span key={i} className={cx("min-w-px flex-1 rounded-full transition-colors", playing === "you" ? "bg-primary" : "bg-primary/60")} style={{ height: `${Math.max(12, p * 100)}%` }} />
                  ))}
                </span>
              )}
            </button>
            <button type="button" onClick={playBoth} disabled={busy} className={btn}>
              <Icon name="replay" size={16} /> {name}, then you
            </button>
          </>
        )}
      </div>
      <p className="mt-2 min-h-5 text-center text-sm text-ink-muted" aria-live="polite">
        {recording ? `Recording… say “${text}”` : problem ?? (take ? `Listen to ${name}, then to yourself. What sounds different?` : "Just for you: no score, and it stays on this device.")}
      </p>
      {take && <audio ref={player} src={take.url} preload="auto" onEnded={() => { if (turn.current === youTurn.current) setPlaying(null); }} />}
    </section>
  );
}
