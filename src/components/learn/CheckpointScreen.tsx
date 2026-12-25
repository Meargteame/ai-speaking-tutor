"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { castRoles } from "@/components/buddy/Cast";
import { pageClass } from "@/components/layout/AppNav";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { CheckpointDef } from "@/lib/course";
import { activeCourseId, useActiveCourse } from "@/lib/courseStore";
import { addFacts, getFacts } from "@/lib/memory";
import { attemptsFor, saveAttempt, scoreOf, useAttempts, type Attempt } from "@/lib/checkpointStore";
import { GUEST_LESSON_LIMIT, addToReview, passCheckpoint, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { heardAny, listenMessage, useCanListen, useListen } from "@/lib/listen";
import { usePracticeClock } from "@/lib/practiceClock";
import { useOnline } from "@/lib/online";
import { useSpeakingPause } from "@/lib/speakingPause";
import { sfx } from "@/lib/sfx";
import { Confetti } from "@/components/ui/Confetti";
import { speak, speakAs } from "@/lib/speak";
import { SignUpWall } from "./gates";
import { CantSpeakButton, Chip, FlowBar, SpeakingPaused, panel } from "./ui";

type Msg = { who: "waiter" | "you"; es: string; en?: string; note?: string };
type Correction = { youSaid: string; tryInstead: string; en: string; why: string };
type AiTurn = { reply: { es: string; en: string }; hint?: string; met: string[]; evidence: Record<string, string>; correction: Correction | null; facts?: string[]; over: boolean; autoHint?: boolean; stuck?: number };

/** Ask the AI partner/grader for the next turn. Null means "not available": the caller falls back to the script. */
async function callAI(unitId: number, history: Msg[], said: string | null, done: string[], mode: Attempt["mode"], stuck = 0): Promise<AiTurn | null> {
  try {
    const res = await fetch("/api/checkpoint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: activeCourseId(), unitId, history: history.map((m) => ({ who: m.who, es: m.es })), said, done, facts: getFacts(), mode, stuck }),
    });
    return res.ok ? ((await res.json()) as AiTurn) : null;
  } catch { return null; }
}
type Phase = "setup" | "play" | "result";

/** The unit checkpoint: a short role-play, answered out loud. A challenge to win, not an exam to fail. */
export function CheckpointScreen() {
  const { current, guestLessons } = useCourse();
  const course = useActiveCourse();
  const { signedIn, pending } = useAccount();
  const [lockedId, setLockedId] = useState<number | null>(null);
  const uid = lockedId ?? current?.id ?? 1;
  const checkpoint = course.checkpointFor(uid);
  const [phase, setPhase] = useState<Phase>("setup");
  const [turn, setTurn] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [hintShown, setHintShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const [starting, setStarting] = useState(false);
  const [ai, setAi] = useState(false);
  const [aiHint, setAiHint] = useState("");
  const [aiError, setAiError] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [evidence, setEvidence] = useState<Record<string, string>>({});
  const [corrections, setCorrections] = useState<Correction[]>([]);
  const [mode, setMode] = useState<Attempt["mode"]>("guided");
  const [hintsUsed, setHintsUsed] = useState(0);
  const [skips, setSkips] = useState(0);
  const clock = usePracticeClock(phase === "play");
  const [stuck, setStuck] = useState(0);
  const t = checkpoint.turns;

  const start = async () => {
    clock.take(); // start from zero
    setLockedId(uid);
    setStarting(true);
    // Try the live AI partner; if it isn't available, play the scripted checkpoint instead.
    const first = await callAI(uid, [], null, [], mode);
    setStarting(false);
    setPhase("play");
    if (first) {
      setAi(true);
      setAiHint(first.hint ?? "");
      setMsgs([{ who: "waiter", es: first.reply.es, en: first.reply.en }]);
      speakAs(checkpoint.kind, first.reply.es, true);
    } else {
      setAi(false);
      setMsgs([{ who: "waiter", es: t[0].waiter, en: t[0].en }]);
      speakAs(checkpoint.kind, t[0].waiter, true);
    }
  };

  /** AI mode: send what the learner said (or "" for a skip), tick off tasks, show the partner's reply. */
  const answerAI = async (said: string) => {
    const history = msgs;
    const learner: Msg = said ? { who: "you", es: said } : { who: "you", es: "…", note: "You passed on this one. That’s fine." };
    setMsgs((m) => [...m, learner]);
    setBusy(true);
    setAiError(null);
    const r = await callAI(uid, history, said, done, mode, stuck);
    if (!r) {
      setMsgs((m) => m.slice(0, -1));
      setBusy(false);
      setAiError("The line dropped for a moment. Say it again.");
      return;
    }
    if (r.met.length) { sfx.right(); setDone((d) => [...new Set([...d, ...r.met])]); setEvidence((e) => ({ ...e, ...r.evidence })); }
    if (r.facts?.length) addFacts(r.facts);
    if (r.correction) setCorrections((c) => [...c, r.correction!]);
    setMsgs((m) => [...m, { who: "waiter", es: r.reply.es, en: r.reply.en }]);
    speakAs(checkpoint.kind, r.reply.es, true);
    setAiHint(r.hint ?? "");
    setStuck(r.stuck ?? 0);
    // Stuck for a couple of turns: the hint appears by itself (it doesn't count as a hint used).
    setHintShown(!!r.autoHint && !!r.hint);
    setBusy(false);
    if (r.over) setFinished(true);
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
      speakAs(checkpoint.kind, line.es, true);
      setBusy(false);
      setHintShown(false);
      if (nxt) setTurn(turn + 1); else setTimeout(() => setPhase("result"), 1800);
    }, 700);
  };

  const retry = () => { setPhase("setup"); setTurn(0); setMsgs([]); setDone([]); setHintShown(false); setBusy(false); setAi(false); setAiHint(""); setAiError(null); setFinished(false); setEvidence({}); setCorrections([]); setHintsUsed(0); setSkips(0); setStuck(0); };
  // Next keeps this page alive (hidden) after you leave it: start over next time.
  useLayoutEffect(() => () => { setPhase("setup"); setTurn(0); setMsgs([]); setDone([]); setHintShown(false); setBusy(false); setLockedId(null); setAi(false); setAiHint(""); setAiError(null); setFinished(false); setEvidence({}); setCorrections([]); setHintsUsed(0); setSkips(0); setStuck(0); }, []);

  const progress = phase === "setup" ? 0 : phase === "result" ? 1 : ai ? Math.min(0.95, 0.1 + done.length / checkpoint.tasks.length * 0.85) : (turn + 0.5) / t.length;
  const gated = !pending && !signedIn && guestLessons >= GUEST_LESSON_LIMIT && phase === "setup";
  const ready = !current || (current.lessonsDone >= current.lessons.length) || lockedId !== null;
  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/course" title={`Checkpoint · ${checkpoint.title}`} progress={progress} />
      <div className={cx(pageClass, "flex-1 py-6 sm:py-10")}>
        <div className="mx-auto max-w-[760px]">
          {gated ? <SignUpWall next="/checkpoint" /> : (
            <>
              {phase === "setup" && <Setup cp={checkpoint} uid={uid} mode={mode} onMode={setMode} ready={ready} starting={starting} onStart={() => { void start(); }} />}
              {phase === "play" && (
                <Play cp={checkpoint} msgs={msgs} done={done} turn={turn} busy={busy} hint={hintShown}
                  ai={ai} aiHint={aiHint} aiError={aiError} finished={finished} challenge={mode === "challenge"}
                  onHint={() => { if (!hintShown) setHintsUsed((n) => n + 1); setHintShown(true); }} onAnswer={ai ? (said) => { void answerAI(said); } : advance} onSkip={() => { setSkips((n) => n + 1); if (ai) void answerAI(""); else advance(null); }}
                  onFinish={() => setPhase("result")} />
              )}
              {phase === "result" && <Result cp={checkpoint} uid={uid} mode={mode} hints={hintsUsed} skips={skips} ai={ai} done={done} msgs={msgs} evidence={evidence} corrections={corrections} takeMinutes={clock.take} onRetry={retry} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Setup({ cp: checkpoint, uid, mode, onMode, ready, starting, onStart }: { cp: CheckpointDef; uid: number; mode: Attempt["mode"]; onMode: (m: Attempt["mode"]) => void; ready: boolean; starting: boolean; onStart: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const history = attemptsFor(useAttempts(), uid);
  const best = history.reduce((m, a) => Math.max(m, a.score), 0);
  const last = history[history.length - 1];
  const focus = !last ? null : last.tasks < last.total ? "Finish every task" : last.hints > 0 ? "Try it without hints" : last.fixes > 0 ? "Clean up the small mistakes" : "Try Challenge mode for a top score";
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
      {history.length > 0 && (
        <div className="mt-6 rounded-2xl bg-primary-soft px-5 py-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="font-display text-xl">Your attempts</h2><p className="text-sm text-ink-muted">Best {best}/100 · {history.length} {history.length === 1 ? "try" : "tries"}</p></div>
          <div className="mt-3 flex items-end gap-1.5" role="img" aria-label="Scores of your recent attempts">
            {history.slice(-8).map((a, i) => <div key={i} title={`${a.score}/100 · ${new Date(a.at).toLocaleDateString()}`} className="flex-1 rounded-t-md bg-primary" style={{ height: `${Math.max(8, a.score * 0.6)}px` }} />)}
          </div>
          {focus && <p className="mt-3"><strong>Focus this time:</strong> {focus}.</p>}
        </div>
      )}
      <h2 className="mt-6 font-display text-xl">Choose a mode</h2>
      <div role="radiogroup" aria-label="Mode" className="mt-2 grid gap-2 sm:grid-cols-2">
        {([["guided", "Guided", "Hints are available. Good for the first try."], ["challenge", "Challenge", "No hints. For a top score."]] as const).map(([k, t, d]) => (
          <button key={k} type="button" role="radio" aria-checked={mode === k} onClick={() => onMode(k)} className={cx("rounded-2xl border-2 px-4 py-3 text-left transition-colors", mode === k ? "border-primary bg-primary-soft" : "border-line hover:bg-surface-2")}>
            <span className="block font-display text-lg">{t}</span><span className="text-ink-muted">{d}</span>
          </button>
        ))}
      </div>
      <h2 className="mt-6 font-display text-xl">Warm up with the words</h2>
      <p lang={lang} className="mt-2 flex flex-wrap gap-2">{checkpoint.words.map((w) => <button key={w} type="button" onClick={() => speak(w, true)} className="rounded-full bg-surface-2 px-3.5 py-1.5 font-bold hover:bg-primary-soft">{w}</button>)}</p>
      <h2 className="mt-6 font-display text-xl">How it works</h2>
      <ul className="mt-2 grid gap-1.5 text-ink-muted">
        <li>• {checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} speaks slowly and only uses words from this unit.</li>
        <li>• Answer out loud in your own words. {mode === "guided" ? "A hint shows a phrase you can use." : "No hints in Challenge mode."}</li>
        <li>• If you’re stuck, skip a task. Retries are unlimited.</li>
        <li>• Can’t speak right now? Tap “Can’t speak now” and type your answers instead.</li>
      </ul>
      {!ready && <p className="mt-6 rounded-2xl bg-warning-soft p-4 text-ink">This is a preview: finish the unit’s lessons first, then the checkpoint counts.</p>}
      <div className="mt-8"><Button size="xl" fullWidth onClick={onStart} disabled={starting}><Icon name="play" size={20} /> {starting ? `Calling ${checkpoint.who}…` : ready ? "Start the challenge" : "Try it anyway"}</Button></div>
    </section>
  );
}

function Play(p: {
  cp: CheckpointDef;
  msgs: Msg[]; done: string[]; turn: number; busy: boolean; hint: boolean;
  ai: boolean; aiHint: string; aiError: string | null; finished: boolean; challenge: boolean;
  onHint: () => void; onAnswer: (said: string) => void; onSkip: () => void; onFinish: () => void;
}) {
  const checkpoint = p.cp;
  const { meta } = useActiveCourse();
  const cur = checkpoint.turns[Math.min(p.turn, checkpoint.turns.length - 1)];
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
  const over = p.ai ? p.finished : p.msgs.length > 0 && p.msgs[p.msgs.length - 1].es === checkpoint.closing.waiter;
  const lastWaiter = [...p.msgs].reverse().find((m) => m.who === "waiter");
  const earlier = p.msgs.filter((m) => m !== lastWaiter);
  const waiting = p.busy || listening || checking;

  const check = (alternatives: string[], wrote = false) => {
    if (p.ai) { setProblem(null); setTyped(""); p.onAnswer(alternatives[0]); return; } // the grader decides, not a keyword list
    if (heardAny(alternatives, cur.keys)) {
      sfx.right();
      setProblem(null); setMisses(0); setTyped("");
      p.onAnswer(alternatives[0]);
    } else {
      sfx.miss();
      const n = misses + 1;
      setMisses(n);
      setProblem(`${wrote ? "You wrote" : "I heard"} “${alternatives[0]}”. ${checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} didn’t quite get that. Try again${n >= 2 && !p.challenge ? ", or use the hint" : ""}.`);
      if (n >= 2 && !p.challenge) p.onHint();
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

      <section aria-label="Scene" className="overflow-hidden rounded-[28px] border-2 border-line" style={{ background: checkpoint.tint }}>
        <div className="flex flex-wrap items-end gap-4 px-5 pt-6 sm:px-8">
          <div className={cx("w-28 shrink-0 sm:w-36", p.busy && "animate-bob")}>
            <Buddy kind={checkpoint.kind} mood={p.busy ? "think" : over ? "grin" : listening ? "listen" : "talk"} pose={over ? "cheer" : "wave"} prop={checkpoint.prop} className="w-full" />
          </div>
          <div className="relative mb-4 min-w-[14rem] flex-1 rounded-[22px] border-2 border-line bg-surface px-5 py-4">
            <p className="text-sm font-bold text-ink-muted">{checkpoint.who.charAt(0).toUpperCase() + checkpoint.who.slice(1)} says</p>
            <p lang={meta.htmlLang} className="font-display text-3xl leading-tight sm:text-4xl">{lastWaiter?.es}</p>
            {lastWaiter?.en && <p className="mt-1 text-ink-muted">{lastWaiter.en}</p>}
            {lastWaiter && <button type="button" onClick={() => speakAs(checkpoint.kind, lastWaiter.es, true)} className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-ink"><Icon name="play" size={14} /> Hear it again</button>}
            <span aria-hidden="true" className="absolute bottom-6 -left-2.5 size-4 rotate-45 border-b-2 border-l-2 border-line bg-surface" />
          </div>
        </div>

        <div className="mt-4 rounded-t-[24px] border-t-2 border-line bg-surface px-5 py-5 sm:px-8">
          {earlier.length > 0 && (
            <ul className="mb-4 grid max-h-40 gap-2 overflow-y-auto" aria-live="polite">
              {earlier.map((m, i) => (
                <li key={i} className={cx("max-w-[88%] rounded-2xl px-4 py-2", m.who === "you" ? "justify-self-end bg-primary text-on-primary" : "justify-self-start bg-surface-2")}>
                  <span lang={meta.htmlLang}>{m.es}</span>
                  {m.note && <span className="mt-0.5 block text-sm opacity-90">{m.note}</span>}
                </li>
              ))}
              <div ref={end} />
            </ul>
          )}
          {!over ? (
            <div className="grid justify-items-center gap-3">
              {!p.challenge && p.hint && (p.ai ? p.aiHint : true) && <p className="w-full rounded-2xl bg-primary-soft px-4 py-2.5 text-center">Try saying <strong lang={meta.htmlLang} className="text-accent-ink">“{p.ai ? p.aiHint : cur.hint ?? cur.you}”</strong></p>}
              {p.aiError && <p role="status" className="w-full rounded-2xl bg-warning-soft px-4 py-2.5 text-center text-ink">{p.aiError}</p>}
              {problem && <p role="status" className="w-full rounded-2xl bg-warning-soft px-4 py-2.5 text-center text-ink">{problem}</p>}
              {!typing ? (
                <>
                  <button type="button" onClick={() => { if (listening) stop(); else void talk(); }} disabled={p.busy || checking} aria-label={listening ? "Stop listening" : "Tap to speak"} className={cx("grid size-24 place-items-center rounded-full bg-primary text-on-primary shadow-[0_6px_0_#4a24a6] transition-[translate,box-shadow] enabled:hover:translate-y-[3px] enabled:hover:shadow-[0_3px_0_#4a24a6] enabled:active:translate-y-1.5 enabled:active:shadow-none disabled:opacity-60", (listening || checking) && "animate-pulse")}>
                    <Icon name={listening ? "stop" : "mic"} size={40} />
                  </button>
                  <p className="text-ink-muted">{listening ? "Listening… answer now" : checking ? "Checking what you said…" : p.busy ? "…" : "Tap the mic and answer out loud"}</p>
                </>
              ) : (
                <>
                  {paused || !online ? <SpeakingPaused className="w-full" note={`Type your answers in ${meta.language} for now.`} /> : <p className="text-ink-muted">{listenMessage.unsupported} Type your answers in {meta.language} instead.</p>}
                  <form className="flex w-full gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) check([typed.trim()], true); }}>
                    <input lang={meta.htmlLang} value={typed} onChange={(e) => setTyped(e.target.value)} disabled={p.busy} aria-label={`Your answer in ${meta.language}`} placeholder={`Type your answer in ${meta.language}`} autoComplete="off" className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
                    <Button type="submit" size="xl" disabled={p.busy || !typed.trim()}>Send</Button>
                  </form>
                </>
              )}
              <div className="flex flex-wrap justify-center gap-2">
                {!p.challenge && <Button variant="secondary" size="lg" onClick={p.onHint} disabled={waiting}><Icon name="hint" size={18} /> Hint</Button>}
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

function Result({ cp: checkpoint, uid, mode, hints, skips, ai, done, msgs, evidence, corrections, takeMinutes, onRetry }: { cp: CheckpointDef; uid: number; mode: Attempt["mode"]; hints: number; skips: number; ai: boolean; done: string[]; msgs: Msg[]; evidence: Record<string, string>; corrections: Correction[]; takeMinutes: () => number; onRetry: () => void }) {
  const course = useActiveCourse();
  const n = done.length;
  const total = checkpoint.tasks.length;
  const { current } = useCourse();
  const saved = useRef(false);
  const took = useRef<number | null>(null); // this run's minutes: taken once, used twice below
  // Only a run after the unit's lessons counts; a preview doesn't unlock anything.
  const counts = !current || current.id !== uid || current.lessonsDone >= current.lessons.length;
  useEffect(() => {
    if (saved.current || n !== total || !counts) return;
    saved.current = true;
    passCheckpoint(uid, (took.current ??= takeMinutes()));
    sfx.fanfare();
  }, [n, total, uid, counts, takeMinutes]);
  const attempts = useAttempts();
  const logged = useRef(false);
  const sc = scoreOf({ tasks: n, total, hints, fixes: corrections.length, mode });
  const before = attemptsFor(attempts, uid);
  const [prior] = useState(() => before.reduce((m, a) => Math.max(m, a.score), -1)); // best before this run
  useEffect(() => {
    if (logged.current) return;
    logged.current = true;
    saveAttempt(uid, { at: new Date().toISOString(), mode, tasks: n, total, hints, skips, fixes: corrections.length, turns: msgs.filter((m) => m.who === "you" && m.es !== "…").length, minutes: (took.current ??= takeMinutes()), score: sc.total, ai });
  }, [uid, mode, n, total, hints, skips, corrections.length, msgs, takeMinutes, sc.total, ai]);
  const [addedAll, setAddedAll] = useState(false);
  const nextId = uid < course.units.length ? uid + 1 : null;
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
        <p className="text-sm font-bold text-ink-muted">{castRoles.maya}</p>
        <p className="mt-2 text-ink-muted">{n} of {total} tasks done</p>
        <h1 className="mt-1 font-display text-4xl text-balance">{head.t}</h1>
        <p className="mx-auto mt-2 max-w-[34rem] text-ink-muted">{head.d}</p>
        <div className="mx-auto mt-5 grid max-w-md gap-3 rounded-2xl bg-surface-2 px-5 py-4 text-left">
          <div className="flex items-baseline justify-between"><p className="font-display text-4xl">{sc.total}<span className="text-lg text-ink-muted">/100</span></p>
            <p className="text-sm font-bold">{mode === "challenge" ? "Challenge mode" : "Guided mode"}{prior >= 0 ? (sc.total > prior ? ` · new best, +${sc.total - prior}` : sc.total === prior ? " · matches your best" : ` · best is ${prior}`) : ""}</p></div>
          {([["Tasks", sc.tasks, 60, `${n} of ${total} done`], ["On your own", sc.independence, 20, mode === "challenge" ? "No hints" : hints === 0 ? "No hints used" : `${hints} ${hints === 1 ? "hint" : "hints"} used`], ["Accuracy", sc.accuracy, 20, !ai ? "Full marks in practice mode" : corrections.length === 0 ? "Nothing to fix" : `${corrections.length} to fix`]] as const).map(([label, v, max, note]) => (
            <div key={label}><div className="flex justify-between text-sm"><span className="font-bold">{label}</span><span className="text-ink-muted">{note} · {v}/{max}</span></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-surface"><div className="h-full rounded-full bg-success" style={{ width: `${(v / max) * 100}%` }} /></div></div>
          ))}
        </div>
        <ul className="mx-auto mt-5 grid max-w-md gap-2 text-left">
          {checkpoint.tasks.map((k) => {
            const ok = done.includes(k.id);
            return (
              <li key={k.id} className={cx("flex items-center gap-3 rounded-xl px-4 py-2.5", ok ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}>
                <Icon name={ok ? "check" : "plus"} size={18} strokeWidth={2.75} /> <span>{k.label}{ok && evidence[k.id] && <span lang={course.meta.htmlLang} className="block text-sm font-normal opacity-80">“{evidence[k.id]}”</span>}</span>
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

      <section className={panel} aria-labelledby="next-title">
        <h2 id="next-title" className="font-display text-2xl">What to do next</h2>
        <ul className="mt-3 grid gap-2">
          {n < total && <li className="rounded-xl bg-surface-2 px-4 py-3"><strong>Finish the missing tasks.</strong> Review this unit’s phrases, then try again.</li>}
          {hints > 0 && mode === "guided" && <li className="rounded-xl bg-surface-2 px-4 py-3"><strong>You used {hints} {hints === 1 ? "hint" : "hints"}.</strong> Next time try Challenge mode for the full 20 points.</li>}
          {corrections.length > 0 && <li className="rounded-xl bg-surface-2 px-4 py-3"><strong>Add your fixes to review</strong> so they come back before you forget them.</li>}
          {n === total && hints === 0 && corrections.length === 0 && <li className="rounded-xl bg-surface-2 px-4 py-3"><strong>Clean run.</strong> Talk about this topic freely with {course.meta.partner} in Free talk.</li>}
          <li className="rounded-xl bg-surface-2 px-4 py-3"><strong>Sounds tripped you up?</strong> <Link href="/sound-clinic" className="font-bold text-accent-ink underline">Open the Sound clinic</Link>.</li>
        </ul>
        <div className="mt-4">{addedAll ? <span className="text-success">All of this unit’s phrases are in your review.</span> : <Button variant="secondary" size="lg" onClick={() => { course.unitPhrases(uid).forEach((ph) => addToReview(ph)); setAddedAll(true); }}>Add this unit’s phrases to review</Button>}</div>
      </section>

      {corrections.length > 0 && (
        <section className={panel} aria-labelledby="fix-title">
          <h2 id="fix-title" className="font-display text-2xl">Worth fixing</h2>
          <p className="text-ink-muted">Small things, not mistakes to worry about. Add any to your review.</p>
          <ul className="mt-4 grid gap-3">
            {corrections.slice(0, 3).map((c) => <FixRow key={c.tryInstead} c={c} />)}
          </ul>
        </section>
      )}

      {said.length > 0 && (
        <section className={panel} aria-labelledby="rep-title">
          <h2 id="rep-title" className="font-display text-2xl">What you said</h2>
          <ul className="mt-3 grid gap-2">
            {said.map((m, i) => <li key={i} lang={course.meta.htmlLang} className="rounded-xl bg-surface-2 px-4 py-2.5">“{m.es}”</li>)}
          </ul>
          <h3 className="mt-5 font-display text-lg">Words from this unit</h3>
          <p lang={course.meta.htmlLang} className="mt-2 flex flex-wrap gap-2">{checkpoint.words.map((w) => <Chip key={w} tone="blue">{w}</Chip>)}</p>
        </section>
      )}
    </div>
  );
}

function FixRow({ c }: { c: Correction }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [added, setAdded] = useState(false);
  return (
    <li className="rounded-xl bg-surface-2 px-4 py-3">
      <p className="text-sm text-ink-muted">You said</p>
      <p lang={lang} className="line-through decoration-danger/60">{c.youSaid}</p>
      <p className="mt-2 text-sm text-ink-muted">Try instead</p>
      <p lang={lang} className="text-lg text-accent-ink">{c.tryInstead} <span className="text-sm text-ink-muted">· {c.en}</span></p>
      <p className="mt-1 text-ink">{c.why}</p>
      <div className="mt-2">
        {added
          ? <span className="inline-flex items-center gap-1.5 text-success"><Icon name="check" size={16} strokeWidth={2.75} /> Added to your review</span>
          : <Button variant="soft" size="md" onClick={() => { addToReview({ es: c.tryInstead, en: c.en }); setAdded(true); }}><Icon name="plus" size={16} /> Add to review</Button>}
      </div>
    </li>
  );
}
