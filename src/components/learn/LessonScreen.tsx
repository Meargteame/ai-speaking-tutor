"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Ex } from "@/lib/mock/course";
import { lessonContent, type Ask, type LessonContent } from "@/lib/mock/lessons";
import { speak } from "@/lib/speak";
import { GUEST_LESSON_LIMIT, completeLesson, recordSpeaking, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { fitsPattern, listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import { pauseSpeaking, useSpeakingPause } from "@/lib/speakingPause";
import { useOnline } from "@/lib/online";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { pageClass } from "@/components/layout/AppNav";
import { explain } from "@/lib/explain";
import { phraseNotes } from "@/lib/mock/guidebook";
import { Build, CheckCtx, Choose, Gap, Listen, Match, Type, type CheckReg } from "./exercises";
import { InstallCard, ReminderOffer, SignUpWall } from "./gates";
import { useReminder } from "@/lib/reminders";
import { HearYourself } from "./HearYourself";
import { AudioButtons, CantSpeakButton, Coach, FlowBar, SpeakingPaused, panel } from "./ui";

const steps = [
  { name: "Warm-up", time: "~1 min" },
  { name: "Learn", time: "~2 min" },
  { name: "Practise", time: "~3 min" },
  { name: "Speak", time: "~2 min" },
  { name: "Wrap-up", time: "~30 s" },
];

/** One lesson of the current unit. Five steps, and you speak in every lesson. */
export function LessonScreen() {
  const { current, lessonsFinished } = useCourse();
  const { signedIn, pending } = useAccount();
  const liveIdx = Math.min(current?.lessonsDone ?? 0, (current?.lessons.length ?? 1) - 1);
  const [locked, setLocked] = useState<{ unit: number; idx: number } | null>(null);
  const unitId = locked?.unit ?? current?.id ?? 1;
  const idx = locked?.idx ?? liveIdx;
  const title = current?.lessons[idx] ?? "Lesson";
  const c = lessonContent(unitId, idx);
  const hasWarm = c.warmUp.length > 0;
  const [stepRaw, setStep] = useState(0);
  const step = stepRaw === 0 && !hasWarm ? 1 : stepRaw; // the very first lesson has nothing to warm up
  const [sub, setSub] = useState(0);        // 0..1 progress inside the step
  const [missed, setMissed] = useState<string[]>([]);
  const [said, setSaid] = useState<number | null>(null);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const started = useRef<number | null>(null);
  useEffect(() => { started.current ??= Date.now(); }, []);
  // Next keeps this page alive (hidden) after you leave it. Once a lesson is finished,
  // start fresh next time so the following lesson opens instead of this wrap-up.
  const finishedRef = useRef(false);
  useEffect(() => { finishedRef.current = step === 4; }, [step]);
  useLayoutEffect(() => () => {
    if (!finishedRef.current) return;
    setLocked(null); setStep(0); setSub(0); setMissed([]); setSaid(null); setAnswered(null);
    started.current = null;
  }, []);
  const next = () => { if (step >= 1 && !locked) setLocked({ unit: unitId, idx }); setSub(0); setStep(Math.min(4, step + 1)); window.scrollTo({ top: 0 }); };
  const progress = (step + sub) / steps.length;

  // Guests get a few lessons; after that we ask them to make an account.
  const gated = !pending && !signedIn && lessonsFinished >= GUEST_LESSON_LIMIT && step < 4;
  const allDone = !current;

  if (step === 4 && current && !allDone) {
    return <WrapUp c={c} said={said} answered={answered} missed={missed} unitId={unitId} idx={idx} total={current.lessons.length} title={title} nextTitle={current.lessons[idx + 1]} startedAt={started} />;
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <FlowBar exit="/course" title={title} progress={progress} />
      <div className={cx(pageClass, "flex min-h-0 flex-1 flex-col py-4 sm:py-6")}>
        <div className="mx-auto flex min-h-0 w-full max-w-[720px] flex-1 flex-col">
          {allDone ? (
            <section className={cx(panel, "text-center")}>
              <h1 className="font-display text-3xl">You’ve finished every lesson</h1>
              <p className="mt-2 text-ink-muted">Keep your phrases fresh with a review.</p>
              <Link href="/review" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Review phrases</Link>
            </section>
          ) : pending && step < 4 ? (
            <p className="text-center text-ink-muted" aria-live="polite">Loading your lesson…</p>
          ) : gated ? (
            <SignUpWall />
          ) : (
            <>
              <p className="mb-4 text-[13px] uppercase tracking-[0.06em] text-ink-muted sm:hidden">Step {step + 1} of {steps.length} · {steps[step].name}</p>
              <ol aria-label="Lesson steps" className="mb-5 hidden flex-wrap gap-2 sm:flex">
                {steps.map((s, i) => (i === 0 && !hasWarm ? null : (
                  <li key={s.name} aria-current={i === step ? "step" : undefined} className={cx("flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold", i === step ? "bg-primary text-on-primary" : i < step ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                    {i < step ? <Icon name="check" size={14} strokeWidth={2.75} /> : <span>{i + 1}</span>}
                    {s.name}{i === step && <span className="opacity-80">{s.time}</span>}
                  </li>
                )))}
              </ol>
              <div className="min-h-0 flex-1 overflow-y-auto px-1 pb-2">
              {step === 0 && <WarmUp c={c} onProgress={setSub} onDone={next} />}
              {step === 1 && <Learn c={c} unitId={unitId} first={!hasWarm && idx === 0} onDone={next} />}
              {step === 2 && <Practise c={c} onProgress={setSub} onMissed={setMissed} onDone={next} />}
              {step === 3 && <Speak c={c} onProgress={setSub} onSaid={setSaid} onAnswered={setAnswered} onDone={next} />}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function WarmUp({ c, onProgress, onDone }: { c: LessonContent; onProgress: (n: number) => void; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const warmUp = c.warmUp;
  const p = warmUp[i];
  const go = () => { const n = i + 1; setShow(false); if (n >= warmUp.length) onDone(); else { setI(n); onProgress(n / warmUp.length); } };
  return (
    <section>
      <Coach say="Quick memory check! Do you remember these?" kind="maya" mood="think" />
      <h1 className="mt-6 font-display text-3xl">Warm-up</h1>
      <p className="mt-1 text-ink-muted">Three phrases from earlier. Say each one out loud if you can.</p>
      <div className={cx(panel, "mt-6 text-center")}>
        <p className="text-sm text-ink-muted">{i + 1} of {warmUp.length}</p>
        <p lang="es" className="mt-3 font-display text-4xl text-accent-ink">{p.es}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={p.es} /></div>
        <p className="mt-6 h-8 text-2xl" aria-live="polite">{show ? p.en : ""}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!show ? (
            <Button variant="secondary" size="xl" onClick={() => setShow(true)}>Show meaning</Button>
          ) : (
            <>
              <Button variant="secondary" size="xl" onClick={go}>Not yet</Button>
              <Button size="xl" onClick={go}>I knew it</Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function Learn({ c, unitId, first, onDone }: { c: LessonContent; unitId: number; first: boolean; onDone: () => void }) {
  const tricky = c.phrases.some((p) => phraseNotes[p.es]);
  return (
    <section>
      <Coach say={first ? "¡Hola! Let’s learn your first Spanish phrases. Tap any word to hear it." : "Here are today’s new phrases. Tap any word to hear it!"} kind="sunny" mood="talk" pose="cheer" />
      <h1 className="mt-6 font-display text-3xl">New phrases</h1>
      <p className="mt-1 text-ink-muted">Learn whole phrases, not single words.</p>
      <ul className="mt-6 grid gap-3">
        {c.phrases.map((p, n) => (
          <li key={p.es} className={cx(panel, "flex flex-wrap items-center justify-between gap-3 p-5")}>
            <div>
              <p lang="es" className="flex flex-wrap gap-x-1.5 font-display text-2xl text-accent-ink">
                {p.es.split(" ").map((w, i) => (
                  <button key={i} type="button" onClick={() => speak(w.replace(/[¿?¡!,.]/g, ""))} className="rounded-md hover:bg-primary-soft">{w}</button>
                ))}
              </p>
              <p className="text-ink-muted">{p.en}</p>
            </div>
            <AudioButtons text={p.es} />
            {phraseNotes[p.es] && (
              <p className="w-full rounded-xl bg-surface px-3 py-2 text-[15px] text-ink"><span className="font-bold">Good to know:</span> {phraseNotes[p.es]}</p>
            )}
          </li>
        ))}
      </ul>
      {tricky && (
        <p className="mt-4 text-ink-muted">
          Want the why? <Link href={`/guide/${unitId}?from=lesson`} className="font-bold text-accent-ink underline underline-offset-4">Open the Unit {unitId} guidebook</Link>
        </p>
      )}
      <div className="mt-6"><Button size="xl" fullWidth onClick={onDone}>Start practising</Button></div>
    </section>
  );
}

type Item = { ex: Ex; uid: number; retry?: boolean };

function Practise({ c, onProgress, onMissed, onDone }: { c: LessonContent; onProgress: (n: number) => void; onMissed: (es: string[]) => void; onDone: () => void }) {
  const [queue, setQueue] = useState<Item[]>(() => c.exercises.map((ex, uid) => ({ ex, uid })));
  const [i, setI] = useState(0);
  const [res, setRes] = useState<null | boolean>(null);
  const [given, setGiven] = useState<string | undefined>(undefined); // the learner's answer, to explain a miss
  const [missed, setMissed] = useState<string[]>([]);
  const cur = queue[i];
  const back = queue.filter((q) => q.retry).length;
  const why = res === false ? explain(cur.ex, given, c.phrases) : null;

  const submit = (ok: boolean, answer?: string) => {
    setRes(ok);
    setGiven(answer);
    if (ok) sfx.right(); else sfx.miss();
    if (!ok) {
      // A miss on the first try sends the phrase to tomorrow's review, and the exercise comes back in a moment.
      if (!cur.retry) {
        const m = [...new Set([...missed, ...cur.ex.ref])];
        setMissed(m);
        onMissed(m);
      }
      const copy = { ...cur, uid: 1000 + queue.length, retry: true };
      const at = Math.min(queue.length, i + 3);
      setQueue((q) => [...q.slice(0, at), copy, ...q.slice(at)]);
    }
  };
  const cont = () => {
    setRes(null);
    if (i + 1 >= queue.length) return onDone();
    setI(i + 1);
    onProgress(Math.min(0.95, (i + 1) / queue.length));
  };
  const props = { ex: cur.ex as never, done: res !== null, onSubmit: submit };
  const [check, setCheck] = useState<CheckReg>(null);
  return (
    <CheckCtx.Provider value={setCheck}>
      <section>
        <p className="text-sm text-ink-muted">Practise · exercise {Math.min(i + 1, queue.length)} of {queue.length}{back > 0 && ` · ${back} ${back === 1 ? "mistake" : "mistakes"}`}</p>
        <div className={cx(panel, "mt-3")} key={cur.uid}>
          {cur.ex.t === "choose" && <Choose {...props} />}
          {cur.ex.t === "listen" && <Listen {...props} />}
          {cur.ex.t === "gap" && <Gap {...props} />}
          {cur.ex.t === "build" && <Build {...props} />}
          {cur.ex.t === "type" && <Type {...props} />}
          {cur.ex.t === "match" && <Match {...props} />}
        </div>
        {(res !== null || check) && (
          <div role="status" className={cx("sticky bottom-0 mt-4 flex items-center gap-4 rounded-[24px] border-2 p-3 pl-4 transition-colors", res === null ? "border-line bg-bg" : res ? "border-success bg-success-soft text-success" : "border-warning bg-warning-soft text-warning")}>
            {res !== null && <Buddy kind="maya" mood={res ? "grin" : "think"} pose={res ? "cheer" : "rest"} className="hidden w-14 shrink-0 sm:block" />}
            <div className="min-w-0 flex-1">
              {res !== null && <p className="font-display text-xl">{res ? "Nice, that’s right" : "Not quite"}</p>}
              {why && (
                <>
                  {why.answer.map((t) => <p key={t} className="font-bold text-ink">{t}</p>)}
                  {why.why.map((t) => <p key={t} className="text-ink">{t}</p>)}
                  {why.notes.map((t) => <p key={t} className="mt-2 rounded-xl bg-surface px-3 py-2 text-[15px] text-ink"><span className="font-bold">Good to know:</span> {t}</p>)}
                </>
              )}
              {res === false && <p className="mt-1 text-sm text-ink">{back} {back === 1 ? "mistake" : "mistakes"} so far. This one comes back for another try, and again in tomorrow’s review.</p>}
            </div>
            {res === null && check
              ? <Button size="xl" disabled={check.disabled} onClick={check.run} className="min-w-40">Check</Button>
              : <Button size="xl" onClick={cont} className="min-w-40">Continue</Button>}
          </div>
        )}
      </section>
    </CheckCtx.Provider>
  );
}

/** The Speak step: repeat the lesson's phrase after Maya, then answer her question in your own words. */
function Speak({ c, onProgress, onSaid, onAnswered, onDone }: { c: LessonContent; onProgress: (n: number) => void; onSaid: (best: number) => void; onAnswered: (ok: boolean) => void; onDone: () => void }) {
  const [part, setPart] = useState<"repeat" | "answer">("repeat");
  if (part === "answer") return <Answer ask={c.ask} onProgress={(n) => onProgress(0.5 + n / 2)} onAnswered={onAnswered} onDone={onDone} />;
  return (
    <Repeat
      c={c}
      onProgress={(n) => onProgress(n / 2)}
      onSaid={onSaid}
      onNext={() => { setPart("answer"); onProgress(0.5); window.scrollTo({ top: 0 }); speak(c.ask.q, true); }}
      onDone={onDone}
    />
  );
}

/** Repeat after the tutor: we listen, and check which words were heard. */
function Repeat({ c, onProgress, onSaid, onNext, onDone }: { c: LessonContent; onProgress: (n: number) => void; onSaid: (best: number) => void; onNext: () => void; onDone: () => void }) {
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused: pausedByUser } = useSpeakingPause();
  const online = useOnline();
  const paused = pausedByUser || !online; // no speech checks: paused for an hour, or offline
  const [selfRecording, setSelfRecording] = useState(false); // "Hear yourself" has the microphone
  const [tries, setTries] = useState(0);
  const [best, setBest] = useState(0);
  const [result, setResult] = useState<Score | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const phrase = c.speak.es;
  const finished = best >= 80 || tries >= 3;

  const record = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    const s = scoreSpeech(phrase, r.alternatives);
    const n = tries + 1;
    const b = Math.max(best, s.score);
    setResult(s);
    setTries(n);
    setBest(b);
    onSaid(b);
    onProgress(Math.min(0.95, b >= 80 ? 0.95 : n / 3));
    if (s.score >= 80) sfx.right();
    if (b >= 80 || n >= 3) recordSpeaking(b);
  };

  const label = !result ? null : result.score >= 80 ? { key: "great", t: "Great", tip: "That sounded clear. You can say it." } : result.score >= 50 ? { key: "almost", t: "Almost", tip: c.speakTip } : { key: "again", t: "Not quite yet", tip: "Listen once more, slowly, then try again." };

  return (
    <section>
      <Coach say={paused ? "Just listen this time. We’ll speak later!" : !result ? "Your turn! Say it out loud." : finished ? "Nice work!" : "Have another go."} kind="pip" mood={!result ? "listen" : "grin"} pose={finished ? "cheer" : "wave"} tone="var(--tint-green)" />
      <h1 className="mt-6 font-display text-3xl">Now say it</h1>
      <p className="mt-1 text-ink-muted">Repeat after Maya. Mistakes are welcome here.</p>
      <div className={cx(panel, "mt-6 text-center")}>
        <p lang="es" className="font-display text-4xl text-accent-ink">
          {result ? result.words.map((w, i) => <span key={i} className={cx(!w.heard && "rounded bg-warning-soft px-1 text-warning underline decoration-wavy")}>{w.word}{i < result.words.length - 1 ? " " : ""}</span>) : phrase}
        </p>
        <p className="mt-1 text-ink-muted">{c.speak.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={phrase} /></div>
        {paused ? (
          <SpeakingPaused className="mt-6" note="Listen, say it in your head, and carry on." />
        ) : canListen ? (
          <>
            <button
              type="button"
              onClick={() => { if (listening) stop(); else void record(); }}
              disabled={checking || selfRecording}
              aria-label={listening ? "Stop listening" : "Tap and say the phrase"}
              className={cx("mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-on-primary transition-transform active:scale-95 disabled:opacity-60", (listening || checking) && "animate-pulse")}
            >
              <Icon name={listening ? "stop" : "mic"} size={40} />
            </button>
            <p className="mt-3 min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… say the phrase now" : checking ? "Checking what you said…" : problem ?? (tries ? `Try ${tries} of 3` : "Tap the mic and say it")}</p>
          </>
        ) : (
          <p className="mt-6 rounded-2xl bg-surface-2 p-4 text-ink-muted">{listenMessage.unsupported} You can still say it out loud along with the audio, then carry on.</p>
        )}
        {result && label && !listening && !checking && !paused && (
          <div role="status" className={cx("mt-4 rounded-2xl p-4 text-left", label.key === "great" ? "bg-success-soft" : "bg-warning-soft")}>
            <p className={cx("font-display text-xl", label.key === "great" ? "text-success" : "text-warning")}>{label.t} · {result.score}% of the words heard</p>
            <p className="text-ink">{label.tip}</p>
            <p className="mt-2 text-sm text-ink-muted">I heard: <span lang="es">“{result.heard}”</span></p>
          </div>
        )}
      </div>
      {!pausedByUser && <HearYourself text={phrase} disabled={listening || checking} onBusy={setSelfRecording} />}
      <div className="mt-6 grid gap-3">
        {pausedByUser ? (
          <Button size="xl" fullWidth onClick={onDone}>Finish the lesson</Button>
        ) : (finished || !canListen || !online) && (
          <Button size="xl" fullWidth onClick={onNext} disabled={selfRecording}>Next: answer Maya</Button>
        )}
        {!finished && canListen && !paused && <Button variant="ghost" size="lg" disabled={listening || checking || selfRecording} onClick={() => { pauseSpeaking(); onDone(); }}>I can’t speak right now</Button>}
      </div>
    </section>
  );
}

/**
 * Answer the tutor: Maya asks a real question and the learner answers with
 * their own details. Any answer that fits the pattern counts ("Soy de…" plus
 * any country). Without a microphone, the learner types the answer instead.
 */
function Answer({ ask, onProgress, onAnswered, onDone }: { ask: Ask; onProgress: (n: number) => void; onAnswered: (ok: boolean) => void; onDone: () => void }) {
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
  const finished = ok || tries >= 3;
  const busy = listening || checking;
  const example = ask.own === "name" && name ? ask.hint.replace("…", name.split(" ")[0]) : ask.hint;

  const check = (alternatives: string[], wrote = false) => {
    const n = tries + 1;
    const right = fitsPattern(alternatives, ask.accept);
    setTries(n);
    setHeard({ text: alternatives[0], wrote });
    if (right) {
      setOk(true);
      sfx.right();
      speak(ask.reply, true);
      onAnswered(true);
      onProgress(0.95);
    } else {
      sfx.miss();
      setHint(true);
      onProgress(Math.min(0.9, n / 3));
      if (n >= 3) onAnswered(false);
    }
  };
  const talk = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    check(r.alternatives);
  };

  return (
    <section>
      <Coach say={ok ? "Great answer!" : "Now answer me. Use your own words!"} kind="maya" mood={ok ? "grin" : "talk"} pose={ok ? "cheer" : "wave"} tone="var(--tint-peach)" />
      <h1 className="mt-6 font-display text-3xl">Now answer Maya</h1>
      <p className="mt-1 text-ink-muted">Answer with your own details. Any name, place or choice counts.</p>
      <div className={cx(panel, "mt-6 text-center")}>
        <p className="text-sm font-bold text-ink-muted">Maya asks</p>
        <p lang="es" className="mt-1 font-display text-4xl text-balance text-accent-ink">{ask.q}</p>
        <p className="mt-1 text-ink-muted">{ask.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={ask.q} /></div>
        {hint && !ok && (
          <p className="mt-6 rounded-2xl bg-primary-soft px-4 py-2.5">
            Try saying <strong lang="es" className="text-accent-ink">“{example}”</strong>{example.includes("…") ? " with your own details" : ""}
          </p>
        )}
        {paused ? (
          <SpeakingPaused className="mt-6" note="Think of your answer, and carry on." />
        ) : ok ? null : mic ? (
          <>
            <button
              type="button"
              onClick={() => { if (listening) stop(); else void talk(); }}
              disabled={checking}
              aria-label={listening ? "Stop listening" : "Tap and answer Maya"}
              className={cx("mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-on-primary transition-transform active:scale-95 disabled:opacity-60", busy && "animate-pulse")}
            >
              <Icon name={listening ? "stop" : "mic"} size={40} />
            </button>
            <p className="mt-3 min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… answer now" : checking ? "Checking what you said…" : problem ?? (tries ? `Try ${tries} of 3` : "Tap the mic and answer out loud")}</p>
          </>
        ) : (
          <>
          {!online && <p className="mt-6 text-ink-muted">You’re offline, so type your answer this time.</p>}
          <form className={cx("flex gap-2", online ? "mt-6" : "mt-3")} onSubmit={(e) => { e.preventDefault(); if (typed.trim()) check([typed.trim()], true); }}>
            <input lang="es" value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Your answer in Spanish" placeholder="Type your answer in Spanish" autoComplete="off" className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
            <Button type="submit" size="xl" disabled={!typed.trim()}>Send</Button>
          </form>
          </>
        )}
        {heard && !busy && !paused && (
          <div role="status" className={cx("mt-4 rounded-2xl p-4 text-left", ok ? "bg-success-soft" : "bg-warning-soft")}>
            <p className={cx("font-display text-xl", ok ? "text-success" : "text-warning")}>{ok ? "Great answer!" : "Not quite yet"}</p>
            {ok ? (
              <p className="text-ink"><span lang="es">Maya: “{ask.reply}”</span> <span className="text-ink-muted">({ask.replyEn})</span></p>
            ) : (
              <p className="text-ink">{ask.tip}</p>
            )}
            <p className="mt-2 text-sm text-ink-muted">{heard.wrote ? "You wrote" : "I heard"}: <span lang="es">“{heard.text}”</span></p>
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-3">
        {finished || paused ? (
          <Button size="xl" fullWidth onClick={onDone}>Finish the lesson</Button>
        ) : (
          <div className="flex flex-wrap justify-center gap-2">
            {!hint && <Button variant="secondary" size="lg" disabled={busy} onClick={() => setHint(true)}><Icon name="hint" size={18} /> Hint</Button>}
            <Button variant="ghost" size="lg" disabled={busy} onClick={onDone}>Skip</Button>
            {mic && <CantSpeakButton disabled={busy} onPaused={onDone} />}
          </div>
        )}
      </div>
    </section>
  );
}

function WrapUp({ c, said, answered, missed, unitId, idx, total, title, nextTitle, startedAt }: { c: LessonContent; said: number | null; answered: boolean | null; missed: string[]; unitId: number; idx: number; total: number; title: string; nextTitle?: string; startedAt: React.RefObject<number | null> }) {
  const { today, lessonsFinished } = useCourse();
  const { signedIn } = useAccount();
  const pause = useSpeakingPause();
  const reminder = useReminder();
  // One card under the result: the reminder offer if it applies, else the install card. Chosen once, so it doesn't swap after a tap.
  const [offerReminder] = useState(() => reminder.state.status === "off" && !reminder.offerDismissed);
  const [minutes, setMinutes] = useState(0);
  const saved = useRef(false);
  useEffect(() => {
    if (saved.current) return;
    saved.current = true;
    const m = Math.max(1, Math.round((Date.now() - (startedAt.current ?? Date.now())) / 60_000));
    setMinutes(m);
    completeLesson(unitId, idx, c.phrases, missed, m);
    sfx.win();
  }, [unitId, idx, c.phrases, missed, startedAt]);
  const guestDone = !signedIn && lessonsFinished >= GUEST_LESSON_LIMIT;
  const nPhrases = c.phrases.length;
  const stats = [
    { label: "New phrases", value: `${nPhrases}`, icon: "book" as const, tone: "var(--color-accent-ink)", bg: "var(--color-surface)" },
    { label: said !== null ? "Said" : "First try", value: said !== null ? `${said}%` : `${nPhrases - missed.length}/${nPhrases}`, icon: said !== null ? ("mic" as const) : ("target" as const), tone: "var(--color-success)", bg: "var(--color-surface)" },
    { label: "Streak", value: `${today.streak}`, icon: "flame" as const, tone: "#c2410c", bg: "var(--color-surface)" },
  ];
  const notes = [
    answered ? "You answered Maya’s question in your own words." : null,
    said === null && pause.paused ? `Speaking is paused until ${pause.untilLabel}.` : null,
  ].filter((n): n is string => n !== null);
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg">
      <Confetti />
      <main className="min-h-0 flex-1 overflow-y-auto px-5 py-6 text-center">
        <div className="mx-auto flex min-h-full w-full max-w-[560px] flex-col justify-center">
          <div className="animate-rise relative mx-auto w-36 sm:w-48">
            <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-5 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-[2px]" />
            <div className="animate-bob"><Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="w-full" /></div>
          </div>
          <h1 className="mt-6 font-display text-4xl text-accent-ink sm:text-5xl">Lesson complete!</h1>
          <p className="mt-2 text-ink-muted">{title} · {nextTitle ? `Next: ${nextTitle}` : "Next: the unit checkpoint"}{minutes ? ` · ${minutes} min` : ""}</p>
          <ul className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((st, n) => (
              <li key={st.label} className="animate-pop overflow-hidden rounded-[20px] border-2 text-center" style={{ borderColor: st.tone, animationDelay: `${0.3 + n * 0.15}s` }}>
                <p className="py-1 text-[12px] font-bold tracking-[0.06em] text-on-primary uppercase" style={{ background: st.tone }}>{st.label}</p>
                <p className="flex items-center justify-center gap-2 py-4 font-display text-3xl" style={{ background: st.bg, color: st.tone }}><ClayIcon name={st.icon} size={30} />{st.value}</p>
              </li>
            ))}
          </ul>
          {missed.length > 0 && <p className="mt-4 text-ink-muted">{missed.length} phrase{missed.length > 1 ? "s" : ""} to review tomorrow.</p>}
          {notes.map((t) => <p key={t} className="mt-2 text-ink-muted">{t}</p>)}
          <div className="mx-auto mt-6 w-full max-w-sm text-left">
            <p className="text-sm text-ink-muted">Progress to the checkpoint · {idx + 1} of {total} lessons</p>
            <div className="mt-2 h-4 rounded-full border-2 border-line bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
          </div>
          {guestDone && (
            <div className="mx-auto mt-6 w-full max-w-md rounded-2xl bg-primary-soft p-5">
              <p className="font-display text-xl">Keep your progress</p>
              <p className="mt-1 text-ink">You’ve used your {GUEST_LESSON_LIMIT} free lessons. Create a free account to save your streak and carry on.</p>
            </div>
          )}
          <Link href={`/guide/${unitId}`} className="mx-auto mt-4 font-bold text-accent-ink underline underline-offset-4">Unit {unitId} guidebook</Link>
          {lessonsFinished >= 1 && (offerReminder ? <ReminderOffer className="mt-4 text-left" /> : <InstallCard className="mt-4" />)}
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
