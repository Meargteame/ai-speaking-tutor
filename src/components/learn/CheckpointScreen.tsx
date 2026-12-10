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
        <Buddy kind="sunny" mood="grin" className="w-20 shrink-0" />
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
      <h2 className="mt-6 font-display text-xl">How the waiter helps</h2>
      <ul className="mt-2 grid gap-1.5 text-ink-muted">
        <li>• The waiter speaks slowly and only uses words from this unit.</li>
        <li>• A hint button shows a useful phrase. You can switch to English once.</li>
        <li>• The waiter waits through long pauses and rephrases if you’re stuck.</li>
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
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [count, p.busy]);
  const over = p.msgs.length > 0 && p.msgs[p.msgs.length - 1].es === checkpoint.closing.waiter;
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
      <section aria-label="Conversation" className={cx(panel, "flex min-h-[420px] flex-col p-4 sm:p-6")}>
        <ul className="flex flex-1 flex-col gap-3" aria-live="polite">
          {p.msgs.map((m, i) => (
            <li key={i} className={cx("max-w-[85%]", m.who === "you" ? "self-end" : "self-start")}>
              <div className={cx("rounded-2xl px-4 py-3", m.who === "you" ? "bg-primary text-on-primary" : "bg-surface-2")}>
                <p lang="es" className="text-lg">{m.es}</p>
                {m.en && <p className="text-sm text-ink-muted">{m.en}</p>}
              </div>
              {m.who === "waiter" && <button type="button" onClick={() => speak(m.es, true)} className="mt-1 text-sm text-accent-ink underline">Hear it slowly</button>}
              {m.note && <p className="mt-1 text-sm text-ink-muted">{m.note}</p>}
            </li>
          ))}
          {p.busy && <li className="self-start rounded-2xl bg-surface-2 px-4 py-3 text-ink-muted">…</li>}
          <div ref={end} />
        </ul>

        {!over ? (
          <div className="mt-4 border-t border-line pt-4">
            {p.hint && <p className="mb-3 rounded-xl bg-primary-soft px-4 py-2.5">Hint: try <strong lang="es" className="font-medium text-accent-ink">“{"hint" in cur ? cur.hint : cur.you}”</strong>{p.native && " · In English: say it with what you already know."}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <Button size="xl" onClick={p.onSay} disabled={p.busy} aria-label="Tap to speak"><Icon name="mic" size={22} /> Speak</Button>
              <Button variant="secondary" size="xl" onClick={p.onHint} disabled={p.busy}><Icon name="hint" size={20} /> Hint</Button>
              <Button variant="ghost" size="xl" onClick={p.onNative} disabled={p.native || p.busy}>{p.native ? "English used" : "Help in English (once)"}</Button>
              <Button variant="ghost" size="xl" onClick={p.onSkip} disabled={p.busy}>Skip</Button>
            </div>
          </div>
        ) : (
          <div className="mt-4"><Button size="xl" fullWidth onClick={p.onFinish}>See how it went</Button></div>
        )}
      </section>

      <aside aria-label="Tasks" className={cx(panel, "h-fit p-4")}>
        <h2 className="font-display text-lg">Tasks</h2>
        <ul className="mt-3 grid gap-2">
          {checkpoint.tasks.map((k) => {
            const ok = p.done.includes(k.id);
            return (
              <li key={k.id} className="flex items-center gap-2.5">
                <span className={cx("grid size-6 shrink-0 place-items-center rounded-full", ok ? "" : "border-2 border-control")} style={ok ? { background: "var(--color-success)", color: "#ffffff" } : undefined}>
                  {ok && <Icon name="check" size={14} strokeWidth={3} />}
                </span>
                <span className={cx(ok && "text-success")}>{k.label}</span>
              </li>
            );
          })}
        </ul>
      </aside>
    </div>
  );
}

function Result({ cp: checkpoint, uid, done, onRetry }: { cp: CheckpointDef; uid: number; done: string[]; onRetry: () => void }) {
  const n = done.length;
  useEffect(() => { if (n === 4) passCheckpoint(uid); }, [n, uid]);
  const nextId = uid < allUnits.length ? uid + 1 : null;
  const kind = n === 4 ? "all" : n >= 2 ? "most" : "few";
  const head = {
    all: { t: `Unit complete! ${checkpoint.headline}`, d: nextId ? `Nice work. Unit ${nextId} is unlocked and your can-do goal is saved.` : "Nice work. You finished the whole level and your can-do goal is saved.", mood: "grin" as const },
    most: { t: "Almost! Practise these 3 things", d: "You did most of it. A short targeted review built from your own mistakes, then try again.", mood: "smile" as const },
    few: { t: "Good start. Let’s warm up first", d: "A little more practice will make this easier. Repeat one or two lessons, with your weak phrases marked.", mood: "calm" as const },
  }[kind];
  return (
    <div className="grid gap-4">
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
