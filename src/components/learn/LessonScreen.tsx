"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Ex } from "@/lib/mock/course";
import { lessonContent, type LessonContent } from "@/lib/mock/lessons";
import { speak } from "@/lib/speak";
import { GUEST_LESSON_LIMIT, completeLesson, recordSpeaking, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { pageClass } from "@/components/layout/AppNav";
import { Build, Choose, Gap, Listen, Match, Type, answerOf } from "./exercises";
import { InstallCard, SignUpWall } from "./gates";
import { AudioButtons, Coach, FlowBar, panel } from "./ui";

const steps = [
  { name: "Warm-up", time: "~1 min" },
  { name: "Learn", time: "~2 min" },
  { name: "Practise", time: "~3 min" },
  { name: "Speak", time: "~1 min" },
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
  const started = useRef<number | null>(null);
  useEffect(() => { started.current ??= Date.now(); }, []);
  // Next keeps this page alive (hidden) after you leave it. Once a lesson is finished,
  // start fresh next time so the following lesson opens instead of this wrap-up.
  const finishedRef = useRef(false);
  useEffect(() => { finishedRef.current = step === 4; }, [step]);
  useLayoutEffect(() => () => {
    if (!finishedRef.current) return;
    setLocked(null); setStep(0); setSub(0); setMissed([]); setSaid(null);
    started.current = null;
  }, []);
  const next = () => { if (step >= 1 && !locked) setLocked({ unit: unitId, idx }); setSub(0); setStep(Math.min(4, step + 1)); window.scrollTo({ top: 0 }); };
  const progress = (step + sub) / steps.length;

  // Guests get a few lessons; after that we ask them to make an account.
  const gated = !pending && !signedIn && lessonsFinished >= GUEST_LESSON_LIMIT && step < 4;
  const allDone = !current;

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/course" title={title} progress={progress} />
      <div className={cx(pageClass, "flex-1 py-6 sm:py-10")}>
        <div className="mx-auto max-w-[720px]">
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
              <p className="mb-6 text-[13px] uppercase tracking-[0.06em] text-ink-muted sm:hidden">Step {step + 1} of {steps.length} · {steps[step].name}</p>
              <ol aria-label="Lesson steps" className="mb-8 hidden flex-wrap gap-2 sm:flex">
                {steps.map((s, i) => (i === 0 && !hasWarm ? null : (
                  <li key={s.name} aria-current={i === step ? "step" : undefined} className={cx("flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold", i === step ? "bg-primary text-on-primary" : i < step ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                    {i < step ? <Icon name="check" size={14} strokeWidth={2.75} /> : <span>{i + 1}</span>}
                    {s.name}{i === step && <span className="opacity-80">{s.time}</span>}
                  </li>
                )))}
              </ol>
              {step === 0 && <WarmUp c={c} onProgress={setSub} onDone={next} />}
              {step === 1 && <Learn c={c} first={!hasWarm && idx === 0} onDone={next} />}
              {step === 2 && <Practise c={c} onProgress={setSub} onMissed={setMissed} onDone={next} />}
              {step === 3 && <Speak c={c} onProgress={setSub} onSaid={setSaid} onDone={next} />}
              {step === 4 && current && (
                <WrapUp c={c} said={said} missed={missed} unitId={unitId} idx={idx} total={current.lessons.length} title={title} nextTitle={current.lessons[idx + 1]} startedAt={started} />
              )}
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

function Learn({ c, first, onDone }: { c: LessonContent; first: boolean; onDone: () => void }) {
  return (
    <section>
      <Coach say={first ? "¡Hola! Let’s learn your first Spanish phrases. Tap any word to hear it." : "Here are today’s new phrases. Tap any word to hear it!"} kind="sunny" mood="talk" pose="cheer" tone="var(--tint-peach)" />
      <h1 className="mt-6 font-display text-3xl">New phrases</h1>
      <p className="mt-1 text-ink-muted">Learn whole phrases, not single words.</p>
      <ul className="mt-6 grid gap-3">
        {c.phrases.map((p, n) => (
          <li key={p.es} className={cx(panel, "flex flex-wrap items-center justify-between gap-3 p-5")} style={{ background: ["var(--tint-blue)", "var(--tint-peach)", "var(--tint-green)", "var(--tint-pink)", "var(--tint-lilac)", "var(--tint-yellow)"][n % 6] }}>
            <div>
              <p lang="es" className="flex flex-wrap gap-x-1.5 font-display text-2xl text-accent-ink">
                {p.es.split(" ").map((w, i) => (
                  <button key={i} type="button" onClick={() => speak(w.replace(/[¿?¡!,.]/g, ""))} className="rounded-md hover:bg-primary-soft">{w}</button>
                ))}
              </p>
              <p className="text-ink-muted">{p.en}</p>
            </div>
            <AudioButtons text={p.es} />
          </li>
        ))}
      </ul>
      <div className="mt-6"><Button size="xl" fullWidth onClick={onDone}>Start practising</Button></div>
    </section>
  );
}

type Item = { ex: Ex; uid: number; retry?: boolean };

function Practise({ c, onProgress, onMissed, onDone }: { c: LessonContent; onProgress: (n: number) => void; onMissed: (es: string[]) => void; onDone: () => void }) {
  const [queue, setQueue] = useState<Item[]>(() => c.exercises.map((ex, uid) => ({ ex, uid })));
  const [i, setI] = useState(0);
  const [res, setRes] = useState<null | boolean>(null);
  const [missed, setMissed] = useState<string[]>([]);
  const cur = queue[i];
  const back = queue.filter((q) => q.retry).length;

  const submit = (ok: boolean) => {
    setRes(ok);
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
  return (
    <section>
      <p className="text-sm text-ink-muted">Practise · exercise {Math.min(i + 1, queue.length)} of {queue.length}{back > 0 && ` · ${back} brought back to get right`}</p>
      <div className={cx(panel, "mt-3")} key={cur.uid}>
        {cur.ex.t === "choose" && <Choose {...props} />}
        {cur.ex.t === "listen" && <Listen {...props} />}
        {cur.ex.t === "gap" && <Gap {...props} />}
        {cur.ex.t === "build" && <Build {...props} />}
        {cur.ex.t === "type" && <Type {...props} />}
        {cur.ex.t === "match" && <Match {...props} />}
      </div>
      {res !== null && (
        <div role="status" className={cx("mt-4 flex flex-wrap items-center gap-4 rounded-[24px] border-2 p-4", res ? "border-success bg-success-soft text-success" : "border-warning bg-warning-soft text-warning")}>
          <Buddy kind="maya" mood={res ? "grin" : "think"} pose={res ? "cheer" : "rest"} className="w-16 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl">{res ? "Nice, that’s right" : "Almost. Here is the answer"}</p>
            {!res && <p lang="es" className="text-ink">{answerOf(cur.ex)}</p>}
            {!res && <p className="text-sm text-ink-muted">It comes back in a moment, and again in tomorrow’s review.</p>}
          </div>
          <Button size="xl" onClick={cont}>Continue</Button>
        </div>
      )}
    </section>
  );
}

/** Repeat after the tutor: the browser listens, and we check which words it heard. */
function Speak({ c, onProgress, onSaid, onDone }: { c: LessonContent; onProgress: (n: number) => void; onSaid: (best: number) => void; onDone: () => void }) {
  const canListen = useCanListen();
  const { listen, listening } = useListen();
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
      <Coach say={!result ? "Your turn! Say it out loud." : finished ? "Nice work!" : "Have another go."} kind="pip" mood={!result ? "listen" : "grin"} pose={finished ? "cheer" : "wave"} tone="var(--tint-green)" />
      <h1 className="mt-6 font-display text-3xl">Now say it</h1>
      <p className="mt-1 text-ink-muted">Repeat after Maya. Mistakes are welcome here.</p>
      <div className={cx(panel, "mt-6 text-center")}>
        <p lang="es" className="font-display text-4xl text-accent-ink">
          {result ? result.words.map((w, i) => <span key={i} className={cx(!w.heard && "rounded bg-warning-soft px-1 text-warning underline decoration-wavy")}>{w.word}{i < result.words.length - 1 ? " " : ""}</span>) : phrase}
        </p>
        <p className="mt-1 text-ink-muted">{c.speak.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={phrase} /></div>
        {canListen ? (
          <>
            <button
              type="button"
              onClick={() => { void record(); }}
              disabled={listening}
              aria-label={listening ? "Listening" : "Tap and say the phrase"}
              className={cx("mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-on-primary transition-transform active:scale-95 disabled:opacity-60", listening && "animate-pulse")}
            >
              <Icon name="mic" size={40} />
            </button>
            <p className="mt-3 min-h-6 text-ink-muted" aria-live="polite">{listening ? "Listening… say the phrase now" : problem ?? (tries ? `Try ${tries} of 3` : "Tap the mic and say it")}</p>
          </>
        ) : (
          <p className="mt-6 rounded-2xl bg-surface-2 p-4 text-ink-muted">{listenMessage.unsupported} You can still say it out loud along with the audio, then carry on.</p>
        )}
        {result && label && !listening && (
          <div role="status" className={cx("mt-4 rounded-2xl p-4 text-left", label.key === "great" ? "bg-success-soft" : "bg-warning-soft")}>
            <p className={cx("font-display text-xl", label.key === "great" ? "text-success" : "text-warning")}>{label.t} · {result.score}% of the words heard</p>
            <p className="text-ink">{label.tip}</p>
            <p className="mt-2 text-sm text-ink-muted">I heard: <span lang="es">“{result.heard}”</span></p>
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-3">
        {(finished || !canListen) && <Button size="xl" fullWidth onClick={onDone}>Finish the lesson</Button>}
        {!finished && canListen && <Button variant="ghost" size="lg" onClick={onDone}>I can’t speak right now</Button>}
      </div>
    </section>
  );
}

function WrapUp({ c, said, missed, unitId, idx, total, title, nextTitle, startedAt }: { c: LessonContent; said: number | null; missed: string[]; unitId: number; idx: number; total: number; title: string; nextTitle?: string; startedAt: React.RefObject<number | null> }) {
  const { today, lessonsFinished } = useCourse();
  const { signedIn } = useAccount();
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
  const lines = [
    `${c.phrases.length} new phrases learned`,
    said !== null ? `Said “${c.speak.es}”: ${said}% of the words heard` : "Speaking skipped this time",
    missed.length > 0 ? `${missed.length} phrase${missed.length > 1 ? "s" : ""} to review tomorrow` : "Every exercise right first time",
  ];
  return (
    <>
    <Confetti />
    <section className={cx(panel, "text-center")}>
      <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="mx-auto w-36" />
      <h1 className="mt-4 font-display text-4xl text-balance">Lesson complete: {title}</h1>
      <p className="mt-2 text-ink-muted">{nextTitle ? `Next: ${nextTitle}.` : "Next: the unit checkpoint."}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <span className="animate-pop inline-flex items-center gap-2 rounded-2xl border-2 border-line bg-surface py-1.5 pr-4 pl-2 font-display text-xl shadow-[0_3px_0_var(--color-line)]"><ClayIcon name="flame" size={34} className="animate-flicker" /><span style={{ color: "#c2410c" }}>{today.streak}-day streak</span></span>
        <span className="animate-pop inline-flex items-center gap-2 rounded-2xl border-2 border-line bg-surface py-1.5 pr-4 pl-2 font-display text-xl shadow-[0_3px_0_var(--color-line)]" style={{ animationDelay: "0.4s" }}><ClayIcon name="mic" size={34} /><span className="text-accent-ink">{today.minutes}/{today.goal} min today</span></span>
      </div>
      <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left">
        {lines.map((t) => (
          <li key={t} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3"><Icon name="check" size={18} className="text-success" strokeWidth={2.75} />{t}</li>
        ))}
      </ul>
      <div className="mx-auto mt-6 max-w-md text-left">
        <p className="text-sm text-ink-muted">Progress to the checkpoint · {idx + 1} of {total} lessons{minutes ? ` · ${minutes} min` : ""}</p>
        <div className="mt-2 h-4 rounded-full border-2 border-line bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
      </div>
      {guestDone ? (
        <div className="mx-auto mt-8 max-w-md rounded-2xl bg-primary-soft p-5">
          <p className="font-display text-xl">Keep your progress</p>
          <p className="mt-1 text-ink">You’ve used your {GUEST_LESSON_LIMIT} free lessons. Create a free account to save your streak and carry on.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/sign-up?next=/course" className={buttonClasses("primary", "xl")}>Create a free account</Link>
            <Link href="/sign-in?next=/course" className={buttonClasses("secondary", "xl")}>Sign in</Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/course" className={buttonClasses("primary", "xl")}>Back to the course</Link>
          {missed.length > 0 && <Link href="/review" className={buttonClasses("secondary", "xl")}>Review now</Link>}
        </div>
      )}
    </section>
    {lessonsFinished >= 1 && <InstallCard className="mt-4" />}
    </>
  );
}
