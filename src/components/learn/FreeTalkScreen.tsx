"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePreloadCast } from "@/components/buddy/Cast";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { cx } from "@/lib/cx";
import { listenMessage, useCanListen, useListen } from "@/lib/listen";
import { addFacts, forgetFact, getFacts, useFacts } from "@/lib/memory";
import { useOpenPractice } from "@/lib/practiceClock";
import { addToReview, useCourse, wholeMinutes } from "@/lib/progressStore";
import { rehearsalScene, rehearsalUnit, rehearse } from "@/lib/rehearsal";
import { sfx } from "@/lib/sfx";
import { speak, speakAs } from "@/lib/speak";
import type { BuddyKind } from "@/components/buddy/Buddy";
import type { CheckpointDef, Scenario } from "@/lib/course";
import { activeCourseId, useActiveCourse } from "@/lib/courseStore";
import { clearSessions, commonFixes, saveSession, useSessions } from "@/lib/talkStore";
import { artOf } from "./scenes";
import { AudioButtons, panel, PictureButton, spans, Stage, StagePage, StageTitle, type StageArt } from "./ui";

type Fix = { youSaid: string; tryInstead: string; en: string; why: string };
type Msg = { who: "lucia" | "you"; es: string; en?: string; fix?: Fix | null; live?: boolean };
type Done = { reply: { es: string; en: string }; correction?: Fix | null; facts?: string[]; goalsMet?: string[] };
type Gate = "ok" | "sign-in" | "premium" | "down";

/* Before a talk: Maya takes her key at a hotel desk, one of the situations below. During it she reacts instead. */
const chatScene: StageArt = { src: "/talk/maya-key.webp", w: 1000, h: 526 };

const topicsWith = (partner: string): { id: string; label: string; blurb: string; picture: string }[] => [
  { id: "Introduce yourself", label: "Introduce yourself", blurb: "Name, where you’re from, what you do", picture: "/illustrations/unit-hello.webp" },
  { id: "Order food and drinks", label: "Café and food", blurb: "Order, pay, say what you like", picture: "/illustrations/unit-cafe.webp" },
  { id: "My day", label: "My day", blurb: "Your routine and work", picture: "/illustrations/unit-11.webp" },
  { id: "Family and friends", label: "Family and friends", blurb: "Talk about the people in your life", picture: "/illustrations/unit-7.webp" },
  { id: "Travel", label: "Travel", blurb: "Directions, hotels, plans for a trip", picture: "/illustrations/unit-20.webp" },
  { id: "Anything you like", label: "Surprise me", blurb: `${partner} picks something easy`, picture: "/illustrations/unit-25.webp" },
];


function Bubble({ m, showEn, who }: { m: Msg; showEn: boolean; who?: BuddyKind }) {
  const lang = useActiveCourse().meta.htmlLang;
  const you = m.who === "you";
  return (
    <li className={cx("max-w-[88%]", you && "ml-auto")}>
      {/* What she says is the page's own text, large; what you say is in a bubble. */}
      <div className={cx(you && "rounded-[22px] rounded-br-md bg-primary px-5 py-3 text-on-primary")}>
        <p lang={lang} className={cx("font-bold", you ? "text-lg" : "text-xl")}>{m.es}</p>
        {showEn && m.en && <p className={cx("mt-0.5", you ? "text-sm" : "text-ink-muted")}>{m.en}</p>}
        {!you && <div className="mt-2"><AudioButtons text={m.es} who={who} /></div>}
      </div>
      {m.fix && <FixNote fix={m.fix} />}
    </li>
  );
}


function FixNote({ fix }: { fix: Fix }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [added, setAdded] = useState(false);
  return (
    <div className="mt-2 rounded-2xl bg-primary-soft px-4 py-3 text-sm">
      <p className="font-bold text-accent-ink">A small fix</p>
      <p className="mt-0.5"><span lang={lang} className="text-ink-muted line-through">{fix.youSaid}</span> → <strong lang={lang} className="text-accent-ink">{fix.tryInstead}</strong> <span className="text-ink-muted">· {fix.en}</span></p>
      <p className="mt-0.5">{fix.why}</p>
      {added ? <p className="mt-1 text-success">Added to your review</p>
        : <button type="button" className="mt-1 font-bold text-accent-ink underline" onClick={() => { addToReview({ es: fix.tryInstead, en: fix.en }); setAdded(true); }}>Add to review</button>}
    </div>
  );
}

/** The free role-play being played: a checkpoint's script (see rehearsal.ts), and which of its turns is next. */
type Script = { cp: CheckpointDef; step: number; misses: number; over: boolean };
const upper = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/**
 * Open conversation with Maya. Premium: the server decides who is allowed in.
 * One role-play is free for everyone, because it runs from a script.
 */
export function FreeTalkScreen() {
  const course = useActiveCourse();
  const { scenarios, meta, taste } = course;
  const { units } = useCourse();
  const freeUnit = rehearsalUnit(units);
  const [script, setScript] = useState<Script | null>(null);
  const { signedIn, pending } = useAccount();
  const premium = usePremium();
  const canListen = useCanListen();
  const { listen, listening, checking } = useListen();
  const facts = useFacts();
  const sessions = useSessions();
  const [topic, setTopic] = useState<string | null>(null);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [mode, setMode] = useState<"scenarios" | "open" | "past">("scenarios");
  const [ideas, setIdeas] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const sessionMinutes = useRef(0);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [gate, setGate] = useState<Gate>("ok");
  const [note, setNote] = useState<string | null>(null);
  const [showEn, setShowEn] = useState(false);
  const [ended, setEnded] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const practice = useOpenPractice(topic !== null && !ended);
  const logTime = () => { sessionMinutes.current += practice.log(); };

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  const send = async (said: string | null, history: Msg[], t: string, sc: Scenario | null = scenario, doneGoals: string[] = goals) => {
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch("/api/talk", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course: activeCourseId(), history: history.map((m) => ({ who: m.who, es: m.es })), said, facts: getFacts(), topic: t, scenario: sc?.id, done: doneGoals, stream: true }),
      });
      if (res.status === 401) { setGate("sign-in"); setTopic(null); return; }
      if (res.status === 402) { setGate("premium"); setTopic(null); return; }
      if (res.status === 503) { setGate("down"); setTopic(null); return; }
      if (res.status === 429) { const j = (await res.json()) as { message?: string }; setNote(j.message ?? `${meta.partner} needs a short break. Try again in a minute.`); return; }
      // The reply streams in as NDJSON: show Maya's words as they are written.
      let r: Done | null = null;
      if (res.ok && res.body) {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          let nl: number;
          while ((nl = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, nl).trim();
            buf = buf.slice(nl + 1);
            if (!line) continue;
            const ev = JSON.parse(line) as { t: "es"; es: string } | ({ t: "done" } & Done) | { t: "error"; error: string };
            if (ev.t === "es") {
              setMsgs((m) => (m.at(-1)?.live ? [...m.slice(0, -1), { ...m.at(-1)!, es: ev.es }] : [...m, { who: "lucia", es: ev.es, live: true }]));
            } else if (ev.t === "done") {
              r = ev;
            } else if (ev.error === "busy") {
              setNote(`${meta.partner} needs a short break. Try again in a minute.`);
            }
          }
        }
      }
      if (!r) {
        setMsgs((m) => (m.at(-1)?.live ? m.slice(0, -1) : m));
        setNote((n) => n ?? `${meta.partner} lost the line for a moment. Say that again.`);
        return;
      }
      if (r.facts?.length) addFacts(r.facts);
      if (r.goalsMet?.length) { const met = r.goalsMet; setGoals((g) => [...new Set([...g, ...met])]); }
      setMsgs((m) => {
        const next = [...m];
        if (next.at(-1)?.live) next.pop();
        if (r.correction && next.length && next[next.length - 1].who === "you") next[next.length - 1] = { ...next[next.length - 1], fix: r.correction };
        return [...next, { who: "lucia", es: r!.reply.es, en: r!.reply.en }];
      });
      speak(r.reply.es, true);
    } catch {
      setNote(`Couldn’t reach ${meta.partner}. Check your connection.`);
    } finally {
      setBusy(false);
    }
  };

  const beginFree = () => {
    const { cp, scene } = rehearsalScene(course, freeUnit);
    const [first] = cp.turns;
    setScript({ cp, step: 0, misses: 0, over: false });
    setTopic(scene.title); setScenario(scene); setGoals([]); setEnded(false); setIdeas(false); setNote(null); setTyped("");
    sessionMinutes.current = 0;
    setMsgs([{ who: "lucia", es: first.waiter, en: first.en }]);
    speakAs(cp.kind, first.waiter, true);
  };
  /** An answer in the free role-play: checked and answered from the script. */
  const answerFree = (s: Script, said: string[]) => {
    logTime();
    const r = rehearse(s.cp, s.step, said);
    if (!r) {
      sfx.miss();
      setNote(`${upper(s.cp.who)} didn’t quite get “${said[0]}”. ${s.misses ? "Here’s an idea you can use." : "Try saying it another way."}`);
      if (s.misses) setIdeas(true);
      setScript({ ...s, misses: s.misses + 1 });
      return;
    }
    sfx.right();
    setNote(null); setTyped(""); setIdeas(false);
    setGoals((g) => [...new Set([...g, r.goal])]);
    setMsgs((m) => [...m, { who: "you", es: said[0] }, { who: "lucia", ...r.line }]);
    speakAs(s.cp.kind, r.line.es, true);
    setScript({ ...s, step: s.step + 1, misses: 0, over: r.over });
  };
  const reset = () => { setTopic(null); setScenario(null); setScript(null); setGoals([]); setMsgs([]); setNote(null); setEnded(false); };
  const begin = (t: string, sc: Scenario | null = null) => { setScript(null); setTopic(t); setScenario(sc); setGoals([]); setMsgs([]); setEnded(false); setIdeas(false); sessionMinutes.current = 0; void send(null, [], t, sc, []); };
  const finish = () => {
    logTime();
    const fx = msgs.flatMap((m) => (m.fix ? [m.fix] : []));
    saveSession({ at: new Date().toISOString(), title: topic ?? "Free talk", scenario: script ? null : scenario?.id ?? null, turns: msgs.filter((m) => m.who === "you").length, minutes: sessionMinutes.current, goalsMet: goals.length, goalsTotal: scenario?.goals.length ?? 0, fixes: fx });
    setEnded(true);
  };
  const answer = (said: string, others: string[] = []) => {
    const text = said.trim();
    if (!text || busy || !topic) return;
    if (script) { if (!script.over) answerFree(script, [text, ...others]); return; }
    logTime();
    const history = msgs;
    setMsgs([...history, { who: "you", es: text }]);
    setTyped("");
    void send(text, history, topic);
  };
  const speakIt = async () => {
    setNote(null);
    const r = await listen();
    if (!r.ok) { setNote(listenMessage[r.reason]); return; }
    answer(r.alternatives[0], r.alternatives.slice(1));
  };

  const turns = msgs.filter((m) => m.who === "you").length;
  const fixes = msgs.flatMap((m) => (m.fix ? [m.fix] : []));
  const locked = !script && !pending && (!signedIn || gate === "sign-in" || gate === "premium");

  const down = gate === "down" && !script;

  usePreloadCast(); // her reaction changes as you talk

  const memory = (
    <section aria-labelledby="mem">
      <h2 id="mem" className="font-display text-2xl">What {meta.partner} remembers</h2>
      {facts.length === 0 ? <p className="mt-1 text-ink-muted">Nothing yet. Tell her about yourself and she’ll remember the small things.</p> : (
        <ul className="mt-3 flex flex-wrap gap-2">
          {facts.map((f) => (
            <li key={f} className="flex items-center gap-1.5 rounded-full bg-surface-2 py-1 pl-3 pr-1.5 text-sm">{f}
              <button type="button" aria-label={`Forget: ${f}`} onClick={() => forgetFact(f)} className="grid size-6 place-items-center rounded-full hover:bg-primary-soft">✕</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  const art = artOf(meta.id, freeUnit);
  /** The free role-play's box, wide, in the same grid as the others. */
  const freeButton = (
    <PictureButton span="col-span-5" picture={typeof art === "string" ? `/cast/${art}.webp` : art.src} title={course.checkpointFor(freeUnit).title} blurb="A short role-play, one line at a time" tag="Free" onClick={beginFree} />
  );
  const talking = !locked && !down && topic !== null && !ended;
  const stage = (
    <Stage art={!talking && !ended && !down ? chatScene : `${script?.cp.kind ?? "maya"}-${down ? "sad" : ended ? "cheer" : listening ? "listen" : busy ? "think" : "happy"}`}>
      {premium && !talking && <p className="mb-2"><span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-sm font-bold text-warning">★ Premium</span></p>}
      {talking ? (
        <>
          <StageTitle title={scenario?.title ?? topic} note={script ? script.cp.scene : scenario ? `${meta.partner} plays a role. Reach your goals in ${meta.language}.` : `Talk with ${meta.partner}, no goals.`} />
          {scenario && (
            <ul aria-label="Your goals" className="mt-4 grid gap-1.5 lg:mt-6 lg:gap-2.5">
              {scenario.goals.map((g) => {
                const ok = goals.includes(g.id);
                return <li key={g.id} className="flex items-center gap-2.5 font-bold lg:text-lg"><span className={cx("grid size-7 shrink-0 place-items-center rounded-full", ok ? "bg-success text-surface" : "bg-primary-soft text-accent-ink")}><Icon name={ok ? "check" : "plus"} size={15} strokeWidth={3} /></span>{g.label}{ok && <span className="sr-only"> (reached)</span>}</li>;
              })}
            </ul>
          )}
          {turns > 0 && <p className="mt-4 hidden text-ink-muted lg:block">{turns} {turns === 1 ? "turn" : "turns"} · {fixes.length} {fixes.length === 1 ? "fix" : "fixes"}</p>}
        </>
      ) : script ? (
        <StageTitle title={script.cp.title} note="That was a role-play from your course. Do it again any time." />
      ) : (
        <StageTitle title={`Free talk with ${meta.partner}`} note={`No script. Say anything in simple ${meta.language} and ${meta.partner} answers, then points out one thing to fix at a time.`} />
      )}
    </Stage>
  );

  return (
    <StagePage current="talk" stage={stage} fill={talking || (!locked && !down && topic === null)} fixed>
      {locked ? (
        <div>
          <section>
            <h2 className="font-display text-3xl">{!signedIn || gate === "sign-in" ? `Sign in to talk with ${meta.partner}` : "Premium: unlimited free talk"}</h2>
            <ul className="mt-4 grid gap-3">
              {["Open conversation, as long as you like", "A gentle correction after your turns, saved to review", `${meta.partner} remembers your name, city and hobbies`, "Pick a topic or let her surprise you"].map((t) => (
                <li key={t} className="flex gap-2"><Icon name="check" size={20} strokeWidth={2.75} className="mt-0.5 shrink-0 text-success" />{t}</li>
              ))}
            </ul>
            <Link href={!signedIn || gate === "sign-in" ? "/sign-in" : "/paywall"} className={cx(buttonClasses("primary", "lg"), "mt-6")}>
              {!signedIn || gate === "sign-in" ? "Sign in" : "See Premium"}
            </Link>
          </section>
          <section className="mt-8 border-t-2 border-line pt-6" aria-labelledby="free">
            <h2 id="free" className="font-display text-2xl">Try a role-play for free</h2>
            <div className="mt-3 grid grid-cols-5">{freeButton}</div>
          </section>
          <section className="mt-8 border-t-2 border-line pt-6" aria-labelledby="taste">
            <h2 id="taste" className="mb-3 font-display text-2xl">A taste</h2>
            <ol className="grid gap-5">{taste.map((t, i) => <Bubble key={i} m={{ who: t.who === "partner" ? "lucia" : "you", es: t.es, en: t.en }} showEn />)}</ol>
          </section>
        </div>
      ) : down ? (
        <div>
          <h2 className="font-display text-3xl">{meta.partner} isn’t available yet</h2>
          <p className="mt-1 text-ink-muted">The talk service isn’t switched on. Please try again later. This role-play still works:</p>
          <div className="mt-4 grid grid-cols-5">{freeButton}</div>
        </div>
      ) : !topic ? (
          <section aria-labelledby="pick" className="flex flex-1 flex-col">
            <div role="tablist" aria-label="Kind of conversation" className="flex flex-wrap gap-2">
              {([["scenarios", "Role-plays"], ["open", "Open chat"], ["past", "Your talks"]] as const).map(([v, l]) => <button key={v} role="tab" aria-selected={mode === v} type="button" onClick={() => setMode(v)} className={buttonClasses(mode === v ? "primary" : "secondary", "md")}>{l}</button>)}
            </div>
            <h2 id="pick" className="mt-5 font-display text-3xl lg:mt-4 short:lg:mt-3">{mode === "scenarios" ? "Pick a situation" : mode === "open" ? "What shall we talk about?" : "Your talks"}</h2>
            <p className="text-ink-muted">{mode === "scenarios" ? `${meta.partner} plays a role. You have three goals to reach, in ${meta.language}.` : mode === "open" ? "No goals, just conversation." : sessions.length > 0 ? "How your conversations went, and what to work on." : "Your conversations show up here after your first one."}</p>
            {mode !== "past" && (
              <>
                <div className="mt-4 grid grid-cols-5 gap-3 sm:gap-4 lg:flex-1 lg:auto-rows-fr short:lg:mt-3 short:lg:gap-3">
                  {mode === "scenarios" && freeButton}
                  {mode === "scenarios"
                    ? scenarios.map((x, k) => <PictureButton key={x.id} span={spans[k % spans.length]} picture={`/talk/${x.id}.webp`} title={x.title} blurb={x.blurb} onClick={() => begin(x.title, x)} />)
                    : topicsWith(meta.partner).map((t, k) => <PictureButton key={t.id} span={spans[k % spans.length]} picture={t.picture} title={t.label} blurb={t.blurb} onClick={() => begin(t.id)} />)}
                </div>
                <p className="mt-4 text-sm text-ink-muted lg:mt-3 lg:mb-2">Use the mic or type. You can stop whenever you like and see what to review.</p>
              </>
            )}

            {mode === "past" && sessions.length > 0 && (
              <div className="mt-6 grid gap-6">
                <section className={panel} aria-labelledby="prog">
                  <h2 id="prog" className="font-display text-2xl">Your conversations</h2>
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-surface-2 py-3"><dt className="text-sm text-ink-muted">Conversations</dt><dd className="font-display text-3xl">{sessions.length}</dd></div>
                    <div className="rounded-xl bg-surface-2 py-3"><dt className="text-sm text-ink-muted">Turns in {meta.language}</dt><dd className="font-display text-3xl">{sessions.reduce((n, x) => n + x.turns, 0)}</dd></div>
                    <div className="rounded-xl bg-surface-2 py-3"><dt className="text-sm text-ink-muted">Minutes</dt><dd className="font-display text-3xl">{wholeMinutes(sessions.reduce((n, x) => n + x.minutes, 0))}</dd></div>
                  </dl>
                  <ul className="mt-4 grid gap-2">
                    {sessions.slice(0, 5).map((x) => (
                      <li key={x.at} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 px-4 py-2.5">
                        <span><strong>{x.title}</strong> <span className="text-sm text-ink-muted">· {new Date(x.at).toLocaleDateString()}</span></span>
                        <span className="text-sm text-ink-muted">{x.goalsTotal > 0 ? `${x.goalsMet}/${x.goalsTotal} goals · ` : ""}{x.turns} turns · {x.fixes.length} {x.fixes.length === 1 ? "fix" : "fixes"}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <CommonFixes list={commonFixes(sessions)} />
                <div>{confirmClear ? <span className="flex items-center gap-2"><Button variant="ghost" size="md" onClick={() => setConfirmClear(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { clearSessions(); setConfirmClear(false); }}>Yes, clear history</Button></span> : <button type="button" onClick={() => setConfirmClear(true)} className="text-sm font-bold text-ink-muted underline">Clear conversation history</button>}</div>
              </div>
            )}
            {mode === "past" && <div className="mt-8 border-t-2 border-line py-6">{memory}</div>}
          </section>
      ) : ended ? (
        <div>
          <section aria-labelledby="sum">
            <h2 id="sum" className="font-display text-3xl">Nice talking, {turns} {turns === 1 ? "turn" : "turns"} in {meta.language}</h2>
            {scenario && <p className="mt-2 text-lg">{goals.length === scenario.goals.length ? "You reached every goal." : `You reached ${goals.length} of ${scenario.goals.length} goals.`}</p>}
            {scenario && <ul className="mt-2 grid gap-1.5">{scenario.goals.map((g) => <li key={g.id} className={cx("flex items-center gap-2", goals.includes(g.id) ? "text-success" : "text-ink-muted")}><Icon name={goals.includes(g.id) ? "check" : "plus"} size={16} strokeWidth={2.75} />{g.label}</li>)}</ul>}
            {script ? null : fixes.length === 0 ? <p className="mt-2 text-ink-muted">{meta.partner} didn’t find anything to fix. Well done.</p> : (
              <>
                <p className="mt-2 text-ink-muted">Things worth another look:</p>
                <ul className="mt-3 grid gap-3">{fixes.slice(0, 5).map((f) => <li key={f.tryInstead}><FixNote fix={f} /></li>)}</ul>
              </>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="xl" onClick={reset}>Talk about something else</Button>
              <Link href="/review" className={buttonClasses("secondary", "xl")}>Open review</Link>
            </div>
          </section>
          <div className="mt-8 border-t-2 border-line pt-6">{memory}</div>
        </div>
      ) : (
          <section className="flex flex-1 flex-col" aria-label="Conversation">
            <div className="mb-6 flex items-center justify-between gap-3">
              <button type="button" onClick={() => setShowEn((v) => !v)} className="text-sm font-bold text-accent-ink underline">{showEn ? "Hide English" : "Show English"}</button>
              <Button variant="secondary" size="md" onClick={finish} disabled={turns === 0}>Finish and review</Button>
            </div>
            <ol className="grid flex-1 content-end gap-6" aria-live="polite">
              {msgs.map((m, i) => <Bubble key={i} m={m} showEn={showEn} who={script?.cp.kind} />)}
              {busy && !msgs.at(-1)?.live && <li className="text-ink-muted">{meta.partner} is typing…</li>}
            </ol>
            <div ref={end} className="scroll-mb-64" />
            {/* Above the phone's tab bar; at the window's foot on a computer. */}
            <div className="sticky bottom-[calc(6.1rem+env(safe-area-inset-bottom))] z-10 mt-4 bg-bg pt-2 lg:-bottom-2 lg:-mb-2 lg:pb-5">
            {note && <p role="status" className="mt-3 rounded-xl bg-warning-soft px-4 py-2.5">{note}</p>}
            {scenario && !script?.over && (
              <div className="mt-3">
                <button type="button" aria-expanded={ideas} onClick={() => setIdeas(!ideas)} className="text-sm font-bold text-accent-ink underline">{ideas ? "Hide ideas" : "Need ideas?"}</button>
                {ideas && <div className="mt-2 flex flex-wrap gap-2">{(script ? [script.cp.turns[script.step].you] : scenario.starters).map((x) => <button key={x} type="button" lang={meta.htmlLang} onClick={() => setTyped(x)} className="rounded-full border-2 border-line bg-surface px-3.5 py-1.5 hover:bg-primary-soft">{x}</button>)}</div>}
              </div>
            )}
            {script?.over ? <Button size="xl" fullWidth onClick={finish}>See how it went</Button> : <form className="mt-3 flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); answer(typed); }}>
              <button type="button" onClick={() => { void speakIt(); }} disabled={!canListen || listening || checking || busy} aria-label="Speak" className={cx("grid size-14 shrink-0 place-items-center rounded-full text-on-primary shadow-[0_4px_0_#4a24a6] transition-[translate,box-shadow] duration-fast enabled:hover:translate-y-[2px] enabled:hover:shadow-[0_2px_0_#4a24a6] enabled:active:translate-y-1 enabled:active:shadow-none disabled:opacity-60", listening ? "bg-success" : "bg-primary")}>
                <Icon name="mic" size={24} />
              </button>
              <input value={typed} maxLength={300} onChange={(e) => setTyped(e.target.value)} lang={meta.htmlLang} placeholder={listening ? "Listening…" : checking ? "Checking what you said…" : `Or type in ${meta.language}…`} className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
              <Button type="submit" size="lg" disabled={busy || !typed.trim()}>Send</Button>
            </form>}
            </div>
          </section>
      )}
    </StagePage>
  );
}

/** The mistakes that keep coming back across conversations. */
function CommonFixes({ list }: { list: { fix: Fix; n: number }[] }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [added, setAdded] = useState(false);
  if (list.length === 0) return null;
  return (
    <section className={panel} aria-labelledby="common">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="common" className="font-display text-2xl">Keeps coming up</h2>
        {added ? <span className="text-success">Added to your review</span> : <Button variant="secondary" size="md" onClick={() => { list.slice(0, 8).forEach((x) => addToReview({ es: x.fix.tryInstead, en: x.fix.en })); setAdded(true); }}>Add all to review</Button>}</div>
      <ul className="mt-3 grid gap-2">
        {list.slice(0, 6).map(({ fix, n }) => (
          <li key={fix.tryInstead} className="rounded-xl bg-surface-2 px-4 py-3">
            <p><span lang={lang} className="text-ink-muted line-through">{fix.youSaid}</span> → <strong lang={lang} className="text-accent-ink">{fix.tryInstead}</strong> <span className="text-sm text-ink-muted">· {fix.en}</span></p>
            <p className="text-sm text-ink-muted">{fix.why}{n > 1 ? ` · came up ${n} times` : ""}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
