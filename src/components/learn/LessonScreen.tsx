"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { speakScores, type Ex } from "@/lib/mock/course";
import { lessonContent, type LessonContent } from "@/lib/mock/lessons";
import { speak } from "@/lib/speak";
import { completeLesson, useCourse } from "@/lib/progressStore";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { pageClass } from "@/components/layout/AppNav";
import { Build, CheckCtx, Choose, Gap, Listen, Match, Type, type CheckReg } from "./exercises";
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
  const { current } = useCourse();
  const liveIdx = Math.min(current?.lessonsDone ?? 0, (current?.lessons.length ?? 1) - 1);
  const [locked, setLocked] = useState<number | null>(null);
  const idx = locked ?? liveIdx;
  const title = current?.lessons[idx] ?? "Lesson";
  const c = lessonContent(current?.id ?? 3, idx);
  const [step, setStep] = useState(0);
  const [sub, setSub] = useState(0);        // 0..1 progress inside the step
  const [brought, setBrought] = useState(0); // mistakes brought back
  const next = () => { if (step === 3) setLocked(liveIdx); setSub(0); setStep((s) => Math.min(4, s + 1)); window.scrollTo({ top: 0 }); };
  const progress = (step + sub) / steps.length;

  if (step === 4 && current) {
    return <WrapUp said={c.speak.es} brought={brought} exercises={c.exercises.length} unitId={current.id} idx={idx} total={current.lessons.length} title={title} nextTitle={current.lessons[idx + 1]} />;
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <FlowBar exit="/course" title={title} progress={progress} />
      <div className={cx(pageClass, "flex min-h-0 flex-1 flex-col py-4 sm:py-6")}>
        <div className="mx-auto flex min-h-0 w-full max-w-[720px] flex-1 flex-col">
          <p className="mb-4 text-[13px] uppercase tracking-[0.06em] text-ink-muted sm:hidden">Step {step + 1} of {steps.length} · {steps[step].name}</p>
          <ol aria-label="Lesson steps" className="mb-5 hidden flex-wrap gap-2 sm:flex">
            {steps.map((s, i) => (
              <li key={s.name} aria-current={i === step ? "step" : undefined} className={cx("flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] font-bold", i === step ? "bg-primary text-on-primary" : i < step ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                {i < step ? <Icon name="check" size={14} strokeWidth={2.75} /> : <span>{i + 1}</span>}
                {s.name}{i === step && <span className="opacity-80">{s.time}</span>}
              </li>
            ))}
          </ol>
          <div className="min-h-0 flex-1 overflow-y-auto px-1 pb-2">
          {step === 0 && <WarmUp c={c} onProgress={setSub} onDone={next} />}
          {step === 1 && <Learn c={c} onDone={next} />}
          {step === 2 && <Practise c={c} onProgress={setSub} onBrought={setBrought} onDone={next} />}
          {step === 3 && <Speak c={c} onProgress={setSub} onDone={next} />}
          </div>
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

function Learn({ c, onDone }: { c: LessonContent; onDone: () => void }) {
  return (
    <section>
      <Coach say="Here are today’s new phrases. Tap any word to hear it!" kind="sunny" mood="talk" pose="cheer" tone="var(--tint-peach)" />
      <h1 className="mt-6 font-display text-3xl">New phrases</h1>
      <p className="mt-1 text-ink-muted">Learn whole phrases, not single words.</p>
      <ul className="mt-6 grid gap-3">
        {c.phrases.map((p, n) => (
          <li key={p.es} className={cx(panel, "flex flex-wrap items-center justify-between gap-3 p-5")} style={{ background: ["var(--tint-blue)", "var(--tint-peach)", "var(--tint-green)", "var(--tint-pink)", "var(--tint-lilac)", "var(--tint-yellow)"][n % 6] }}>
            <div>
              <p lang="es" className="flex flex-wrap gap-x-1.5 font-display text-2xl text-accent-ink">
                {p.es.split(" ").map((w, i) => (
                  <button key={i} type="button" onClick={() => speak(w.replace(/[,]/g, ""))} className="rounded-md hover:bg-primary-soft">{w}</button>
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

type Item = { ex: Ex; uid: number };

function Practise({ c, onProgress, onBrought, onDone }: { c: LessonContent; onProgress: (n: number) => void; onBrought: (n: number) => void; onDone: () => void }) {
  const [queue, setQueue] = useState<Item[]>(() => c.exercises.map((ex, uid) => ({ ex, uid })));
  const [i, setI] = useState(0);
  const [res, setRes] = useState<null | boolean>(null);
  const [back, setBack] = useState(0);
  const total = c.exercises.length;
  const cur = queue[i];

  const submit = (ok: boolean) => {
    setRes(ok);
    if (ok) sfx.right(); else sfx.miss();
    if (!ok) {
      const copy = { ...cur, uid: 1000 + queue.length };
      const at = Math.min(queue.length, i + 3);
      setQueue((q) => [...q.slice(0, at), copy, ...q.slice(at)]);
      setBack(back + 1);
      onBrought(back + 1);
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
        <span className="sr-only">{total} planned exercises</span>
        {(res !== null || check) && (
          <div role="status" className={cx("sticky bottom-0 mt-4 flex items-center gap-4 rounded-[24px] border-2 p-3 pl-4 transition-colors", res === null ? "border-line bg-bg" : res ? "border-success bg-success-soft text-success" : "border-warning bg-warning-soft text-warning")}>
            {res !== null && <Buddy kind="maya" mood={res ? "grin" : "think"} pose={res ? "cheer" : "rest"} className="hidden w-14 shrink-0 sm:block" />}
            <div className="min-w-0 flex-1">
              {res !== null && <p className="font-display text-xl">{res ? "Nice, that’s right" : "Not quite"}</p>}
              {res === false && <p className="text-sm text-ink">{back} {back === 1 ? "mistake" : "mistakes"} so far. This one comes back for another try.</p>}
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

function Speak({ c, onProgress, onDone }: { c: LessonContent; onProgress: (n: number) => void; onDone: () => void }) {
  const [n, setN] = useState(0);
  const [listening, setListening] = useState(false);
  const speakPhrase = c.speak.es;
  const score = n > 0 ? (n === 1 ? { ...speakScores[0], tip: c.speakTip } : speakScores[n - 1]) : null;
  const record = () => {
    setListening(true);
    setTimeout(() => { setListening(false); setN(n + 1); onProgress(Math.min(0.95, (n + 1) / 3)); }, 1100);
  };
  return (
    <section>
      <Coach say={n === 0 ? "Your turn! Say it out loud." : n < 3 ? "Nice! One more time." : "You did it!"} kind="pip" mood={n === 0 ? "listen" : "grin"} pose={n >= 3 ? "cheer" : "wave"} tone="var(--tint-green)" />
      <h1 className="mt-6 font-display text-3xl">Now say it</h1>
      <p className="mt-1 text-ink-muted">Repeat after Maya. {n}/3 tries. Mistakes are welcome here.</p>
      <div className={cx(panel, "mt-6 text-center")}>
        <p lang="es" className="font-display text-4xl text-accent-ink">{speakPhrase}</p>
        <p className="mt-1 text-ink-muted">{c.speak.en}</p>
        <div className="mt-4 flex justify-center"><AudioButtons text={speakPhrase} /></div>
        <button
          type="button"
          onClick={record}
          disabled={listening || n >= 3}
          aria-label={listening ? "Listening" : "Tap and say the phrase"}
          className={cx("mx-auto mt-8 grid size-24 place-items-center rounded-full bg-primary text-on-primary transition-transform active:scale-95 disabled:opacity-60", listening && "animate-pulse")}
        >
          <Icon name="mic" size={40} />
        </button>
        <p className="mt-3 h-6 text-ink-muted" aria-live="polite">{listening ? "Listening…" : n >= 3 ? "" : "Tap the mic and say it"}</p>
        {score && !listening && (
          <div role="status" className={cx("mt-4 rounded-2xl p-4 text-left", score.key === "great" ? "bg-success-soft" : "bg-warning-soft")}>
            <p className={cx("font-display text-xl", score.key === "great" ? "text-success" : "text-warning")}>{score.label}</p>
            <p className="text-ink">{score.tip}</p>
            {score.key === "almost" && speakPhrase.includes("café") && (
              <p lang="es" className="mt-2 text-xl">un ca<mark className="rounded bg-warning-soft px-1 text-warning underline decoration-wavy">fé</mark>, por favor</p>
            )}
          </div>
        )}
      </div>
      {n >= 3 && <div className="mt-6"><Button size="xl" fullWidth onClick={onDone}>Finish the lesson</Button></div>}
    </section>
  );
}

function WrapUp({ brought, exercises, unitId, idx, total, title, nextTitle }: { said: string; brought: number; exercises: number; unitId: number; idx: number; total: number; title: string; nextTitle?: string }) {
  const { today } = useCourse();
  useEffect(() => { completeLesson(unitId, idx); sfx.win(); }, [unitId, idx]);
  const accuracy = Math.round((exercises / (exercises + brought)) * 100);
  const stats = [
    { label: "New phrases", value: "6", icon: "book" as const, tone: "var(--color-accent-ink)", bg: "var(--tint-lilac)" },
    { label: accuracy === 100 ? "Perfect" : "Accuracy", value: `${accuracy}%`, icon: "target" as const, tone: "var(--color-success)", bg: "var(--tint-green)" },
    { label: "Streak", value: `${today.streak}`, icon: "flame" as const, tone: "#c2410c", bg: "var(--tint-peach)" },
  ];
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg">
      <Confetti />
      <main className="grid min-h-0 flex-1 place-items-center overflow-y-auto px-5 py-6 text-center">
        <div className="mx-auto w-full max-w-[560px]">
          <div className="animate-rise relative mx-auto w-40 sm:w-52">
            <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-5 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-[2px]" />
            <div className="animate-bob"><Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="w-full" /></div>
          </div>
          <h1 className="mt-6 font-display text-4xl text-accent-ink sm:text-5xl">Lesson complete!</h1>
          <p className="mt-2 text-ink-muted">{title} · {nextTitle ? `Next: ${nextTitle}` : "Next: the unit checkpoint"}</p>
          <ul className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((st, n) => (
              <li key={st.label} className="animate-pop overflow-hidden rounded-[20px] border-2 text-center" style={{ borderColor: st.tone, animationDelay: `${0.3 + n * 0.15}s` }}>
                <p className="py-1 text-[12px] font-bold tracking-[0.06em] text-on-primary uppercase" style={{ background: st.tone }}>{st.label}</p>
                <p className="flex items-center justify-center gap-2 py-4 font-display text-3xl" style={{ background: st.bg, color: st.tone }}><ClayIcon name={st.icon} size={30} />{st.value}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-6 max-w-sm text-left">
            <p className="text-sm text-ink-muted">Progress to the checkpoint · {idx + 1} of {total} lessons</p>
            <div className="mt-2 h-4 rounded-full border-2 border-line bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
          </div>
        </div>
      </main>
      <div className="shrink-0 border-t-2 border-line px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-[720px] items-center justify-between gap-3">
          <Link href="/review" className={buttonClasses("secondary", "xl")}>Review lesson</Link>
          <Link href="/course" className={cx(buttonClasses("primary", "xl"), "min-w-44")}>Continue</Link>
        </div>
      </div>
    </div>
  );
}
