"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Ex } from "@/lib/course";
import { useActiveCourse } from "@/lib/courseStore";
import { cx } from "@/lib/cx";
import type { SpeakVerdict } from "@/lib/engine/speakCheck";
import { listenMessage, scoreSpeech, useListen, type Score } from "@/lib/listen";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speak";
import { judgeSpeech } from "@/lib/speakJudge";
import { LessonStep, toneButton, type Tone } from "./LessonStep";
import { Mic, useMicInView } from "./Mic";
import { AudioButtons, CantSpeakButton, Coach } from "./ui";

const TRIES = 2;

/**
 * A spoken turn in the middle of the practice: say the phrase, with the words
 * in view or (recall) from the English alone. Two tries, then the lesson
 * carries on: hearing can go wrong, so nobody is held up here.
 * `onDone(ok)` when it's said or the tries are used; `onSkip` moves on without counting it.
 */
export function SayIt({ ex, onDone, onSkip, onPaused }: { ex: Extract<Ex, { t: "say" }>; onDone: (ok: boolean) => void; onSkip: () => void; onPaused: () => void }) {
  const { meta } = useActiveCourse();
  const { listen, stop, listening, checking } = useListen();
  const [tries, setTries] = useState(0);
  const [heard, setHeard] = useState<{ score: Score; verdict: SpeakVerdict } | null>(null);
  const [judging, setJudging] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const voice = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = listening || checking || judging;
  const ok = !!heard?.verdict.ok;
  const finished = ok || tries >= TRIES;
  const shown = !ex.recall || heard !== null; // the phrase is hidden until the first answer

  // Read-aloud turns start with Maya saying it, as the other exercises do.
  useEffect(() => {
    if (ex.recall) return;
    const t = setTimeout(() => speak(ex.es), 350);
    return () => clearTimeout(t);
  }, [ex]);
  useEffect(() => () => clearTimeout(voice.current), []);

  const record = async () => {
    clearTimeout(voice.current);
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    const score = scoreSpeech(ex.es, r.alternatives);
    setJudging(true);
    const verdict = await judgeSpeech({ mode: "repeat", target: ex.es, heard: score.heard });
    setJudging(false);
    setHeard({ score, verdict });
    setTries(tries + 1);
    if (verdict.ok) sfx.right(); else sfx.miss();
    // From memory, they haven't heard it yet: after the chime, Maya says it.
    if (ex.recall && verdict.ok) voice.current = setTimeout(() => speak(ex.es), 600);
  };

  const answered = heard && !busy ? heard : null;
  const tone: Tone = !answered ? "idle" : ok ? "right" : "wrong";
  const mic = useMicInView(tone === "wrong");
  const title = ex.recall ? `Say this in ${meta.language}` : "Say it out loud";

  return (
    <LessonStep
      tight
      tone={tone}
      title={ok ? "Great, well said!" : finished ? "Good try! We’ll practice it again tomorrow." : "Not quite yet"}
      detail={answered && (
        <>
          {!ok && <p>{answered.verdict.feedback}</p>}
          <p className="mt-1 text-sm">I heard: <span lang={meta.htmlLang}>“{answered.score.heard}”</span></p>
        </>
      )}
      left={!finished && (
        <>
          <Button variant="secondary" size="xl" disabled={busy} onClick={onSkip}>Skip</Button>
          <CantSpeakButton className="max-sm:px-2 max-sm:text-[13px]" disabled={busy} onPaused={onPaused} />
        </>
      )}
      action={<Button variant={toneButton[tone]} size="xl" className="sm:min-w-40" disabled={!finished || busy} onClick={() => onDone(ok)}>Continue</Button>}
    >
      <Coach say={ok ? "Nice work!" : finished ? "We’ll come back to it." : heard ? "Try once more." : title} kind="maya" mood={ok ? "happy" : tone === "wrong" ? "sad" : listening ? "listen" : "talk"} tone="var(--tint-peach)" />
      <h1 className="sr-only">{title}</h1>
      <div className="mt-4 text-center">
        {shown ? (
          <>
            <p lang={meta.htmlLang} className="font-display text-4xl text-balance text-accent-ink">
              {heard ? heard.score.words.map((w, i) => <span key={i}><span className={cx(!w.heard && !ok && "rounded bg-warning-soft px-1 text-warning underline decoration-wavy")}>{w.word}</span>{" "}</span>) : ex.es}
            </p>
            <p className="mt-3 text-ink-muted">{ex.en}</p>
            <div className="mt-4 flex justify-center"><AudioButtons text={ex.es} /></div>
          </>
        ) : (
          <p className="font-display text-4xl text-balance">{ex.en}</p>
        )}
        {!finished && (
          <>
            <Mic ref={mic} label={title} listening={listening} checking={checking || judging} onStart={() => void record()} onStop={stop} />
            <p className="min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… say it now" : checking || judging ? "Checking what you said…" : problem ?? (tries ? "One more try" : "Tap the mic and say it")}</p>
          </>
        )}
      </div>
    </LessonStep>
  );
}
