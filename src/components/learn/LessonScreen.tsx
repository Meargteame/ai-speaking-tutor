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
import { pageClass } from "@/components/layout/AppNav";
import { Build, Choose, Gap, Listen, Match, Type, answerOf } from "./exercises";
import { AudioButtons, FlowBar, panel } from "./ui";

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

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/course" title={title} progress={progress} />
      <div className={cx(pageClass, "flex-1 py-6 sm:py-10")}>
        <div className="mx-auto max-w-[720px]">
          <p className="mb-6 text-[13px] uppercase tracking-[0.06em] text-ink-muted sm:hidden">Step {step + 1} of {steps.length} · {steps[step].name}</p>
          <ol aria-label="Lesson steps" className="mb-8 hidden flex-wrap gap-2 sm:flex">
            {steps.map((s, i) => (
              <li key={s.name} aria-current={i === step ? "step" : undefined} className={cx("flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px]", i === step ? "bg-primary text-on-primary" : i < step ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                {i < step ? <Icon name="check" size={14} strokeWidth={2.75} /> : <span>{i + 1}</span>}
                {s.name}<span className="hidden opacity-80 sm:inline">{s.time}</span>
              </li>
            ))}
          </ol>
          {step === 0 && <WarmUp c={c} onProgress={setSub} onDone={next} />}
          {step === 1 && <Learn c={c} onDone={next} />}
          {step === 2 && <Practise c={c} onProgress={setSub} onBrought={setBrought} onDone={next} />}
          {step === 3 && <Speak c={c} onProgress={setSub} onDone={next} />}
          {step === 4 && current && <WrapUp said={c.speak.es} brought={brought} unitId={current.id} idx={idx} total={current.lessons.length} title={title} nextTitle={current.lessons[idx + 1]} />}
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
      <h1 className="font-display text-3xl">Warm-up: phrases due for review</h1>
      <p className="mt-2 text-ink-muted">Three phrases from earlier units. Say each one out loud if you can.</p>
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
      <h1 className="font-display text-3xl">New phrases</h1>
      <p className="mt-2 text-ink-muted">Learn whole phrases, not single words. Tap any word to hear it.</p>
      <ul className="mt-6 grid gap-3">
        {c.phrases.map((p) => (
          <li key={p.es} className={cx(panel, "flex flex-wrap items-center justify-between gap-3 p-5")}>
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
    if (!ok) {
      const copy = { ...cur, uid: 1000 + queue.length };
      const at = Math.min(queue.length, i + 3);
      setQueue((q) => [...q.slice(0, at), copy, ...q.slice(at)]);
      setBack((b) => { onBrought(b + 1); return b + 1; });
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
        <div role="status" className={cx("mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4", res ? "bg-success-soft text-success" : "bg-warning-soft text-warning")}>
          <div>
            <p className="font-display text-xl">{res ? "Nice, that’s right" : "Almost. Here is the answer"}</p>
            {!res && <p lang="es" className="text-ink">{answerOf(cur.ex)}</p>}
            {!res && <p className="text-sm text-ink-muted">This one comes back in a moment so you finish having got it right.</p>}
          </div>
          <Button size="xl" onClick={cont}>Continue</Button>
        </div>
      )}
      <span className="sr-only">{total} planned exercises</span>
    </section>
  );
}

function Speak({ c, onProgress, onDone }: { c: LessonContent; onProgress: (n: number) => void; onDone: () => void }) {
  const [n, setN] = useState(0);
  const [listening, setListening] = useState(false);
  const speakPhrase = c.speak.es;
  const score = n > 0 ? (n === 1 ? { ...speakScores[0], tip: c.speakTip } : speakScores[n - 1]) : null;
  const record = () => {
    setListening(true);
    setTimeout(() => { setListening(false); setN((v) => { onProgress(Math.min(0.95, (v + 1) / 3)); return v + 1; }); }, 1100);
  };
  return (
    <section>
      <h1 className="font-display text-3xl">Now say it</h1>
      <p className="mt-2 text-ink-muted">Repeat after the tutor. {n}/3 tries. Mistakes are welcome here.</p>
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

function WrapUp({ said, brought, unitId, idx, total, title, nextTitle }: { said: string; brought: number; unitId: number; idx: number; total: number; title: string; nextTitle?: string }) {
  useEffect(() => { completeLesson(unitId, idx); }, [unitId, idx]);
  return (
    <section className={cx(panel, "text-center")}>
      <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="mx-auto w-36" />
      <h1 className="mt-4 font-display text-4xl text-balance">Lesson complete: {title}</h1>
      <p className="mt-2 text-ink-muted">{nextTitle ? `Next: ${nextTitle}.` : "Next: the unit checkpoint."}</p>
      <ul className="mx-auto mt-6 grid max-w-md gap-2 text-left">
        {[`6 new phrases learned`, `Said “${said}” 3 times`, brought > 0 ? `${brought} mistake${brought > 1 ? "s" : ""} brought back and fixed` : "Every exercise right first time"].map((t) => (
          <li key={t} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3"><Icon name="check" size={18} className="text-success" strokeWidth={2.75} />{t}</li>
        ))}
      </ul>
      <div className="mx-auto mt-6 max-w-md text-left">
        <p className="text-sm text-ink-muted">Progress to the checkpoint · {idx + 1} of {total} lessons</p>
        <div className="mt-2 h-2.5 rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${((idx + 1) / total) * 100}%` }} /></div>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/course" className={buttonClasses("primary", "xl")}>Back to the course</Link>
        <Link href="/review" className={buttonClasses("secondary", "xl")}>Review now</Link>
      </div>
    </section>
  );
}
