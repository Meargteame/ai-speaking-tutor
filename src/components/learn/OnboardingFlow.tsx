"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Confetti } from "@/components/ui/Confetti";
import { Buddy, type BuddyKind, type BuddyMood } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { speak } from "@/lib/speak";
import { setPrefs } from "@/lib/progressStore";
import { panel } from "./ui";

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

type Step = "welcome" | "language" | "goal" | "level" | "placement" | "mic" | "habit" | "install";

const tile = (on: boolean) => cx("rounded-[20px] border-2 text-left transition-[transform,box-shadow,background-color] duration-fast active:translate-y-[3px] active:shadow-none", on ? "border-primary bg-primary-soft shadow-[0_4px_0_#6a3df0]" : "border-line bg-surface shadow-[0_4px_0_var(--color-line)] hover:bg-surface-2");

const Choice = ({ on, onClick, title, sub, icon }: { on: boolean; onClick: () => void; title: string; sub?: string; icon?: ClayIconName }) => (
  <button type="button" role="radio" aria-checked={on} onClick={onClick} className={cx(tile(on), "flex min-h-20 items-center gap-4 p-4")}>
    {icon && <ClayIcon name={icon} size={56} />}
    <span className="flex-1"><span className="block font-display text-2xl leading-tight">{title}</span>{sub && <span className="block text-ink-muted">{sub}</span>}</span>
    <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-full border-2", on ? "border-primary bg-primary text-on-primary" : "border-control")}>{on && <Icon name="check" size={16} strokeWidth={3} />}</span>
  </button>
);

const perks: { icon: ClayIconName; title: string; sub: string; bg: string }[] = [
  { icon: "mic", title: "Speak from day one", sub: "Real phrases you can use today, out loud", bg: "var(--tint-pink)" },
  { icon: "headphones", title: "Hear it, say it, fix it", sub: "Kind feedback after every try", bg: "var(--tint-lilac)" },
  { icon: "flame", title: "A few minutes a day", sub: "Build a streak and watch it grow", bg: "var(--tint-peach)" },
];

/** Soft floating shapes behind the mascot. Decorative only. */
function Sparkle({ x, y, size, delay, shape }: { x: string; y: string; size: number; delay: number; shape: "dot" | "star" | "ring" }) {
  const style: CSSProperties = { left: x, top: y, width: size, height: size, animationDelay: `${delay}s` };
  return (
    <span aria-hidden="true" className="animate-bob absolute" style={style}>
      {shape === "dot" && <span className="block size-full rounded-full bg-[rgb(255_255_255/0.7)]" />}
      {shape === "ring" && <span className="block size-full rounded-full border-[3px] border-[rgb(255_255_255/0.85)]" />}
      {shape === "star" && (
        <svg viewBox="0 0 24 24" className="size-full"><path d="M12 1c1 6 4 9 11 11-7 2-10 5-11 11-1-6-4-9-11-11 7-2 10-5 11-11Z" fill="#fff" opacity="0.85" /></svg>
      )}
    </span>
  );
}

const stage: Record<Step, { bg: string; kind: BuddyKind; mood: BuddyMood; pose: "wave" | "cheer" | "rest"; say: string }> = {
  welcome: { bg: "var(--tint-blue)", kind: "maya", mood: "talk", pose: "wave", say: "Hi, I’m Maya! I’ll be your speaking buddy. Ready to talk?" },
  language: { bg: "var(--tint-green)", kind: "maya", mood: "smile", pose: "wave", say: "Great! First, let’s pick your language." },
  goal: { bg: "var(--tint-peach)", kind: "sunny", mood: "think", pose: "wave", say: "Why Spanish? Tell me and I’ll pick the best situations for you." },
  level: { bg: "var(--tint-blue)", kind: "pip", mood: "calm", pose: "wave", say: "No wrong answers here. Just tell me where you are today." },
  placement: { bg: "var(--tint-lilac)", kind: "momo", mood: "think", pose: "rest", say: "A few quick questions. Skip any you don’t know." },
  mic: { bg: "var(--tint-pink)", kind: "maya", mood: "listen", pose: "wave", say: "Let’s test your microphone. Say anything and watch the bar move!" },
  habit: { bg: "var(--tint-yellow)", kind: "sunny", mood: "smile", pose: "wave", say: "Tiny steps win. A few minutes a day adds up fast." },
  install: { bg: "var(--tint-blue)", kind: "maya", mood: "grin", pose: "cheer", say: "You’re all set! Keep me on your home screen so I can wait for you." },
};

/** About 3 minutes: language, goal, level, placement (only if needed), mic check, daily habit, install. */
export function OnboardingFlow() {
  const [i, setI] = useState(0);
  const [native, setNative] = useState("English");
  const [goal, setGoal] = useState("travel");
  const [level, setLevel] = useState("zero");
  const [mins, setMins] = useState(10);
  const [time, setTime] = useState("19:00");
  const order: Step[] = level === "zero" ? ["welcome", "language", "goal", "level", "mic", "habit", "install"] : ["welcome", "language", "goal", "level", "placement", "mic", "habit", "install"];
  const step = order[i];
  const go = (d: number) => { setI(Math.max(0, Math.min(order.length - 1, i + d))); window.scrollTo({ top: 0 }); };
  const st = stage[step];
  const goalLabel = goals.find((g) => g.id === goal)?.label ?? "";

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="relative flex items-center gap-3 px-5 pt-16 pb-5 lg:sticky lg:top-0 lg:h-dvh lg:w-[42%] lg:flex-col lg:justify-center lg:gap-6 lg:px-10 lg:py-12" style={{ background: st.bg }}>
        <Link href="/" aria-label="Leave set-up" className="absolute top-4 left-4 grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-ink-muted shadow-[0_3px_0_var(--color-line)] transition-colors hover:bg-surface-2">
          <Icon name="close" size={20} />
        </Link>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
          <span className="absolute -bottom-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-[rgb(255_255_255/0.35)]" />
          <span className="absolute -top-24 -right-24 size-72 rounded-full bg-[rgb(255_255_255/0.25)]" />
          <Sparkle x="12%" y="16%" size={26} delay={0} shape="star" />
          <Sparkle x="82%" y="22%" size={16} delay={0.6} shape="ring" />
          <Sparkle x="88%" y="62%" size={30} delay={1.1} shape="star" />
          <Sparkle x="9%" y="70%" size={14} delay={0.3} shape="dot" />
          <Sparkle x="74%" y="84%" size={18} delay={0.9} shape="ring" />
          <Sparkle x="20%" y="88%" size={22} delay={1.4} shape="star" />
        </div>
        <div key={step} className="animate-rise relative order-2 w-[104px] shrink-0 lg:w-[320px]">
          <span aria-hidden="true" className="absolute -bottom-3 left-1/2 hidden h-6 w-[70%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-[2px] lg:block" />
          <div className="animate-bob"><Buddy kind={st.kind} mood={st.mood} pose={st.pose} className="w-full" /></div>
        </div>
        <div className="relative order-1 flex-1 rounded-[22px] border-2 border-line bg-surface p-4 shadow-[0_4px_0_var(--color-line)] lg:order-1 lg:flex-none lg:p-6" style={{ maxWidth: 420 }}>
          <p className="font-display text-xl leading-snug lg:text-3xl">{st.say}</p>
          <span aria-hidden="true" className="absolute top-1/2 -right-2.5 size-4 -translate-y-1/2 rotate-45 border-t-2 border-r-2 border-line bg-surface lg:top-auto lg:right-auto lg:-bottom-2.5 lg:left-1/2 lg:-translate-x-1/2 lg:border-t-0 lg:border-r-2 lg:border-b-2 lg:border-l-0" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className={cx("flex items-center gap-4 px-5 pt-6 sm:px-10 lg:pt-10", step === "welcome" && "invisible")}>
          <div role="progressbar" aria-label="Set-up progress" aria-valuemin={0} aria-valuemax={order.length - 1} aria-valuenow={i} className="h-5 flex-1 overflow-hidden rounded-full border-2 border-line bg-surface-2">
            <div className="relative h-full rounded-full bg-primary transition-[width] duration-slow" style={{ width: `${Math.max(4, (i / (order.length - 1)) * 100)}%` }}>
              <span aria-hidden="true" className="absolute top-1 right-2 left-2 h-1 rounded-full" style={{ background: "rgb(255 255 255 / 0.35)" }} />
            </div>
          </div>
          <span className="shrink-0 font-display text-lg text-ink-muted">{i}/{order.length - 1}</span>
        </div>
        <div className="flex-1 px-5 py-8 sm:px-10 lg:py-12">
        <div className="mx-auto max-w-[600px]">
          {step === "welcome" && (
            <Q title="Learn to speak, out loud." note="Set-up takes about three minutes.">
              <ul className="grid gap-3">
                {perks.map((p, n) => (
                  <li key={p.title} className="animate-rise flex items-center gap-4 rounded-[22px] border-2 border-line p-4 shadow-[0_4px_0_var(--color-line)]" style={{ background: p.bg, animationDelay: `${0.1 + n * 0.1}s` }}>
                    <ClayIcon name={p.icon} size={56} />
                    <span><span className="block font-display text-2xl leading-tight">{p.title}</span><span className="text-ink-muted">{p.sub}</span></span>
                  </li>
                ))}
              </ul>
            </Q>
          )}
          {step === "language" && (
            <Q title="Which language do you want to learn?" note="The first build covers Spanish, level A1.">
              <div role="radiogroup" className="grid gap-3">
                <Choice on onClick={() => {}} title="Spanish" sub="Español · A1 beginner" />
                {["French", "German"].map((l) => (
                  <div key={l} className="flex min-h-16 items-center justify-between rounded-[20px] border-2 border-dashed border-line bg-surface-2 p-4 text-ink-muted"><span className="font-display text-xl">{l}</span><span className="text-sm">Coming soon</span></div>
                ))}
              </div>
              <h2 className="mt-8 font-display text-xl">Your language, for translations and hints</h2>
              <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
                {natives.map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={native === n} onClick={() => setNative(n)} className={cx(tile(native === n), "h-12 px-5 font-bold", native === n && "text-accent-ink")}>{n}</button>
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
                {([[5, "Easy", "var(--tint-green)"], [10, "Steady", "var(--tint-yellow)"], [15, "Serious", "var(--tint-peach)"]] as const).map(([m, label, bg]) => (
                  <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => setMins(m)} className={cx(tile(mins === m), "relative flex flex-col items-center p-4 pt-5 text-center")} style={mins === m ? undefined : { background: bg }}>
                    <ClayIcon name="flame" size={m === 5 ? 36 : m === 10 ? 44 : 52} />
                    <span className="mt-1 block font-display text-5xl leading-none">{m}</span>
                    <span className="text-ink-muted">minutes</span>
                    <span className="mt-2 rounded-full bg-surface px-3 py-0.5 text-sm font-bold">{label}</span>
                  </button>
                ))}
              </div>
              <label className="mt-6 flex items-center justify-between gap-4 rounded-[20px] border-2 border-line bg-surface p-4 shadow-[0_4px_0_var(--color-line)]">
                <span><span className="block text-lg">Reminder time</span><span className="text-ink-muted">A gentle nudge once a day</span></span>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="h-12 rounded-xl border-2 border-control bg-surface px-3 text-lg" />
              </label>
            </Q>
          )}
          {step === "install" && (
            <Q title="Add the app to your home screen" note="Reminders and full-screen mode work best when it is installed.">
              <ol className={cx(panel, "grid gap-4 p-5")}>
                {[["Tap the Share button", "At the bottom of Safari on iPhone"], ["Choose “Add to Home Screen”", "Scroll down in the share sheet"], ["Tap “Add”", "Maya will wait for you on your home screen"]].map(([t, d], k) => (
                  <li key={t} className="flex items-center gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-line font-display text-xl shadow-[0_3px_0_var(--color-line)]" style={{ background: ["var(--tint-blue)", "var(--tint-yellow)", "var(--tint-green)"][k] }}>{k + 1}</span><span><span className="block">{t}</span><span className="text-ink-muted">{d}</span></span></li>
                ))}
              </ol>
              <div className={cx(panel, "mt-4 flex items-center gap-4 p-5")} style={{ background: "var(--tint-yellow)" }}>
                <Confetti />
                <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="w-24 shrink-0" />
                <p className="text-lg"><strong className="font-display text-2xl">All set!</strong><br /> {goalLabel.toLowerCase()} Spanish, {mins} minutes a day at {time}. Your first lesson starts right away.</p>
              </div>
            </Q>
          )}

        </div>
        </div>

        <div className="sticky bottom-0 z-10 border-t-2 border-line bg-bg/95 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-10">
          <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3">
            <Button variant="ghost" size="xl" onClick={() => go(-1)} disabled={i === 0}><Icon name="back" size={20} /> Back</Button>
            {step === "install" ? (
              <div className="flex gap-3">
                <Link href="/course" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("secondary", "xl")}>Maybe later</Link>
                <Link href="/lesson" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("primary", "xl")}>Start lesson 1</Link>
              </div>
            ) : step !== "placement" ? (
              <Button size="xl" onClick={() => go(1)} className="min-w-40">{step === "welcome" ? "Let’s go!" : "Continue"}</Button>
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
      <h1 className="font-display text-4xl leading-[1.05] text-balance lg:text-5xl lg:leading-[1.05]">{title}</h1>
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
  const heights = [30, 55, 80, 45, 100, 65, 90, 50, 75, 35, 60];
  return (
    <Q title="Check your microphone" note="Say one phrase so we know it works. This is also how speaking exercises will look.">
      <div className={cx(panel, "text-center")} style={{ background: state === "ok" ? "var(--tint-green)" : undefined }}>
        <p lang="es" className="font-display text-4xl text-accent-ink">Hola, me llamo Ana</p>
        <div aria-hidden="true" className="mx-auto mt-6 flex h-16 items-center justify-center gap-1.5">
          {heights.map((h, n) => (
            <span key={n} className={cx("w-2.5 rounded-full", state === "listening" ? "animate-bar bg-primary" : state === "ok" ? "bg-success" : "bg-control/60")} style={{ height: `${state === "listening" ? 100 : h * 0.5}%`, "--dur": `${0.5 + (n % 4) * 0.12}s`, "--delay": `${n * 0.05}s` } as CSSProperties} />
          ))}
        </div>
        <button type="button" aria-label="Tap and say the phrase" onClick={() => { setState("listening"); setTimeout(() => setState("ok"), 1600); }} className={cx("mx-auto mt-4 grid size-24 place-items-center rounded-full text-on-primary transition-[transform,box-shadow,background-color] active:translate-y-1.5 active:shadow-none", state === "ok" ? "bg-success shadow-[0_6px_0_#157a44]" : "bg-primary shadow-[0_6px_0_#4a28b8]")}>
          <Icon name={state === "ok" ? "check" : "mic"} size={40} />
        </button>
        <p className="mt-4 h-7 font-display text-xl" aria-live="polite">{state === "idle" ? "Tap and say the phrase" : state === "listening" ? "Listening…" : "Great, we hear you clearly!"}</p>
        <p className="mt-2 text-sm text-ink-muted">No mic? Continue anyway: you can type answers in lessons.</p>
      </div>
    </Q>
  );
}
