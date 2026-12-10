"use client";

import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { pageClass } from "@/components/layout/AppNav";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { speak } from "@/lib/speak";
import { setPrefs } from "@/lib/progressStore";
import { FlowBar, panel } from "./ui";

const goals: { id: string; label: string; sub: string; icon: ClayIconName }[] = [
  { id: "travel", label: "Travel", sub: "Hotels, transport, ordering food", icon: "plane" },
  { id: "work", label: "Work", sub: "Meetings, emails, introductions", icon: "briefcase" },
  { id: "exam", label: "An exam", sub: "Structured practice and checkpoints", icon: "target" },
  { id: "abroad", label: "Moving abroad", sub: "Daily life, forms, neighbours", icon: "key" },
  { id: "family", label: "Family", sub: "Talk with people you love", icon: "smalltalk" },
  { id: "school", label: "School", sub: "Class topics and homework", icon: "book" },
];
const levels = [
  { id: "zero", label: "Complete beginner", sub: "Start with the very first phrases" },
  { id: "basics", label: "I know some basics", sub: "A short placement check finds your start" },
  { id: "simple", label: "I can hold a simple conversation", sub: "A short placement check finds your start" },
];
const natives = ["English", "Português", "Español", "Bahasa Indonesia", "Tiếng Việt"];

type Step = "language" | "goal" | "level" | "placement" | "mic" | "habit" | "install";

const Choice = ({ on, onClick, title, sub, icon }: { on: boolean; onClick: () => void; title: string; sub?: string; icon?: ClayIconName }) => (
  <button type="button" role="radio" aria-checked={on} onClick={onClick} className={cx("flex min-h-16 items-center gap-4 rounded-2xl border p-4 text-left transition-colors", on ? "border-primary bg-primary-soft ring-1 ring-primary" : "border-line bg-surface hover:bg-surface-2")}>
    {icon && <ClayIcon name={icon} size={44} />}
    <span className="flex-1"><span className="block text-lg">{title}</span>{sub && <span className="block text-ink-muted">{sub}</span>}</span>
    {on && <Icon name="check" size={20} className="text-accent-ink" strokeWidth={2.75} />}
  </button>
);

/** About 3 minutes: language, goal, level, placement (only if needed), mic check, daily habit, install. */
export function OnboardingFlow() {
  const [i, setI] = useState(0);
  const [native, setNative] = useState("English");
  const [goal, setGoal] = useState("travel");
  const [level, setLevel] = useState("zero");
  const [mins, setMins] = useState(10);
  const [time, setTime] = useState("19:00");
  const order: Step[] = level === "zero" ? ["language", "goal", "level", "mic", "habit", "install"] : ["language", "goal", "level", "placement", "mic", "habit", "install"];
  const step = order[i];
  const go = (d: number) => { setI(Math.max(0, Math.min(order.length - 1, i + d))); window.scrollTo({ top: 0 }); };
  const goalLabel = goals.find((g) => g.id === goal)?.label ?? "";

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowBar exit="/" title="Set up" progress={(i + 1) / order.length} right={<span className="shrink-0 text-sm text-ink-muted">{i + 1} / {order.length}</span>} />
      <div className={cx(pageClass, "flex-1 py-8 sm:py-12")}>
        <div className="mx-auto max-w-[680px]">
          {step === "language" && (
            <Q title="Which language do you want to learn?" note="The first build covers Spanish, level A1.">
              <div role="radiogroup" className="grid gap-3">
                <Choice on onClick={() => {}} title="Spanish" sub="Español · A1 beginner" />
                {["French", "German"].map((l) => (
                  <div key={l} className="flex min-h-16 items-center justify-between rounded-2xl border border-line bg-surface-2 p-4 text-ink-muted"><span className="text-lg">{l}</span><span className="text-sm">Coming soon</span></div>
                ))}
              </div>
              <h2 className="mt-8 font-display text-xl">Your language, for translations and hints</h2>
              <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
                {natives.map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={native === n} onClick={() => setNative(n)} className={cx("h-11 rounded-full border px-5", native === n ? "border-primary bg-primary-soft text-accent-ink" : "border-line bg-surface hover:bg-surface-2")}>{n}</button>
                ))}
              </div>
            </Q>
          )}
          {step === "goal" && (
            <Q title="What do you want Spanish for?" note="Your goal decides which situations come first.">
              <div role="radiogroup" className="grid gap-3 sm:grid-cols-2">{goals.map((g) => <Choice key={g.id} on={goal === g.id} onClick={() => setGoal(g.id)} title={g.label} sub={g.sub} icon={g.icon} />)}</div>
            </Q>
          )}
          {step === "level" && (
            <Q title="How would you rate your Spanish today?" note="Be honest. There is no wrong answer, and you can always change it.">
              <div role="radiogroup" className="grid gap-3">{levels.map((l) => <Choice key={l.id} on={level === l.id} onClick={() => setLevel(l.id)} title={l.label} sub={l.sub} />)}</div>
            </Q>
          )}
          {step === "placement" && <Placement level={level} onDone={() => go(1)} />}
          {step === "mic" && <MicCheck />}
          {step === "habit" && (
            <Q title="Set a daily habit" note="A little every day beats a lot once a week.">
              <div role="radiogroup" className="grid grid-cols-3 gap-3">
                {[5, 10, 15].map((m) => (
                  <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => setMins(m)} className={cx("rounded-2xl border p-5 text-center", mins === m ? "border-primary bg-primary-soft ring-1 ring-primary" : "border-line bg-surface hover:bg-surface-2")}>
                    <span className="block font-display text-4xl">{m}</span><span className="text-ink-muted">minutes</span>
                  </button>
                ))}
              </div>
              <label className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4">
                <span><span className="block text-lg">Reminder time</span><span className="text-ink-muted">A gentle nudge once a day</span></span>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="h-12 rounded-xl border border-control bg-surface px-3 text-lg" />
              </label>
            </Q>
          )}
          {step === "install" && (
            <Q title="Add the app to your home screen" note="Reminders and full-screen mode work best when it is installed.">
              <ol className={cx(panel, "grid gap-4 p-5")}>
                {[["Tap the Share button", "At the bottom of Safari on iPhone"], ["Choose “Add to Home Screen”", "Scroll down in the share sheet"], ["Tap “Add”", "Maya will wait for you on your home screen"]].map(([t, d], k) => (
                  <li key={t} className="flex items-center gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">{k + 1}</span><span><span className="block">{t}</span><span className="text-ink-muted">{d}</span></span></li>
                ))}
              </ol>
              <div className={cx(panel, "mt-4 flex items-center gap-4 bg-primary-soft p-5")}>
                <Buddy kind="maya" mood="grin" pose="wave" className="w-20 shrink-0" />
                <p>All set: {goalLabel.toLowerCase()} Spanish, {mins} minutes a day at {time}. Your first lesson starts right away.</p>
              </div>
            </Q>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button variant="ghost" size="xl" onClick={() => go(-1)} disabled={i === 0}><Icon name="back" size={20} /> Back</Button>
            {step === "install" ? (
              <div className="flex gap-3">
                <Link href="/course" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("secondary", "xl")}>Maybe later</Link>
                <Link href="/lesson" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("primary", "xl")}>Start my first lesson</Link>
              </div>
            ) : step !== "placement" ? (
              <Button size="xl" onClick={() => go(1)}>Continue</Button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function Q({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section>
      <h1 className="font-display text-4xl tracking-[-0.02em] text-balance">{title}</h1>
      {note && <p className="mt-2 mb-6 text-ink-muted">{note}</p>}
      {children}
    </section>
  );
}

function Placement({ level, onDone }: { level: string; onDone: () => void }) {
  const items = [
    { kind: "Reading", q: "¿Cómo te llamas?", a: ["What is your name?", "Where are you from?", "How old are you?"], ok: 0 },
    { kind: "Listening", q: "Son tres euros", a: ["It's three euros", "It's thirteen euros", "It's free"], ok: 0, audio: true },
    { kind: "Speaking", q: "Say: “Me llamo Ana. Soy de Kenia.”", spoken: true },
    { kind: "Speaking", q: "Say: “Un café, por favor.”", spoken: true },
  ];
  const [n, setN] = useState(0);
  const [score, setScore] = useState(0);
  const [mic, setMic] = useState(false);
  const it = items[n];
  const next = (good: boolean) => { setScore((s) => s + (good ? 1 : 0)); setN(n + 1); };

  if (n >= items.length) {
    const start = score >= 3 ? 3 : 2;
    return (
      <Q title={`You start at Unit ${start}`} note="Placement always lands at the start of a unit, never in the middle.">
        <div className={cx(panel, "flex items-center gap-4")}>
          <Buddy kind="maya" mood="grin" pose="cheer" className="w-24 shrink-0" />
          <p className="text-lg">{start === 3 ? "At the café: order food and drink, ask the price, pay." : "Numbers and prices: understand and say prices and quantities."}</p>
        </div>
        <div className="mt-6"><Button size="xl" onClick={onDone}>Continue</Button></div>
      </Q>
    );
  }
  return (
    <Q title="A quick placement check" note={`${level === "simple" ? "Just a few items." : "Four short items."} ${n + 1} of ${items.length} · ${it.kind}`}>
      <div className={panel}>
        <p lang="es" className="font-display text-3xl text-accent-ink">{it.q}</p>
        {"audio" in it && it.audio && <button type="button" onClick={() => speak(it.q)} className="mt-3 inline-flex h-10 items-center gap-2 rounded-full bg-surface-2 px-4 hover:bg-primary-soft"><Icon name="play" size={18} />Listen</button>}
        {"a" in it && it.a && (
          <div className="mt-5 grid gap-3">{it.a.map((o, k) => <Button key={o} variant="secondary" size="xl" onClick={() => next(k === it.ok)}>{o}</Button>)}</div>
        )}
        {"spoken" in it && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="xl" disabled={mic} onClick={() => { setMic(true); setTimeout(() => { setMic(false); next(true); }, 1000); }}><Icon name="mic" size={22} />{mic ? "Listening…" : "Tap and say it"}</Button>
            <Button variant="ghost" size="xl" onClick={() => next(false)}>I’m not sure</Button>
          </div>
        )}
      </div>
    </Q>
  );
}

function MicCheck() {
  const [state, setState] = useState<"idle" | "listening" | "ok">("idle");
  return (
    <Q title="Check your microphone" note="Say one phrase so we know it works. This is also how speaking exercises will look.">
      <div className={cx(panel, "text-center")}>
        <p lang="es" className="font-display text-4xl text-accent-ink">Hola, me llamo Ana</p>
        <button type="button" aria-label="Tap and say the phrase" onClick={() => { setState("listening"); setTimeout(() => setState("ok"), 1200); }} className={cx("mx-auto mt-6 grid size-24 place-items-center rounded-full text-on-primary transition-colors", state === "ok" ? "bg-success" : "bg-primary", state === "listening" && "animate-pulse")}>
          <Icon name={state === "ok" ? "check" : "mic"} size={40} />
        </button>
        <p className="mt-3 h-6" aria-live="polite">{state === "idle" ? "Tap and say the phrase" : state === "listening" ? "Listening…" : "Great, we hear you clearly."}</p>
        <p className="mt-3 text-sm text-ink-muted">No mic? Continue anyway: you can type answers in lessons.</p>
      </div>
    </Q>
  );
}
