"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { castRoles, Cast, usePreloadCast, type CastMood } from "@/components/buddy/Cast";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Ex, Pair } from "@/lib/course";
import { secondTry, shaky, speakerOf, type Ask, type LessonContent } from "@/lib/course";
import { useActiveCourse } from "@/lib/courseStore";
import { speak, speakAs } from "@/lib/speak";
import { GUEST_LESSON_LIMIT, completeLesson, recordSpeaking, useCourse, wholeMinutes } from "@/lib/progressStore";
import { usePracticeClock } from "@/lib/practiceClock";
import { useAccount } from "@/lib/account";
import { listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import { judgeSpeech } from "@/lib/speakJudge";
import type { SpeakVerdict } from "@/lib/engine/speakCheck";
import { pauseSpeaking, useSpeakingPause } from "@/lib/speakingPause";
import { useOnline } from "@/lib/online";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { pageClass } from "@/components/layout/AppNav";
import { explain } from "@/lib/explain";
import { Build, CheckCtx, Choose, Gap, Listen, Match, Pick, type CheckReg } from "./exercises";
import { ReminderOffer, SignUpWall } from "./gates";
import { useReminder } from "@/lib/reminders";
import { HearYourself } from "./HearYourself";
import { LessonStep, LessonTop, toneButton, type Tone } from "./LessonStep";
import { AudioButtons, CantSpeakButton, Coach, SpeakingPaused, panel } from "./ui";

/** How much of the progress bar each step fills: warm-up, practise, speak. */
const SHARE = [10, 70, 20];
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

/**
 * One lesson: warm-up, practise, speak, wrap-up. You speak in every lesson.
 * /lesson is the next one on the path; /lesson?unit=2&lesson=3 does a learnt
 * one again. The address is read in the browser, inside Suspense.
 */
export function LessonScreen() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-ink-muted">Loading your lesson…</p>}>
      <FromAddress />
    </Suspense>
  );
}

function FromAddress() {
  const params = useSearchParams();
  const unit = Number(params.get("unit"));
  const lesson = Number(params.get("lesson"));
  // Keyed, so moving from one lesson to another starts it from the beginning.
  return <Lesson key={`${unit}-${lesson}`} unit={unit} lesson={lesson} />;
}

function Lesson({ unit, lesson }: { unit: number; lesson: number }) {
  usePreloadCast();
  const { units, current, guestLessons } = useCourse();
  const course = useActiveCourse();
  const { signedIn, pending } = useAccount();
  const liveIdx = Math.min(current?.lessonsDone ?? 0, (current?.lessons.length ?? 1) - 1);
  const [locked, setLocked] = useState<{ unit: number; idx: number } | null>(null);
  // A lesson to do again: only one the learner has finished, otherwise the next one opens.
  const asked = units.find((u) => u.id === unit);
  const replay = asked && Number.isInteger(lesson) && lesson >= 1 && lesson <= asked.lessonsDone ? asked : undefined;
  const unitId = locked?.unit ?? replay?.id ?? current?.id ?? 1;
  const idx = locked?.idx ?? (replay ? lesson - 1 : liveIdx);
  const inUnit = units.find((u) => u.id === unitId);
  const title = inUnit?.lessons[idx] ?? "Lesson";
  const c = course.lessonContent(unitId, idx);
  const hasWarm = c.warmUp.length > 0;
  const [stepRaw, setStep] = useState(0);
  const step = stepRaw === 0 && !hasWarm ? 1 : stepRaw; // the very first lesson has nothing to warm up
  const [sub, setSub] = useState(0);        // 0..1 progress inside the step
  const [missed, setMissed] = useState<string[]>([]);
  // Next keeps this page alive (hidden) after you leave it. Once a lesson is finished,
  // start fresh next time so the following lesson opens instead of this wrap-up.
  const finishedRef = useRef(false);
  useEffect(() => { finishedRef.current = step === 3; }, [step]);
  useLayoutEffect(() => () => {
    if (!finishedRef.current) return;
    setLocked(null); setStep(0); setSub(0); setMissed([]);
  }, []);
  // From the first thing done in the practice, this stays the lesson, whatever else syncs.
  const lock = () => { if (step >= 1 && !locked) setLocked({ unit: unitId, idx }); };
  const next = () => { lock(); setSub(0); setStep(Math.min(3, step + 1)); };
  const share = hasWarm ? SHARE : [0, ...SHARE.slice(1)];
  const progress = (sum(share.slice(0, step)) + sub * (share[step] ?? 0)) / sum(share);

  // Guests get a few lessons; after that we ask them to make an account.
  const gated = !pending && !signedIn && guestLessons >= GUEST_LESSON_LIMIT && step < 3;
  const allDone = !current && !replay;
  const clock = usePracticeClock(!allDone && !pending && !gated && step < 3);

  if (step === 3 && !allDone) {
    // After a replay there's no "next" to name: the path carries on where it was.
    const then = replay ? null : inUnit?.lessons[idx + 1] ? `Next: ${inUnit.lessons[idx + 1]}` : "Next: the unit checkpoint";
    return <WrapUp c={c} missed={missed} unitId={unitId} idx={idx} title={title} then={then} takeMinutes={clock.take} />;
  }

  const blocked = allDone || pending || gated;
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <LessonTop exit="/course" title={title} progress={progress} />
      {blocked ? (
        <div className={cx(pageClass, "min-h-0 flex-1 overflow-y-auto py-4 sm:py-6")}>
          <div className="mx-auto w-full max-w-[720px]">
            {allDone ? (
              <section className={cx(panel, "text-center")}>
                <h1 className="font-display text-3xl">You’ve finished every lesson</h1>
                <p className="mt-2 text-ink-muted">Keep your phrases fresh with a review.</p>
                <Link href="/review" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Review phrases</Link>
              </section>
            ) : pending ? (
              <p className="text-center text-ink-muted" aria-live="polite">Loading your lesson…</p>
            ) : (
              <SignUpWall />
            )}
          </div>
        </div>
      ) : (
        <>
          {step === 0 && <WarmUp c={c} onProgress={setSub} onDone={next} />}
          {step === 1 && <Practise key={course.meta.id} c={c} unitId={unitId} idx={idx} onProgress={(n) => { lock(); setSub(n); }} onMissed={setMissed} onDone={next} />}
          {step === 2 && <Speak c={c} onProgress={setSub} onDone={next} />}
        </>
      )}
    </div>
  );
}

function WarmUp({ c, onProgress, onDone }: { c: LessonContent; onProgress: (n: number) => void; onDone: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const warmUp = c.warmUp;
  const p = warmUp[i];
  const go = () => { const n = i + 1; setShow(false); if (n >= warmUp.length) onDone(); else { setI(n); onProgress(n / warmUp.length); } };
  return (
    <LessonStep
      // Skip leaves out the whole warm-up, not just this phrase.
      left={show ? <Button variant="secondary" size="xl" onClick={go}>Not yet</Button> : <Button variant="secondary" size="xl" onClick={onDone}><span>Skip <span className="whitespace-nowrap">warm-up</span></span></Button>}
      action={show ? <Button size="xl" className="min-w-40" onClick={go}>I knew it</Button> : <Button size="xl" className="min-w-40" onClick={() => setShow(true)}>Show meaning</Button>}
    >
      <Coach say="Quick memory check! Do you remember this?" kind="momo" mood="think" />
      <h1 className="mt-6 font-display text-3xl">Say it out loud if you can</h1>
      <div className="mt-10 text-center">
        <p lang={lang} className="font-display text-4xl text-accent-ink">{p.es}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={p.es} /></div>
        <p className="mt-6 min-h-8 text-2xl" aria-live="polite">{show ? p.en : ""}</p>
      </div>
    </LessonStep>
  );
}

/** `who` does the exercise, and its second try: the recordings are in their voice. */
type Item = { ex: Ex; who: BuddyKind; retry?: boolean };

/** The whole Spanish sentence of an exercise that only showed parts of it. */
const sentenceOf = (ex: Ex) => (ex.t === "build" ? ex.es : ex.t === "gap" ? ex.before + ex.answer + ex.after : null);

/**
 * The practice: every exercise once, then the missed ones together, until
 * each is right. New phrases are learnt here too. The bar moves when an
 * exercise is solved, not when it's seen.
 */
function Practise({ c, unitId, idx, onProgress, onMissed, onDone }: { c: LessonContent; unitId: number; idx: number; onProgress: (n: number) => void; onMissed: (es: string[]) => void; onDone: () => void }) {
  const course = useActiveCourse();
  const [queue, setQueue] = useState<Item[]>(() => course.lessonPractice(unitId, idx).map((ex, n) => ({ ex, who: speakerOf(n) }))); // only grows, so the index is an exercise's id
  const [total] = useState(queue.length);
  const [i, setI] = useState(0);
  const [res, setRes] = useState<null | boolean>(null);
  const [given, setGiven] = useState<string>(); // the answer, to explain a miss
  const [tried, setTried] = useState<Pair[]>([]); // the same for a match: every pair tried
  const [missed, setMissed] = useState<string[]>([]);
  const [solved, setSolved] = useState(0);
  const [fixing, setFixing] = useState(false); // past Maya's "let's fix them"
  const [check, setCheck] = useState<CheckReg>(null);
  const voice = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(voice.current), []);
  const cur = queue[i];
  const why = res === false ? explain(cur.ex, given, c.known, tried, course.phraseNotes) : null;

  const solve = () => { setSolved(solved + 1); onProgress((solved + 1) / total); };
  const submit = (ok: boolean, answer?: string, slips: string[] = [], skipped = false) => {
    setRes(ok);
    setGiven(answer);
    // Match chimes on every pair itself, so it stays quiet here.
    if (cur.ex.t !== "match" || skipped) { if (ok) sfx.right(); else sfx.miss(); }
    // After the chime, hear the sentence they wrote or completed.
    const es = sentenceOf(cur.ex);
    if (es) voice.current = setTimeout(() => speakAs(cur.who, es), 600);
    if (ok) return solve();
    // A miss on the first try sends the phrase to tomorrow's review.
    if (!cur.retry) {
      const m = [...new Set([...missed, ...(cur.ex.t === "match" ? shaky(cur.ex, tried) : slips.length ? slips : cur.ex.ref)])];
      setMissed(m);
      onMissed(m);
    }
    // Skipping a second try lets it go, so skipping can't go round in circles.
    if (skipped && cur.retry) return solve();
    setQueue((q) => [...q, { ex: secondTry(cur.ex, tried), who: cur.who, retry: true }]);
  };
  const cont = () => {
    clearTimeout(voice.current);
    setRes(null);
    setTried([]);
    if (i + 1 >= queue.length) onDone();
    else setI(i + 1);
  };

  if (i === total && !fixing) {
    const n = queue.length - total;
    return (
      <LessonStep action={<Button size="xl" className="min-w-40" onClick={() => setFixing(true)}>Continue</Button>}>
        <div className="flex min-h-[50dvh] flex-col items-center justify-center text-center">
          <h2 className="animate-rise relative rounded-[22px] border-2 border-line bg-surface px-7 py-4 font-display text-2xl leading-snug sm:text-3xl">
            Almost there!<br />Let’s fix the {n === 1 ? "one" : n} you missed.
            <span aria-hidden="true" className="absolute -bottom-3 left-1/2 size-5 -translate-x-1/2 rotate-45 border-r-4 border-b-4 border-line bg-surface" />
          </h2>
          <Cast kind="sunny" mood="talk" className="mt-8 w-40 sm:w-52" />
          <p className="mt-2 text-sm font-bold text-ink-muted">{castRoles.sunny}</p>
        </div>
      </LessonStep>
    );
  }

  // A right answer adds what the exercise itself didn't show: the meaning of a phrase they only heard, the note on a new one.
  const [about] = cur.ex.ref;
  const means = cur.ex.t === "listen" || (cur.ex.t === "build" && cur.ex.heard) ? c.known.find((p) => p.es === about)?.en : undefined;
  const note = cur.ex.fresh ? course.phraseNotes[about] : undefined;
  const mood: CastMood = res === null ? "talk" : res ? "happy" : "sad";
  const props = { ex: cur.ex as never, done: res !== null, who: cur.who, mood, onSubmit: submit };
  const tone: Tone = res === null ? "idle" : res ? "right" : "wrong";
  const tag = cur.retry ? "Try again" : cur.ex.fresh ? "New phrase" : null;
  return (
    <CheckCtx.Provider value={setCheck}>
      <LessonStep
        key={i}
        tone={tone}
        // A match skipped without a wrong choice has nothing to correct.
        title={res ? "Nice, that’s right!" : why?.answer.length ? "Correct solution:" : "You skipped this one"}
        detail={why && (why.answer.length ? (
          <>
            {why.answer.map((t) => <p key={t} className="font-bold text-pretty">{t}</p>)}
            {why.why.map((t) => <p key={t}>{t}</p>)}
            {why.notes.map((t) => <p key={t} className="mt-2 text-[15px]"><span className="font-bold">Good to know:</span> {t}</p>)}
          </>
        ) : !cur.retry && "You’ll get another try at the end.") || (res && (means || note) && (
          <>
            {means && <p>It means “{means}”.</p>}
            {note && <p><span className="font-bold">Good to know:</span> {note}</p>}
          </>
        ))}
        left={res === null && <Button variant="secondary" size="xl" onClick={() => submit(false, undefined, [], true)}>Skip</Button>}
        action={res === null
          // Match has nothing to check: it finishes by itself.
          ? cur.ex.t !== "match" && <Button size="xl" disabled={!check || check.disabled} onClick={check?.run} className="min-w-40">Check</Button>
          : <Button variant={toneButton[tone]} size="xl" onClick={cont} className="min-w-40">Continue</Button>}
      >
        {tag && (
          <p className={cx("mb-2 w-fit rounded-[8px] px-2.5 py-1 text-[13px] font-bold tracking-wide uppercase", cur.retry ? "bg-warning-soft text-warning" : "bg-primary-soft text-accent-ink")}>{tag}</p>
        )}
        {cur.ex.t === "pick" && <Pick {...props} />}
        {cur.ex.t === "choose" && <Choose {...props} tip={unitId === 1 && idx === 0 && i === 0} />}
        {cur.ex.t === "listen" && <Listen {...props} />}
        {cur.ex.t === "gap" && <Gap {...props} />}
        {cur.ex.t === "build" && <Build {...props} />}
        {cur.ex.t === "match" && <Match {...props} tried={tried} onTry={(pair) => setTried([...tried, pair])} retry={cur.retry} />}
      </LessonStep>
    </CheckCtx.Provider>
  );
}

/** The Speak step: repeat the lesson's phrase after Pip, then answer her question in your own words. */
function Speak({ c, onProgress, onDone }: { c: LessonContent; onProgress: (n: number) => void; onDone: () => void }) {
  const [part, setPart] = useState<"repeat" | "answer">("repeat");
  if (part === "answer") return <Answer ask={c.ask} onProgress={(n) => onProgress(0.5 + n / 2)} onDone={onDone} />;
  return (
    <Repeat
      c={c}
      onProgress={(n) => onProgress(n / 2)}
      onNext={() => { setPart("answer"); onProgress(0.5); speak(c.ask.q, true); }}
      onDone={onDone}
    />
  );
}

/** After a miss, brings the microphone back into view: on a phone the result bar can cover it. */
function useMicInView(missed: boolean) {
  const mic = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (missed) mic.current?.scrollIntoView({ block: "nearest" }); }, [missed]);
  return mic;
}

/** The microphone: a plain icon, big enough to tap easily. */
function Mic({ ref, label, listening, checking, disabled, onStart, onStop }: { ref: React.Ref<HTMLButtonElement>; label: string; listening: boolean; checking: boolean; disabled?: boolean; onStart: () => void; onStop: () => void }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={listening ? onStop : onStart}
      disabled={checking || disabled}
      aria-label={listening ? "Stop listening" : label}
      className={cx("mx-auto mt-1 grid size-20 sm:mt-3 scroll-mb-12 place-items-center rounded-full text-primary transition-transform hover:scale-110 active:scale-95 disabled:opacity-60", (listening || checking) && "animate-pulse")}
    >
      <Icon name={listening ? "stop" : "mic"} size={60} />
    </button>
  );
}

/** Repeat after the tutor: we listen, and check which words were heard. */
function Repeat({ c, onProgress, onNext, onDone }: { c: LessonContent; onProgress: (n: number) => void; onNext: () => void; onDone: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused: pausedByUser } = useSpeakingPause();
  const online = useOnline();
  const paused = pausedByUser || !online; // no speech checks: paused for an hour, or offline
  const [selfRecording, setSelfRecording] = useState(false); // "Hear yourself" has the microphone
  const [tries, setTries] = useState(0);
  const [best, setBest] = useState(0);
  const [result, setResult] = useState<Score | null>(null);
  const [verdict, setVerdict] = useState<SpeakVerdict | null>(null);
  const [passed, setPassed] = useState(false);
  const [judging, setJudging] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const phrase = c.speak.es;
  const finished = passed || tries >= 3;

  const record = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    const s = scoreSpeech(phrase, r.alternatives);
    setJudging(true);
    const v = await judgeSpeech({ mode: "repeat", target: phrase, heard: s.heard });
    setJudging(false);
    const n = tries + 1;
    const b = Math.max(best, s.score);
    setResult(s);
    setVerdict(v);
    setTries(n);
    setBest(b);
    if (v.ok) setPassed(true);
    onProgress(Math.min(0.95, v.ok ? 0.95 : n / 3));
    if (v.ok) sfx.right(); else sfx.miss();
    if (v.ok || n >= 3) recordSpeaking(v.ok ? Math.max(b, 80) : b);
  };

  const label = !result || !verdict ? null : verdict.ok ? { key: "great", t: "Great", tip: verdict.feedback || "That sounded clear. You can say it." } : result.score >= 50 ? { key: "almost", t: "Almost", tip: verdict.feedback || c.speakTip } : { key: "again", t: "Not quite yet", tip: verdict.feedback || "Listen once more, slowly, then try again." };

  const scored = result && label && !listening && !checking && !judging && !paused ? { result, label } : null;
  const tone: Tone = !scored ? "idle" : scored.label.key === "great" ? "right" : "wrong";
  const mic = useMicInView(tone === "wrong");
  const canGo = pausedByUser || finished || !canListen || !online;

  return (
    <LessonStep
      tight
      tone={tone}
      title={scored && (scored.label.key === "great" ? scored.label.t : `${scored.label.t} · ${scored.result.score}% of the words heard`)}
      detail={scored && (
        <>
          <p>{scored.label.tip}</p>
          <p className="mt-1 text-sm">I heard: <span lang={lang}>“{scored.result.heard}”</span></p>
        </>
      )}
      left={!canGo && <Button variant="ghost" size="lg" disabled={listening || checking || selfRecording} onClick={() => { pauseSpeaking(); onDone(); }}>I can’t speak right now</Button>}
      action={<Button variant={toneButton[tone]} size="xl" className="min-w-40" disabled={!canGo || selfRecording || listening || checking || judging} onClick={pausedByUser ? onDone : onNext}>Continue</Button>}
    >
      <Coach say={paused ? "Just listen this time. We’ll speak later!" : !result ? "Your turn! Say it out loud." : finished ? "Nice work!" : "Have another go."} kind="pip" mood={!result ? "listen" : finished ? "happy" : "sad"} tone="var(--tint-green)" />
      <h1 className="sr-only">Now say it</h1>
      <div className="mt-4 text-center">
        <p lang={lang} className="font-display text-4xl text-accent-ink">
          {result ? result.words.map((w, i) => <span key={i} className={cx(!w.heard && "rounded bg-warning-soft px-1 text-warning underline decoration-wavy")}>{w.word}{i < result.words.length - 1 ? " " : ""}</span>) : phrase}
        </p>
        <p className="mt-1 text-ink-muted">{c.speak.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={phrase} who="pip" /></div>
        {paused ? (
          <SpeakingPaused className="mt-6" note="Listen, say it in your head, and carry on." />
        ) : canListen ? (
          <>
            <Mic ref={mic} label="Tap and say the phrase" listening={listening} checking={checking || judging} disabled={selfRecording} onStart={() => void record()} onStop={stop} />
            <p className="min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… say the phrase now" : checking || judging ? "Checking what you said…" : problem ?? (tries ? `Try ${tries} of 3` : "Tap the mic and say it")}</p>
          </>
        ) : (
          <p className="mt-6 rounded-2xl bg-surface-2 p-4 text-ink-muted">{listenMessage.unsupported} You can still say it out loud along with the audio, then carry on.</p>
        )}
      </div>
      {!pausedByUser && <HearYourself text={phrase} who="pip" name="Pip" disabled={listening || checking} onBusy={setSelfRecording} />}
    </LessonStep>
  );
}

/**
 * Answer the tutor: Maya asks a real question and the learner answers with
 * their own details. Any answer that fits the pattern counts ("Soy de…" plus
 * any country). Without a microphone, the learner types the answer instead.
 */
function Answer({ ask, onProgress, onDone }: { ask: Ask; onProgress: (n: number) => void; onDone: () => void }) {
  const { meta } = useActiveCourse();
  const lang = meta.htmlLang;
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused } = useSpeakingPause();
  const online = useOnline();
  const mic = canListen && online; // otherwise the answer is typed: it's checked on the device
  const { name } = useAccount();
  const [tries, setTries] = useState(0);
  const [ok, setOk] = useState(false);
  const [heard, setHeard] = useState<{ text: string; wrote: boolean } | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [hint, setHint] = useState(false);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState<SpeakVerdict | null>(null);
  const [judging, setJudging] = useState(false);
  const finished = ok || tries >= 3;
  const busy = listening || checking || judging;
  const example = ask.own === "name" && name ? ask.hint.replace("…", name.split(" ")[0]) : ask.hint;

  const check = async (alternatives: string[], wrote = false) => {
    setJudging(true);
    const v = await judgeSpeech({ mode: "answer", question: ask.q, accept: ask.accept, heard: alternatives[0] ?? "" });
    setJudging(false);
    const n = tries + 1;
    const right = v.ok;
    setVerdict(v);
    setTries(n);
    setHeard({ text: alternatives[0], wrote });
    if (right) {
      setOk(true);
      sfx.right();
      speak(ask.reply, true);
      onProgress(0.95);
    } else {
      sfx.miss();
      setHint(true);
      onProgress(Math.min(0.9, n / 3));
    }
  };
  const talk = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    await check(r.alternatives);
  };

  const shown = heard && !busy && !paused ? heard : null;
  const tone: Tone = !shown ? "idle" : ok ? "right" : "wrong";
  const micButton = useMicInView(tone === "wrong");

  return (
    <LessonStep
      tight
      tone={tone}
      title={ok ? "Great answer!" : "Not quite yet"}
      detail={shown && (
        <>
          {ok ? <p><span lang={lang}>Maya: “{ask.reply}”</span> ({ask.replyEn})</p> : <p>{verdict?.by === "ai" && verdict.feedback ? verdict.feedback : ask.tip}</p>}
          {ok && verdict?.by === "ai" && verdict.feedback && <p className="mt-1">{verdict.feedback}</p>}
          {verdict?.correction && <p className="mt-1">Try: <strong lang={lang}>“{verdict.correction.tryInstead}”</strong>{verdict.correction.why ? ` · ${verdict.correction.why}` : ""}</p>}
          <p className="mt-1 text-sm">{shown.wrote ? "You wrote" : "I heard"}: <span lang={lang}>“{shown.text}”</span></p>
        </>
      )}
      left={!finished && !paused && (
        <>
          <Button variant="secondary" size="xl" disabled={busy} onClick={onDone}>Skip</Button>
          {mic && <CantSpeakButton className="max-sm:px-2 max-sm:text-[13px]" disabled={busy} onPaused={onDone} />}
        </>
      )}
      // Narrower on phones: three buttons share the row, and the microphone above needs the space.
      action={<Button variant={toneButton[tone]} size="xl" className="sm:min-w-40" disabled={busy || !(finished || paused)} onClick={onDone}>Continue</Button>}
    >
      <Coach say={ok ? "Great answer!" : "Now answer me!"} kind="maya" mood={ok ? "happy" : tone === "wrong" ? "sad" : listening ? "listen" : "talk"} tone="var(--tint-peach)" />
      {/* The bubble already says it, and the whole step fits on one screen without a heading. */}
      <h1 className="sr-only">Now answer Maya</h1>
      <div className="mt-4 text-center">
        {!hint && <p className="text-ink-muted">Answer with your own details. Any name, place or choice counts.</p>}
        <p lang={lang} className="mt-1 font-display text-4xl text-balance text-accent-ink">{ask.q}</p>
        <p className="mt-1 text-ink-muted">{ask.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={ask.q} /></div>
        {hint && !ok && (
          <p className="mt-4 rounded-2xl bg-primary-soft px-4 py-2.5">
            Try saying <strong lang={lang} className="text-accent-ink">“{example}”</strong>{example.includes("…") ? " with your own details" : ""}
          </p>
        )}
        {paused ? (
          <SpeakingPaused className="mt-6" note="Think of your answer, and carry on." />
        ) : ok ? null : mic ? (
          <>
            <Mic ref={micButton} label="Tap and answer Maya" listening={listening} checking={checking || judging} onStart={() => void talk()} onStop={stop} />
            <p className="min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… answer now" : checking || judging ? "Checking what you said…" : problem ?? (tries ? `Try ${tries} of 3` : "Tap the mic and answer out loud")}</p>
          </>
        ) : (
          <>
          {!online && <p className="mt-6 text-ink-muted">You’re offline, so type your answer this time.</p>}
          <form className={cx("flex gap-2", online ? "mt-6" : "mt-3")} onSubmit={(e) => { e.preventDefault(); if (typed.trim() && !judging) void check([typed.trim()], true); }}>
            <input lang={lang} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label={`Your answer in ${meta.language}`} placeholder={`Type your answer in ${meta.language}`} autoComplete="off" className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
            <Button type="submit" size="xl" disabled={!typed.trim()}>Send</Button>
          </form>
          </>
        )}
        {!hint && !finished && !paused && (
          <Button variant="ghost" size="lg" disabled={busy} onClick={() => setHint(true)}><Icon name="hint" size={18} /> Hint</Button>
        )}
      </div>
    </LessonStep>
  );
}

function WrapUp({ c, missed, unitId, idx, title, then, takeMinutes }: { c: LessonContent; missed: string[]; unitId: number; idx: number; title: string; then: string | null; takeMinutes: () => number }) {
  const { guestLessons } = useCourse();
  const { signedIn } = useAccount();
  const reminder = useReminder();
  // Chosen once, so the box doesn’t vanish after a tap.
  const [offerReminder] = useState(() => reminder.state.status === "off" && !reminder.offerDismissed);
  const [minutes, setMinutes] = useState<number | null>(null);
  const saved = useRef(false);
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    const m = takeMinutes();
    setMinutes(m);
    completeLesson(unitId, idx, c.phrases, missed, m);
    sfx.win();
  }, [unitId, idx, c.phrases, missed, takeMinutes]);
  const guestDone = !signedIn && guestLessons >= GUEST_LESSON_LIMIT;
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg">
      <Confetti />
      <main className="min-h-0 flex-1 overflow-y-auto px-5 py-4 text-center sm:py-6">
        <div className="mx-auto flex min-h-full w-full max-w-[560px] flex-col justify-center">
          <div className="animate-rise relative mx-auto w-28 sm:w-52">
            <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-5 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-[2px]" />
            <Cast kind="sunny" mood="cheer" className="relative w-full" />
          </div>
          <p className="mt-3 text-sm font-bold text-ink-muted">{castRoles.sunny}</p>
          <h1 className="mt-4 font-display text-4xl text-accent-ink sm:mt-6 sm:text-5xl">Lesson complete!</h1>
          <p className="mt-2 text-ink-muted">
            {guestDone
              ? `You’ve used your ${GUEST_LESSON_LIMIT} free lessons. Create a free account to save your progress and carry on.`
              : [title, then, minutes === null ? null : `${wholeMinutes(minutes) || "under 1"} min`].filter(Boolean).join(" · ")}
          </p>
          {offerReminder && <ReminderOffer className="mt-5 sm:mt-8" />}
        </div>
      </main>
      <div className="shrink-0 border-t-2 border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-[720px] items-center justify-between gap-3">
          {guestDone ? (
            <>
              <Link href="/sign-in?next=/course" className={buttonClasses("secondary", "xl")}>Sign in</Link>
              <Link href="/sign-up?next=/course" className={cx(buttonClasses("primary", "xl"), "min-w-44")}>Create a free account</Link>
            </>
          ) : (
            <>
              {missed.length > 0 ? <Link href="/review" className={buttonClasses("secondary", "xl")}>Review now</Link> : <span />}
              <Link href="/course" className={cx(buttonClasses("primary", "xl"), "min-w-44")}>Continue</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
