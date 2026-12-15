"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { pageClass } from "@/components/layout/AppNav";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { units as allUnits } from "@/lib/mock/course";
import { checkpointFor, type CheckpointDef } from "@/lib/mock/checkpoints";
import { GUEST_LESSON_LIMIT, passCheckpoint, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { heardAny, listenMessage, useCanListen, useListen } from "@/lib/listen";
import { useOnline } from "@/lib/online";
import { useSpeakingPause } from "@/lib/speakingPause";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { speak } from "@/lib/speak";
import { SignUpWall } from "./gates";
import { CantSpeakButton, Chip, FlowBar, SpeakingPaused, panel } from "./ui";

type Msg = { who: "waiter" | "you"; es: string; en?: string; note?: string };
type Phase = "setup" | "play" | "result";

/** The unit checkpoint: a short role-play, answered out loud. A challenge to win, not an exam to fail. */
export function CheckpointScreen() {
  const { current, lessonsFinished } = useCourse();
  const { signedIn, pending } = useAccount();
  const [lockedId, setLockedId] = useState<number | null>(null);
  const uid = lockedId ?? current?.id ?? 1;
  const checkpoint = checkpointFor(uid);
  const [phase, setPhase] = useState<Phase>("setup");
  const [turn, setTurn] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [hintShown, setHintShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const started = useRef(0);
  const t = checkpoint.turns;

  const start = () => {
    started.current = Date.now();
    setLockedId(uid);
    setPhase("play");
    setMsgs([{ who: "waiter", es: t[0].waiter, en: t[0].en }]);
    speak(t[0].waiter, true);
  };

  /** Move on after an answer (or a skip): add what the learner said, then the next line. */
  const advance = (said: string | null) => {
    const cur = t[turn];
    const learner: Msg = said !== null ? { who: "you", es: said, note: cur.note } : { who: "you", es: "…", note: "You passed on this one. That’s fine." };
    if (said !== null) setDone((d) => [...d, cur.completes]);
    setMsgs((m) => [...m, learner]);
    setBusy(true);
    const nxt = t[turn + 1];
    const line: Msg = nxt ? { who: "waiter", es: nxt.waiter, en: nxt.en } : { who: "waiter", es: checkpoint.closing.waiter, en: checkpoint.closing.en };
    setTimeout(() => {
      setMsgs((m) => [...m, line]);
      speak(line.es, true);
      setBusy(false);
      setHintShown(false);
      if (nxt) setTurn(turn + 1); else setTimeout(() => setPhase("result"), 1800);
    }, 700);
  };

  const retry = () => { setPhase("setup"); setTurn(0); setMsgs([]); setDone([]); setHintShown(false); setBusy(false); };
  // Next keeps this page alive (hidden) after you leave it: start over next time.
  useLayoutEffect(() => () => { setPhase("setup"); setTurn(0); setMsgs([]); setDone([]); setHintShown(false); setBusy(false); setLockedId(null); }, []);

  const progress = phase === "setup" ? 0 : phase === "result" ? 1 : (turn + 0.5) / t.length;
  const gated = !pending && !signedIn && lessonsFinished >= GUEST_LESSON_LIMIT && phase === "setup";
  const ready = !current || (current.lessonsDone >= current.lessons.length) || lockedId !== null;
  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/course" title={`Checkpoint · ${checkpoint.title}`} progress={progress} />
      <div className={cx(pageClass, "flex-1 py-6 sm:py-10")}>
        <div className="mx-auto max-w-[760px]">
          {gated ? <SignUpWall next="/checkpoint" /> : (
            <>
              {phase === "setup" && <Setup cp={checkpoint} ready={ready} onStart={start} />}
              {phase === "play" && (
                <Play cp={checkpoint} msgs={msgs} done={done} turn={turn} busy={busy} hint={hintShown}
                  onHint={() => setHintShown(true)} onAnswer={advance} onSkip={() => advance(null)}
                  onFinish={() => setPhase("result")} />
              )}
              {phase === "result" && <Result cp={checkpoint} uid={uid} done={done} msgs={msgs} startedAt={started} onRetry={retry} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Setup({ cp: checkpoint, ready, onStart }: { cp: CheckpointDef; ready: boolean; onStart: () => void }) {
  return (
    <section className={panel}>
      <div className="flex items-start gap-4">
        <Buddy kind={checkpoint.kind} mood="talk" prop={checkpoint.prop} className="w-24 shrink-0" />
        <div>
          <Chip tone="blue">Challenge · about 4 minutes</Chip>
          <h1 className="mt-2 font-display text-4xl">{checkpoint.title}</h1>
          <p className="mt-2 text-lg">{checkpoint.scene}</p>
        </div>
      </div>
      <h2 className="mt-6 font-display text-xl">Your four tasks</h2>
      <ul className="mt-3 grid gap-2">
        {checkpoint.tasks.map((k) => (
          <li key={k.id} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3">
            <span className="size-6 shrink-0 rounded-full border-2 border-control" aria-hidden="true" />
            <span className="flex-1">{k.label}</span>
            <span className="hidden text-sm text-ink-muted sm:block">Done when: {k.doneWhen}</span>
          </li>
        ))}
      </ul>
      <h2 className="mt-6 font-display text-xl">How it works</h2>
      <ul className="mt-2 grid gap-1.5 text-ink-muted">
        <li>• {checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} speaks slowly and only uses words from this unit.</li>
        <li>• Answer out loud in your own words. A hint shows a phrase you can use.</li>
        <li>• If you’re stuck, skip a task. Retries are unlimited.</li>
        <li>• Can’t speak right now? Tap “Can’t speak now” and type your answers instead.</li>
      </ul>
      {!ready && <p className="mt-6 rounded-2xl bg-warning-soft p-4 text-ink">This is a preview: finish the unit’s lessons first, then the checkpoint counts.</p>}
      <div className="mt-8"><Button size="xl" fullWidth onClick={onStart}><Icon name="play" size={20} /> {ready ? "Start the challenge" : "Try it anyway"}</Button></div>
    </section>
  );
}

function Play(p: {
  cp: CheckpointDef;
  msgs: Msg[]; done: string[]; turn: number; busy: boolean; hint: boolean;
  onHint: () => void; onAnswer: (said: string) => void; onSkip: () => void; onFinish: () => void;
}) {
  const checkpoint = p.cp;
  const cur = checkpoint.turns[p.turn];
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused } = useSpeakingPause();
  const online = useOnline();
  const typing = !canListen || paused || !online; // answer by typing instead of speaking
  const [problem, setProblem] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);
  const [typed, setTyped] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const count = p.msgs.length;
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [count, p.busy]);
  const over = p.msgs.length > 0 && p.msgs[p.msgs.length - 1].es === checkpoint.closing.waiter;
  const lastWaiter = [...p.msgs].reverse().find((m) => m.who === "waiter");
  const earlier = p.msgs.filter((m) => m !== lastWaiter);
  const waiting = p.busy || listening || checking;

  const check = (alternatives: string[], wrote = false) => {
    if (heardAny(alternatives, cur.keys)) {
      sfx.right();
      setProblem(null); setMisses(0); setTyped("");
      p.onAnswer(alternatives[0]);
    } else {
      sfx.miss();
      const n = misses + 1;
      setMisses(n);
      setProblem(`${wrote ? "You wrote" : "I heard"} “${alternatives[0]}”. ${checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} didn’t quite get that. Try again${n >= 2 ? ", or use the hint" : ""}.`);
      if (n >= 2) p.onHint();
    }
  };
  const talk = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    check(r.alternatives);
  };

  return (
    <div className="grid gap-4">
      <ul aria-label="Tasks" className="flex flex-wrap gap-2">
        {checkpoint.tasks.map((k) => {
          const ok = p.done.includes(k.id);
          return (
            <li key={k.id} className={cx("flex items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-[15px] font-bold", ok ? "border-success bg-success-soft text-success" : "border-line bg-surface text-ink-muted")}>
              <span className={cx("grid size-5 place-items-center rounded-full", ok ? "bg-success text-bg" : "border-2 border-control")}>{ok && <Icon name="check" size={12} strokeWidth={3.5} />}</span>
              {k.label}
            </li>
          );
        })}
      </ul>

      <section aria-label="Scene" className="overflow-hidden rounded-[28px] border-2 border-line shadow-[0_4px_0_var(--color-line)]" style={{ background: checkpoint.tint }}>
        <div className="flex flex-wrap items-end gap-4 px-5 pt-6 sm:px-8">
          <div className={cx("w-28 shrink-0 sm:w-36", p.busy && "animate-bob")}>
            <Buddy kind={checkpoint.kind} mood={p.busy ? "think" : over ? "grin" : listening ? "listen" : "talk"} pose={over ? "cheer" : "wave"} prop={checkpoint.prop} className="w-full" />
          </div>
          <div className="relative mb-4 min-w-[14rem] flex-1 rounded-[22px] border-2 border-line bg-surface px-5 py-4 shadow-[0_4px_0_var(--color-line)]">
            <p className="text-sm font-bold text-ink-muted">{checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} says</p>
            <p lang="es" className="font-display text-3xl leading-tight sm:text-4xl">{lastWaiter?.es}</p>
            {lastWaiter?.en && <p className="mt-1 text-ink-muted">{lastWaiter.en}</p>}
            {lastWaiter && <button type="button" onClick={() => speak(lastWaiter.es, true)} className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink"><Icon name="play" size={14} /> Hear it again</button>}
            <span aria-hidden="true" className="absolute bottom-6 -left-2.5 size-4 rotate-45 border-b-2 border-l-2 border-line bg-surface" />
          </div>
        </div>

        <div className="mt-4 rounded-t-[24px] border-t-2 border-line bg-surface px-5 py-5 sm:px-8">
          {earlier.length > 0 && (
            <ul className="mb-4 grid max-h-40 gap-2 overflow-y-auto" aria-live="polite">
              {earlier.map((m, i) => (
                <li key={i} className={cx("max-w-[88%] rounded-2xl px-4 py-2", m.who === "you" ? "justify-self-end bg-primary text-on-primary" : "justify-self-start bg-surface-2")}>
                  <span lang="es">{m.es}</span>
                  {m.note && <span className="mt-0.5 block text-sm opacity-90">{m.note}</span>}
                </li>
              ))}
              <div ref={end} />
            </ul>
          )}
          {!over ? (
            <div className="grid justify-items-center gap-3">
              {p.hint && <p className="w-full rounded-2xl bg-primary-soft px-4 py-2.5 text-center">Try saying <strong lang="es" className="text-accent-ink">“{cur.hint ?? cur.you}”</strong></p>}
              {problem && <p role="status" className="w-full rounded-2xl bg-warning-soft px-4 py-2.5 text-center text-ink">{problem}</p>}
              {!typing ? (
                <>
                  <button type="button" onClick={() => { if (listening) stop(); else void talk(); }} disabled={p.busy || checking} aria-label={listening ? "Stop listening" : "Tap to speak"} className={cx("grid size-24 place-items-center rounded-full bg-primary text-on-primary shadow-[0_6px_0_#7559d6] transition-transform active:translate-y-1.5 active:shadow-none disabled:opacity-60", (listening || checking) && "animate-pulse")}>
                    <Icon name={listening ? "stop" : "mic"} size={40} />
                  </button>
                  <p className="text-ink-muted">{listening ? "Listening… answer now" : checking ? "Checking what you said…" : p.busy ? "…" : "Tap the mic and answer out loud"}</p>
                </>
              ) : (
                <>
                  {paused || !online ? <SpeakingPaused className="w-full" note="Type your answers in Spanish for now." /> : <p className="text-ink-muted">{listenMessage.unsupported} Type your answers in Spanish instead.</p>}
                  <form className="flex w-full gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) check([typed.trim()], true); }}>
                    <input lang="es" value={typed} onChange={(e) => setTyped(e.target.value)} disabled={p.busy} aria-label="Your answer in Spanish" placeholder="Type your answer in Spanish" autoComplete="off" className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
                    <Button type="submit" size="xl" disabled={p.busy || !typed.trim()}>Send</Button>
                  </form>
                </>
              )}
              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="secondary" size="lg" onClick={p.onHint} disabled={waiting}><Icon name="hint" size={18} /> Hint</Button>
                <Button variant="ghost" size="lg" onClick={() => { setProblem(null); setMisses(0); p.onSkip(); }} disabled={waiting}>Skip</Button>
                {!typing && <CantSpeakButton disabled={waiting} onPaused={() => setProblem(null)} />}
              </div>
            </div>
          ) : (
            <Button size="xl" fullWidth onClick={p.onFinish}>See how it went</Button>
          )}
        </div>
      </section>
    </div>
  );
}

function Result({ cp: checkpoint, uid, done, msgs, startedAt, onRetry }: { cp: CheckpointDef; uid: number; done: string[]; msgs: Msg[]; startedAt: React.RefObject<number>; onRetry: () => void }) {
  const n = done.length;
  const total = checkpoint.tasks.length;
  const { current } = useCourse();
  const saved = useRef(false);
  // Only a run after the unit's lessons counts; a preview doesn't unlock anything.
  const counts = !current || current.id !== uid || current.lessonsDone >= current.lessons.length;
  useEffect(() => {
    if (saved.current || n !== total || !counts) return;
    saved.current = true;
    passCheckpoint(uid, Math.max(1, Math.round((Date.now() - startedAt.current) / 60_000)));
    sfx.fanfare();
  }, [n, total, uid, counts, startedAt]);
  const nextId = uid < allUnits.length ? uid + 1 : null;
  const kind = n === total ? (counts ? "all" : "preview") : n >= 2 ? "most" : "few";
  const head = {
    all: { t: `Unit complete! ${checkpoint.headline}`, d: nextId ? `Nice work. Unit ${nextId} is unlocked.` : "Nice work. You finished the whole level.", mood: "grin" as const },
    preview: { t: "You did every task!", d: "Finish the unit’s lessons, then take the checkpoint again to unlock the next unit.", mood: "grin" as const },
    most: { t: "Almost! Have another go", d: "You did most of it. Review the unit’s phrases, then try again.", mood: "smile" as const },
    few: { t: "Good start. Let’s warm up first", d: "A little more practice will make this easier. Review the phrases, then come back.", mood: "calm" as const },
  }[kind];
  const said = msgs.filter((m) => m.who === "you" && m.es !== "…");
  return (
    <div className="grid gap-4">
      {kind === "all" && <Confetti count={70} />}
      <section className={cx(panel, "text-center")}>
        <Buddy kind="maya" mood={head.mood} pose={kind === "all" ? "cheer" : "wave"} prop={kind === "all" ? "medal" : undefined} className="mx-auto w-32" />
        <p className="mt-2 text-ink-muted">{n} of {total} tasks done</p>
        <h1 className="mt-1 font-display text-4xl text-balance">{head.t}</h1>
        <p className="mx-auto mt-2 max-w-[34rem] text-ink-muted">{head.d}</p>
        <ul className="mx-auto mt-5 grid max-w-md gap-2 text-left">
          {checkpoint.tasks.map((k) => {
            const ok = done.includes(k.id);
            return (
              <li key={k.id} className={cx("flex items-center gap-3 rounded-xl px-4 py-2.5", ok ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                <Icon name={ok ? "check" : "plus"} size={18} strokeWidth={2.75} /> {k.label}
                <span className="ml-auto text-sm">{ok ? "Done" : "Not yet"}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {kind === "all" && <Link href="/course" className={buttonClasses("primary", "xl")}>{nextId ? `Go to Unit ${nextId}` : "Back to the course"}</Link>}
          {(kind === "most" || kind === "few") && <Link href="/review" className={buttonClasses("primary", "xl")}>Review phrases</Link>}
          {kind === "preview" && <Link href="/lesson" className={buttonClasses("primary", "xl")}>Continue the lessons</Link>}
          <Button variant="secondary" size="xl" onClick={onRetry}>Try again</Button>
        </div>
      </section>

      {said.length > 0 && (
        <section className={panel} aria-labelledby="rep-title">
          <h2 id="rep-title" className="font-display text-2xl">What you said</h2>
          <ul className="mt-3 grid gap-2">
            {said.map((m, i) => <li key={i} lang="es" className="rounded-xl bg-surface-2 px-4 py-2.5">“{m.es}”</li>)}
          </ul>
          <h3 className="mt-5 font-display text-lg">Words from this unit</h3>
          <p lang="es" className="mt-2 flex flex-wrap gap-2">{checkpoint.words.map((w) => <Chip key={w} tone="blue">{w}</Chip>)}</p>
        </section>
      )}
    </div>
  );
}
