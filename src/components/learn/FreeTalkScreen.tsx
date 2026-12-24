"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cast, usePreloadCast } from "@/components/buddy/Cast";
import { Button } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { cx } from "@/lib/cx";
import { listenMessage, useCanListen, useListen } from "@/lib/listen";
import { addFacts, forgetFact, getFacts, useFacts } from "@/lib/memory";
import { useOpenPractice } from "@/lib/practiceClock";
import { addToReview, wholeMinutes } from "@/lib/progressStore";
import { speak } from "@/lib/speak";
import type { Scenario } from "@/lib/course";
import { activeCourseId, useActiveCourse } from "@/lib/courseStore";
import { clearSessions, commonFixes, saveSession, useSessions } from "@/lib/talkStore";
import { AppPage, AudioButtons, Banner, panel } from "./ui";

type Fix = { youSaid: string; tryInstead: string; en: string; why: string };
type Msg = { who: "lucia" | "you"; es: string; en?: string; fix?: Fix | null; live?: boolean };
type Done = { reply: { es: string; en: string }; correction?: Fix | null; facts?: string[]; goalsMet?: string[] };
type Gate = "ok" | "sign-in" | "premium" | "down";

const topicsWith = (partner: string): { id: string; label: string; blurb: string; icon: ClayIconName; tint: string }[] => [
  { id: "Introduce yourself", label: "Introduce yourself", blurb: "Name, where you’re from, what you do", icon: "smalltalk", tint: "var(--color-surface)" },
  { id: "Order food and drinks", label: "Café and food", blurb: "Order, ask for the bill, say what you like", icon: "coffee", tint: "var(--color-surface)" },
  { id: "Family and friends", label: "Family and friends", blurb: "Talk about the people in your life", icon: "chat", tint: "var(--color-surface)" },
  { id: "My day", label: "My day", blurb: "Routines, work, what you did today", icon: "target", tint: "var(--color-surface)" },
  { id: "Travel", label: "Travel", blurb: "Directions, hotels, plans for a trip", icon: "plane", tint: "var(--color-surface)" },
  { id: "Anything you like", label: "Surprise me", blurb: `${partner} picks something easy`, icon: "mic", tint: "var(--color-surface)" },
];


function Bubble({ m, showEn }: { m: Msg; showEn: boolean }) {
  const lang = useActiveCourse().meta.htmlLang;
  return (
    <li className={cx("max-w-[85%]", m.who === "you" ? "ml-auto" : "")}>
      <div className={cx("rounded-[20px] px-4 py-3", m.who === "you" ? "rounded-br-md bg-primary text-on-primary" : "rounded-bl-md border-2 border-line bg-surface")}>
        <p lang={lang} className="text-lg">{m.es}</p>
        {m.who === "lucia" && <div className="mt-2"><AudioButtons text={m.es} /></div>}
        {showEn && m.en && <p className="mt-1 text-sm text-ink-muted">{m.en}</p>}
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

/** Open conversation with Maya. Premium: the server decides who is allowed in. */
export function FreeTalkScreen() {
  const { scenarios, meta, taste } = useActiveCourse();
  const { signedIn, pending } = useAccount();
  const premium = usePremium();
  const canListen = useCanListen();
  const { listen, listening } = useListen();
  const facts = useFacts();
  const sessions = useSessions();
  const [topic, setTopic] = useState<string | null>(null);
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [mode, setMode] = useState<"scenarios" | "open">("scenarios");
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

  const begin = (t: string, sc: Scenario | null = null) => { setTopic(t); setScenario(sc); setGoals([]); setMsgs([]); setEnded(false); setIdeas(false); sessionMinutes.current = 0; void send(null, [], t, sc, []); };
  const finish = () => {
    logTime();
    const fx = msgs.flatMap((m) => (m.fix ? [m.fix] : []));
    saveSession({ at: new Date().toISOString(), title: topic ?? "Free talk", scenario: scenario?.id ?? null, turns: msgs.filter((m) => m.who === "you").length, minutes: sessionMinutes.current, goalsMet: goals.length, goalsTotal: scenario?.goals.length ?? 0, fixes: fx });
    setEnded(true);
  };
  const answer = (said: string) => {
    const text = said.trim();
    if (!text || busy || !topic) return;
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
    answer(r.alternatives[0]);
  };

  const turns = msgs.filter((m) => m.who === "you").length;
  const fixes = msgs.flatMap((m) => (m.fix ? [m.fix] : []));
  const locked = !pending && (!signedIn || gate === "sign-in" || gate === "premium");

  usePreloadCast(); // her reaction changes as you talk

  const rail = (
    <div className="grid gap-5">
      <section className={panel}>
        <div className="flex items-center gap-3">
          <Cast kind="maya" mood={listening ? "listen" : busy ? "think" : "happy"} className="w-20 shrink-0" />
          <div><p className="font-display text-xl">{meta.partner}</p><p className="text-sm text-ink-muted">{topic ? `Talking about: ${topic.toLowerCase()}` : "Your conversation partner"}</p></div>
        </div>
        {scenario && (
          <div className="mt-4">
            <p className="font-bold">Your goals</p>
            <ul className="mt-2 grid gap-1.5">{scenario.goals.map((g) => { const ok = goals.includes(g.id); return <li key={g.id} className={cx("flex items-center gap-2 rounded-xl px-3 py-2 text-sm", ok ? "bg-success-soft text-success" : "bg-surface-2 text-ink-muted")}><Icon name={ok ? "check" : "plus"} size={14} strokeWidth={2.75} />{g.label}</li>; })}</ul>
          </div>
        )}
        {topic && (
          <dl className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-surface-2 py-2"><dt className="text-sm text-ink-muted">You said</dt><dd className="font-display text-2xl">{turns}</dd></div>
            <div className="rounded-xl bg-surface-2 py-2"><dt className="text-sm text-ink-muted">Fixes</dt><dd className="font-display text-2xl">{fixes.length}</dd></div>
          </dl>
        )}
      </section>
      <section className={panel} aria-labelledby="mem">
        <h2 id="mem" className="font-display text-xl">What {meta.partner} remembers</h2>
        {facts.length === 0 ? <p className="mt-2 text-ink-muted">Nothing yet. Tell her about yourself and she’ll remember the small things.</p> : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-1.5 rounded-full bg-surface-2 py-1 pl-3 pr-1.5 text-sm">{f}
                <button type="button" aria-label={`Forget: ${f}`} onClick={() => forgetFact(f)} className="grid size-6 place-items-center rounded-full hover:bg-primary-soft">✕</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );

  return (
    <AppPage current="talk" wide>
      {premium && <p className="mb-3"><span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-sm font-bold text-warning">★ Premium</span></p>}
      <Banner title={`Free talk with ${meta.partner}`} kind="maya" mood="talk" note={`No script. Say anything in simple ${meta.language} and ${meta.partner} answers, then points out one thing to fix at a time.`} />

      {locked ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <section className={panel}>
            <h2 className="font-display text-3xl">{!signedIn || gate === "sign-in" ? `Sign in to talk with ${meta.partner}` : "Premium: unlimited free talk"}</h2>
            <ul className="mt-4 grid gap-3">
              {["Open conversation, as long as you like", "A gentle correction after your turns, saved to review", `${meta.partner} remembers your name, city and hobbies`, "Pick a topic or let her surprise you"].map((t) => (
                <li key={t} className="flex gap-2"><Icon name="check" size={20} strokeWidth={2.75} className="mt-0.5 shrink-0 text-success" />{t}</li>
              ))}
            </ul>
            <Link href={!signedIn || gate === "sign-in" ? "/sign-in" : "/paywall"} className="mt-6 inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-bold text-on-primary shadow-[4px_4px_0_#4a24a6]">
              {!signedIn || gate === "sign-in" ? "Sign in" : "See Premium"}
            </Link>
          </section>
          <section className={cx(panel, "bg-surface-2")} aria-label="Example conversation">
            <p className="mb-3 text-sm font-bold uppercase tracking-wide text-ink-muted">A taste</p>
            <ol className="grid gap-3">{taste.map((t, i) => <Bubble key={i} m={{ who: t.who === "partner" ? "lucia" : "you", es: t.es, en: t.en }} showEn />)}</ol>
          </section>
        </div>
      ) : gate === "down" ? (
        <div className={cx(panel, "mt-6 text-center")}>
          <Cast kind="maya" mood="sad" className="mx-auto w-32" />
          <h2 className="mt-2 font-display text-2xl">{meta.partner} isn’t available yet</h2>
          <p className="mt-1 text-ink-muted">The talk service isn’t switched on. Please try again later.</p>
        </div>
      ) : !topic ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
          <section aria-labelledby="pick">
            <div role="tablist" aria-label="Kind of conversation" className="flex flex-wrap gap-2">
              {([["scenarios", "Role-plays"], ["open", "Open chat"]] as const).map(([v, l]) => <button key={v} role="tab" aria-selected={mode === v} type="button" onClick={() => setMode(v)} className={cx("h-11 rounded-full border-2 px-5 font-bold", mode === v ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:bg-primary-soft")}>{l}</button>)}
            </div>
            <h2 id="pick" className="mt-4 font-display text-2xl">{mode === "scenarios" ? "Pick a situation" : "What shall we talk about?"}</h2>
            <p className="text-ink-muted">{mode === "scenarios" ? `${meta.partner} plays a role. You have three goals to reach, in ${meta.language}.` : "No goals, just conversation."}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {mode === "scenarios" ? scenarios.map((x) => (
                <button key={x.id} type="button" onClick={() => begin(x.title, x)} className="flex items-center gap-4 rounded-[22px] border-2 border-line p-4 text-left shadow-[4px_4px_0_var(--color-line)] transition-[translate,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-line)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" style={{ background: x.tint }}>
                  <ClayIcon name={x.icon} size={56} />
                  <span><span className="block font-display text-xl">{x.title}</span><span className="block text-ink-muted">{x.blurb}</span><span className="mt-1 block text-sm font-bold">{x.goals.length} goals</span></span>
                </button>
              )) : topicsWith(meta.partner).map((t) => (
                <button key={t.id} type="button" onClick={() => begin(t.id)} className="flex items-center gap-4 rounded-[22px] border-2 border-line p-4 text-left shadow-[4px_4px_0_var(--color-line)] transition-[translate,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-line)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none" style={{ background: t.tint }}>
                  <ClayIcon name={t.icon} size={56} />
                  <span><span className="block font-display text-xl">{t.label}</span><span className="block text-ink-muted">{t.blurb}</span></span>
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-muted">Use the mic or type. You can stop whenever you like and see what to review.</p>

            {sessions.length > 0 && (
              <div className="mt-8 grid gap-6">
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
          </section>
          {rail}
        </div>
      ) : ended ? (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
          <section className={panel} aria-labelledby="sum">
            <h2 id="sum" className="font-display text-3xl">Nice talking, {turns} {turns === 1 ? "turn" : "turns"} in {meta.language}</h2>
            {scenario && <p className="mt-2 text-lg">{goals.length === scenario.goals.length ? "You reached every goal." : `You reached ${goals.length} of ${scenario.goals.length} goals.`}</p>}
            {scenario && <ul className="mt-2 grid gap-1.5">{scenario.goals.map((g) => <li key={g.id} className={cx("flex items-center gap-2", goals.includes(g.id) ? "text-success" : "text-ink-muted")}><Icon name={goals.includes(g.id) ? "check" : "plus"} size={16} strokeWidth={2.75} />{g.label}</li>)}</ul>}
            {fixes.length === 0 ? <p className="mt-2 text-ink-muted">{meta.partner} didn’t find anything to fix. Well done.</p> : (
              <>
                <p className="mt-2 text-ink-muted">Things worth another look:</p>
                <ul className="mt-3 grid gap-3">{fixes.slice(0, 5).map((f) => <li key={f.tryInstead}><FixNote fix={f} /></li>)}</ul>
              </>
            )}
            <div className="mt-6 flex gap-3">
              <Button size="xl" onClick={() => { setTopic(null); setScenario(null); setGoals([]); setMsgs([]); setEnded(false); }}>Talk about something else</Button>
              <Link href="/review" className="inline-flex h-14 items-center rounded-2xl border-2 border-line px-6 font-bold">Open review</Link>
            </div>
          </section>
          {rail}
        </div>
      ) : (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
          <section className={cx(panel, "flex min-h-[32rem] flex-col")} aria-label="Conversation">
            <div className="mb-3 flex items-center justify-between gap-3">
              <button type="button" onClick={() => setShowEn((v) => !v)} className="text-sm font-bold text-accent-ink underline">{showEn ? "Hide English" : "Show English"}</button>
              <Button variant="secondary" size="md" onClick={finish} disabled={turns === 0}>Finish and review</Button>
            </div>
            <ol className="grid flex-1 content-start gap-3" aria-live="polite">
              {msgs.map((m, i) => <Bubble key={i} m={m} showEn={showEn} />)}
              {busy && !msgs.at(-1)?.live && <li className="text-ink-muted">{meta.partner} is typing…</li>}
            </ol>
            <div ref={end} />
            {note && <p role="status" className="mt-3 rounded-xl bg-warning-soft px-4 py-2.5">{note}</p>}
            {scenario && (
              <div className="mt-3">
                <button type="button" aria-expanded={ideas} onClick={() => setIdeas(!ideas)} className="text-sm font-bold text-accent-ink underline">{ideas ? "Hide ideas" : "Need ideas?"}</button>
                {ideas && <div className="mt-2 flex flex-wrap gap-2">{scenario.starters.map((x) => <button key={x} type="button" lang={meta.htmlLang} onClick={() => setTyped(x)} className="rounded-full border-2 border-line bg-surface px-3.5 py-1.5 hover:bg-primary-soft">{x}</button>)}</div>}
              </div>
            )}
            <form className="mt-4 flex items-center gap-2 border-t border-line pt-4" onSubmit={(e) => { e.preventDefault(); answer(typed); }}>
              <button type="button" onClick={() => { void speakIt(); }} disabled={!canListen || listening || busy} aria-label="Speak" className={cx("grid size-14 shrink-0 place-items-center rounded-full text-on-primary shadow-[0_4px_0_#4a24a6] transition-[translate,box-shadow] duration-fast enabled:hover:translate-y-[2px] enabled:hover:shadow-[0_2px_0_#4a24a6] enabled:active:translate-y-1 enabled:active:shadow-none disabled:opacity-60", listening ? "bg-success" : "bg-primary")}>
                <Icon name="mic" size={24} />
              </button>
              <input value={typed} maxLength={300} onChange={(e) => setTyped(e.target.value)} lang={meta.htmlLang} placeholder={listening ? "Listening…" : `Or type in ${meta.language}…`} className="h-14 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
              <Button type="submit" size="lg" disabled={busy || !typed.trim()}>Send</Button>
            </form>
          </section>
          {rail}
        </div>
      )}
    </AppPage>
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
