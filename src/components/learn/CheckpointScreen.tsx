"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { pageClass } from "@/components/layout/AppNav";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { units as allUnits } from "@/lib/mock/course";
import { checkpointFor, type CheckpointDef } from "@/lib/mock/checkpoints";
import { passCheckpoint, useCourse } from "@/lib/progressStore";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { speak } from "@/lib/speak";
import { Chip, FlowBar, panel } from "./ui";

type Msg = { who: "waiter" | "you"; es: string; en?: string; note?: string };
type Phase = "setup" | "play" | "result";

/** Unit 3 checkpoint: a 3–5 minute role-play. A challenge to win, not an exam to fail. */
export function CheckpointScreen() {
  const { current } = useCourse();
  const [lockedId, setLockedId] = useState<number | null>(null);
  const uid = lockedId ?? current?.id ?? 3;
  const checkpoint = checkpointFor(uid);
  const [phase, setPhase] = useState<Phase>("setup");
  const [turn, setTurn] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [hintShown, setHintShown] = useState(false);
  const [nativeUsed, setNativeUsed] = useState(false);
  const [busy, setBusy] = useState(false);
  const t = checkpoint.turns;

  const start = () => {
    setLockedId(uid);
    setPhase("play");
    setMsgs([{ who: "waiter", es: t[0].waiter, en: t[0].en }]);
  };

  const reply = (mode: "say" | "skip") => {
    if (busy) return;
    const cur = t[turn];
    setBusy(true);
    setTimeout(() => {
      const learner: Msg = mode === "say"
        ? { who: "you", es: cur.you, note: cur.note }
        : { who: "you", es: "…", note: "You passed on this one. That’s fine." };
      const out = [learner];
      if (mode === "say") setDone((d) => [...d, cur.completes]);
      const nxt = t[turn + 1];
      out.push(nxt ? { who: "waiter", es: nxt.waiter, en: nxt.en } : { who: "waiter", es: checkpoint.closing.waiter, en: checkpoint.closing.en });
      setMsgs((m) => [...m, learner]);
      setTimeout(() => {
        setMsgs((m) => [...m, out[1]]);
        setBusy(false);
        setHintShown(false);
        if (nxt) setTurn(turn + 1); else setTimeout(() => setPhase("result"), 1400);
      }, 650);
    }, 900);
  };

  const retry = () => { setPhase("setup"); setTurn(0); setMsgs([]); setDone([]); setHintShown(false); setNativeUsed(false); setBusy(false); };

  const progress = phase === "setup" ? 0 : phase === "result" ? 1 : (turn + 0.5) / t.length;
  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/course" title={`Checkpoint · ${checkpoint.title}`} progress={progress} />
      <div className={cx(pageClass, "flex-1 py-6 sm:py-10")}>
        <div className="mx-auto max-w-[760px]">
          {phase === "setup" && <Setup cp={checkpoint} onStart={start} />}
          {phase === "play" && (
            <Play cp={checkpoint} msgs={msgs} done={done} turn={turn} busy={busy} hint={hintShown} native={nativeUsed}
              onHint={() => setHintShown(true)} onNative={() => setNativeUsed(true)} onSay={() => reply("say")} onSkip={() => reply("skip")}
              onFinish={() => setPhase("result")} />
          )}
          {phase === "result" && <Result cp={checkpoint} uid={uid} done={done} onRetry={retry} />}
        </div>
      </div>
    </div>
  );
}

function Setup({ cp: checkpoint, onStart }: { cp: CheckpointDef; onStart: () => void }) {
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
        <li>• A hint button shows a useful phrase. You can switch to English once.</li>
        <li>• They wait through long pauses and rephrase if you’re stuck.</li>
        <li>• Retries are unlimited, and each retry changes the menu a little.</li>
      </ul>
      <div className="mt-8"><Button size="xl" fullWidth onClick={onStart}><Icon name="play" size={20} /> Start the challenge</Button></div>
    </section>
  );
}

function Play(p: {
  cp: CheckpointDef;
  msgs: Msg[]; done: string[]; turn: number; busy: boolean; hint: boolean; native: boolean;
  onHint: () => void; onNative: () => void; onSay: () => void; onSkip: () => void; onFinish: () => void;
}) {
  const checkpoint = p.cp;
  const cur = checkpoint.turns[p.turn];
  const end = useRef<HTMLDivElement>(null);
  const count = p.msgs.length;
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [count, p.busy]);
  const over = p.msgs.length > 0 && p.msgs[p.msgs.length - 1].es === checkpoint.closing.waiter;
  const lastWaiter = [...p.msgs].reverse().find((m) => m.who === "waiter");
  const earlier = p.msgs.filter((m) => m !== lastWaiter);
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
            <Buddy kind={checkpoint.kind} mood={p.busy ? "think" : over ? "grin" : "talk"} pose={over ? "cheer" : "wave"} prop={checkpoint.prop} className="w-full" />
          </div>
          <div className="relative mb-4 min-w-[14rem] flex-1 rounded-[22px] border-2 border-line bg-surface px-5 py-4 shadow-[0_4px_0_var(--color-line)]">
            <p className="text-sm font-bold text-ink-muted">{checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} says</p>
            {p.busy && !lastWaiter ? <p className="font-display text-3xl text-ink-muted">…</p> : (
              <>
                <p lang="es" className="font-display text-3xl leading-tight sm:text-4xl">{lastWaiter?.es}</p>
                {lastWaiter?.en && <p className="mt-1 text-ink-muted">{lastWaiter.en}</p>}
                {lastWaiter && <button type="button" onClick={() => speak(lastWaiter.es, true)} className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink"><Icon name="play" size={14} /> Hear it slowly</button>}
              </>
            )}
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
              {p.hint && <p className="w-full rounded-2xl bg-primary-soft px-4 py-2.5 text-center">Try saying <strong lang="es" className="text-accent-ink">“{"hint" in cur && cur.hint ? cur.hint : cur.you}”</strong>{p.native && " · You can say it in simple English once."}</p>}
              <button type="button" onClick={p.onSay} disabled={p.busy} aria-label="Tap to speak" className="grid size-24 place-items-center rounded-full bg-primary text-on-primary shadow-[0_6px_0_#7559d6] transition-transform active:translate-y-1.5 active:shadow-none disabled:opacity-60">
                <Icon name="mic" size={40} />
              </button>
              <p className="text-ink-muted">{p.busy ? "Listening…" : "Tap the mic and answer out loud"}</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="secondary" size="lg" onClick={p.onHint} disabled={p.busy}><Icon name="hint" size={18} /> Hint</Button>
                <Button variant="secondary" size="lg" onClick={p.onNative} disabled={p.native || p.busy}>{p.native ? "English used" : "Help in English (once)"}</Button>
                <Button variant="ghost" size="lg" onClick={p.onSkip} disabled={p.busy}>Skip</Button>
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

function Result({ cp: checkpoint, uid, done, onRetry }: { cp: CheckpointDef; uid: number; done: string[]; onRetry: () => void }) {
  const n = done.length;
  useEffect(() => { if (n === 4) { passCheckpoint(uid); sfx.fanfare(); } }, [n, uid]);
  const nextId = uid < allUnits.length ? uid + 1 : null;
  const kind = n === 4 ? "all" : n >= 2 ? "most" : "few";
  const head = {
    all: { t: `Unit complete! ${checkpoint.headline}`, d: nextId ? `Nice work. Unit ${nextId} is unlocked and your can-do goal is saved.` : "Nice work. You finished the whole level and your can-do goal is saved.", mood: "grin" as const },
    most: { t: "Almost! Practise these 3 things", d: "You did most of it. A short targeted review built from your own mistakes, then try again.", mood: "smile" as const },
    few: { t: "Good start. Let’s warm up first", d: "A little more practice will make this easier. Repeat one or two lessons, with your weak phrases marked.", mood: "calm" as const },
  }[kind];
  return (
    <div className="grid gap-4">
      {kind === "all" && <Confetti count={70} />}
      <section className={cx(panel, "text-center")}>
        <Buddy kind="maya" mood={head.mood} pose={kind === "all" ? "cheer" : "wave"} prop={kind === "all" ? "medal" : undefined} className="mx-auto w-32" />
        <p className="mt-2 text-ink-muted">{n} of 4 tasks done</p>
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
          {kind === "most" && <Link href="/review?mode=targeted" className={buttonClasses("primary", "xl")}>Start targeted review · 3–5 min</Link>}
          {kind === "few" && <Link href="/lesson" className={buttonClasses("primary", "xl")}>{checkpoint.repeat}</Link>}
          <Button variant="secondary" size="xl" onClick={onRetry}>Try again · new menu</Button>
        </div>
      </section>

      <section className={panel} aria-labelledby="rep-title">
        <h2 id="rep-title" className="font-display text-2xl">Your report</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg text-success">Done well</h3>
            <ul className="mt-2 grid gap-1.5">
              {checkpoint.done.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg">Pace and pauses</h3>
            <p className="mt-2 text-ink-muted">Steady pace. Two short pauses, and the waiter waited.</p>
          </div>
        </div>
        <h3 className="mt-5 font-display text-lg">One thing to practise</h3>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-warning-soft p-4">
          <p lang="es" className="text-lg"><span className="text-danger line-through">{checkpoint.slip.wrong}</span> → <strong className="font-medium text-success">{checkpoint.slip.right}</strong>{checkpoint.slip.tail}</p>
          <span className="text-sm text-ink-muted">Moves to tomorrow’s review</span>
        </div>
        <h3 className="mt-5 font-display text-lg">New words you used</h3>
        <p lang="es" className="mt-2 flex flex-wrap gap-2">{checkpoint.words.map((w) => <Chip key={w} tone="blue">{w}</Chip>)}</p>
      </section>
    </div>
  );
}
