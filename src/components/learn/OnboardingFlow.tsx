"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { Confetti } from "@/components/ui/Confetti";
import { Cast, usePreloadCast, type CastMood } from "@/components/buddy/Cast";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES } from "@/lib/course";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { setPrefs, useCourse } from "@/lib/progressStore";
import { useInstall } from "@/lib/install";
import { listenMessage, useCanListen, useListen } from "@/lib/listen";
import { panel, StageTitle } from "./ui";

const goals: { id: string; label: string; sub: string; icon: ClayIconName }[] = [
  { id: "travel", label: "Travel", sub: "Hotels, transport, ordering food", icon: "plane" },
  { id: "work", label: "Work", sub: "Meetings, emails, introductions", icon: "briefcase" },
  { id: "exam", label: "An exam", sub: "Structured practice and checkpoints", icon: "target" },
  { id: "abroad", label: "Moving abroad", sub: "Daily life, forms, neighbors", icon: "key" },
  { id: "family", label: "Family", sub: "Talk with people you love", icon: "smalltalk" },
  { id: "school", label: "School", sub: "Class topics and homework", icon: "book" },
];
const natives = ["English", "Português", "Español", "Bahasa Indonesia", "Tiếng Việt"];

type Step = "welcome" | "language" | "goal" | "mic" | "habit" | "install";

const tile = (on: boolean) => cx("rounded-[20px] border-2 text-left transition-[translate,box-shadow,background-color] duration-fast hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none", on ? "border-primary bg-primary-soft shadow-[4px_4px_0_#6a3fd8] hover:shadow-[2px_2px_0_#6a3fd8]" : "border-line bg-surface shadow-[4px_4px_0_var(--color-line)] hover:shadow-[2px_2px_0_var(--color-line)]");

/** One answer: a plain row that fills with purple when picked. */
const Choice = ({ on, onClick, title, sub, icon }: { on: boolean; onClick: () => void; title: string; sub?: string; icon?: ClayIconName }) => (
  <button type="button" role="radio" aria-checked={on} onClick={onClick} className={cx("flex min-h-16 w-full items-center gap-4 rounded-xl px-3 py-2 text-left transition-colors duration-fast sm:px-4", on ? "bg-primary text-on-primary" : "hover:bg-surface-2")}>
    {icon && <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#ffffff]"><ClayIcon name={icon} size={40} /></span>}
    <span className="flex-1"><span className="block font-display text-2xl leading-tight">{title}</span>{sub && <span className={cx("block leading-snug", !on && "text-ink-muted")}>{sub}</span>}</span>
    {on && <Icon name="check" size={26} strokeWidth={3} className="shrink-0" />}
  </button>
);

const perks: { icon: ClayIconName; title: string; sub: string; bg: string }[] = [
  { icon: "mic", title: "Speak from day one", sub: "Real phrases you can use today, out loud", bg: "var(--tint-pink)" },
  { icon: "headphones", title: "Hear it, say it, fix it", sub: "Kind feedback after every try", bg: "var(--tint-lilac)" },
  { icon: "flame", title: "A few minutes a day", sub: "Build a streak and watch it grow", bg: "var(--tint-peach)" },
];

/** The colored side at each step: the question, and Maya with something to say about it. `language` is the course's: "Spanish". */
const stageFor = (language: string): Record<Step, { bg: string; mood: CastMood; title: string; say: string }> => ({
  welcome: { bg: "var(--tint-blue)", mood: "talk", title: "Learn to speak, out loud.", say: "Hi, I’m Maya! I’ll be your speaking buddy. Ready to talk?" },
  language: { bg: "var(--tint-green)", mood: "happy", title: "Which language do you want to learn?", say: "You can switch later from the course page." },
  goal: { bg: "var(--tint-peach)", mood: "think", title: `What do you want ${language} for?`, say: "Tell me and I’ll pick the best situations for you." },
  mic: { bg: "var(--tint-pink)", mood: "listen", title: "Check your microphone", say: `Say hello in ${language}, so I know I can hear you.` },
  habit: { bg: "var(--tint-yellow)", mood: "happy", title: "Set a daily habit", say: "Tiny steps win. A few minutes a day adds up fast." },
  install: { bg: "var(--tint-blue)", mood: "cheer", title: "Add the app to your home screen", say: "You’re all set! Keep me there and your daily lesson is one tap away." },
});

/** About 2 minutes: language, goal, mic check, daily habit, install. Everyone starts at Unit 1 in V1. */
export function OnboardingFlow() {
  const { meta } = useActiveCourse();
  const [i, setI] = useState(0);
  const [native, setNative] = useState("English");
  const [goal, setGoal] = useState("travel");
  const [mins, setMins] = useState(10);
  const [micOk, setMicOk] = useState(false);
  const order: Step[] = ["welcome", "language", "goal", "mic", "habit", "install"];
  const step = order[i];
  const go = (d: number) => { setI(Math.max(0, Math.min(order.length - 1, i + d))); window.scrollTo({ top: 0 }); };
  const st = stageFor(meta.language)[step];
  usePreloadCast(); // Maya's picture changes at every step
  const goalLabel = goals.find((g) => g.id === goal)?.label ?? "";
  // Opened from inside the app (signed in, or a course already started): leaving goes back to it, not to the landing page.
  const { signedIn } = useAccount();
  const { onboarded, lessonsFinished } = useCourse();
  const hasCourse = signedIn || onboarded || lessonsFinished > 0;

  return (
    <div className="flex h-dvh flex-col overflow-hidden lg:flex-row">
      <aside className="relative flex shrink-0 items-end gap-3 px-5 pt-16 lg:h-full lg:w-[42%] lg:flex-col lg:items-stretch lg:justify-between lg:gap-5 lg:px-12 lg:pt-24 short:lg:pt-20" style={{ background: st.bg }}>
        <Link href={hasCourse ? "/course" : "/"} aria-label="Leave set-up" className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-surface text-ink-muted transition-colors duration-fast hover:text-ink lg:top-8 lg:left-12 short:lg:top-6">
          <Icon name="close" size={20} />
        </Link>
        <div className="min-w-0 flex-1 self-center pb-4 lg:flex-none lg:self-auto lg:pb-0" aria-live="polite"><StageTitle title={st.title} note={st.say} /></div>
        <Cast key={step} kind="maya" mood={st.mood} className="animate-rise w-24 shrink-0 sm:w-32 lg:max-h-[460px] lg:min-h-0 lg:w-full lg:flex-1 lg:object-contain lg:object-bottom" />
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className={cx("flex items-center gap-4 px-5 pt-6 sm:px-10 lg:pt-8", step === "welcome" && "invisible")}>
          <div role="progressbar" aria-label="Set-up progress" aria-valuemin={0} aria-valuemax={order.length - 1} aria-valuenow={i} className="h-5 flex-1 overflow-hidden rounded-full border-2 border-line bg-surface-2">
            <div className="relative h-full rounded-full bg-primary transition-[width] duration-slow" style={{ width: `${Math.max(4, (i / (order.length - 1)) * 100)}%` }}>
              <span aria-hidden="true" className="absolute top-1 right-2 left-2 h-1 rounded-full" style={{ background: "rgb(255 255 255 / 0.35)" }} />
            </div>
          </div>
          <span className="shrink-0 font-display text-lg text-ink-muted">{i}/{order.length - 1}</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-6 [scrollbar-width:none] sm:px-10 lg:py-6 [&::-webkit-scrollbar]:hidden">
        <div className="m-auto w-full max-w-[600px]">
          {step === "welcome" && (
            <section>
              <ul className="grid gap-3">
                {perks.map((p, n) => (
                  <li key={p.title} className="animate-rise flex items-center gap-5 py-3" style={{ animationDelay: `${0.1 + n * 0.1}s` }}>
                    <ClayIcon name={p.icon} size={56} />
                    <span><span className="block font-display text-2xl leading-tight">{p.title}</span><span className="text-ink-muted">{p.sub}</span></span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {step === "language" && (
            <section>
              <div role="radiogroup" aria-label="Language to learn" className="grid gap-1">
                {COURSES.map(({ meta: m }) => (
                  <Choice key={m.id} on={m.id === meta.id} onClick={() => setCourse(m.id)} title={m.language} sub={`${m.ownName} · ${m.level} beginner`} />
                ))}
                {["German"].filter((l) => !COURSES.some((c) => c.meta.language === l)).map((l) => (
                  <div key={l} className="flex min-h-14 items-center justify-between px-3 text-ink-muted sm:px-4"><span className="font-display text-2xl">{l}</span><span className="text-sm">Coming soon</span></div>
                ))}
              </div>
              <h2 className="mt-6 font-display text-xl">Your language, for translations and hints</h2>
              <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
                {natives.map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={native === n} onClick={() => setNative(n)} className={cx(tile(native === n), "h-12 px-5 font-bold", native === n && "text-accent-ink")}>{n}</button>
                ))}
              </div>
            </section>
          )}
          {step === "goal" && (
            <section>
              <div role="radiogroup" aria-label="Your goal" className="grid gap-1">{goals.map((g) => <Choice key={g.id} on={goal === g.id} onClick={() => setGoal(g.id)} title={g.label} sub={g.sub} icon={g.icon} />)}</div>
            </section>
          )}
          {step === "mic" && <MicCheck onReady={() => setMicOk(true)} />}
          {step === "habit" && (
            <section>
              <div role="radiogroup" className="grid grid-cols-3 gap-3">
                {([[5, "Easy"], [10, "Steady"], [15, "Serious"]] as const).map(([m, label]) => (
                  <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => setMins(m)} className={cx(tile(mins === m), "relative flex flex-col items-center p-4 pt-5 text-center")}>
                    <span className="block font-display text-5xl leading-none">{m}</span>
                    <span className="text-ink-muted">minutes</span>
                    <span className="mt-2 rounded-full bg-surface px-3 py-0.5 text-sm font-bold">{label}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
          {step === "install" && (
            <section>
              <InstallStep />
              <div className={cx(panel, "mt-4 flex items-center gap-4 p-5")} style={{ background: "var(--tint-yellow)" }}>
                <Confetti />
                <p className="text-lg"><strong className="font-display text-2xl">All set!</strong><br /> {goalLabel.toLowerCase()} {meta.language}, {mins} minutes a day. Your first lesson starts right away.</p>
              </div>
            </section>
          )}

        </div>
        </div>

        <div className="z-10 shrink-0 border-t-2 border-line bg-bg/95 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-10">
          <div className="mx-auto flex max-w-[600px] items-center justify-between gap-3">
            <Button variant="ghost" size="xl" onClick={() => go(-1)} disabled={i === 0}><Icon name="back" size={20} /> Back</Button>
            {step === "install" ? (
              <div className="flex gap-3">
                <Link href="/course" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("secondary", "xl")}>Maybe later</Link>
                <Link href="/lesson" onClick={() => setPrefs({ goal, dailyGoal: mins, onboarded: true })} className={buttonClasses("primary", "xl")}>Start lesson 1</Link>
              </div>
            ) : step === "mic" && !micOk ? null : (
              <Button size="xl" onClick={() => go(1)} className="min-w-40">{step === "welcome" ? "Let’s go!" : "Continue"}</Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MicCheck({ onReady }: { onReady: () => void }) {
  const { units, meta } = useActiveCourse();
  // The first sentence of Unit 1's example: "Hola, me llamo Ana".
  const phrase = units[0].example.split(/[.!?]\s/)[0].replace(/[.!?]$/, "");
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const [heard, setHeard] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const state = listening || checking ? "listening" : heard ? "ok" : "idle";
  // Continue stays hidden until the phrase was heard, unless recording can't work on this device
  const stuck = !canListen || !!problem;
  useEffect(() => { if (heard || stuck) onReady(); }, [heard, stuck, onReady]);
  const heights = [30, 55, 80, 45, 100, 65, 90, 50, 75, 35, 60];
  const test = async () => {
    setProblem(null);
    const r = await listen();
    if (r.ok) setHeard(r.alternatives[0]); else setProblem(listenMessage[r.reason]);
  };
  return (
    <section>
      <div className={cx(panel, "text-center")} style={{ background: state === "ok" ? "var(--tint-green)" : undefined }}>
        <p lang={meta.htmlLang} className="font-display text-4xl text-accent-ink">{phrase}</p>
        <div aria-hidden="true" className="mx-auto mt-6 flex h-16 items-center justify-center gap-1.5">
          {heights.map((h, n) => (
            <span key={n} className={cx("w-2.5 rounded-full", state === "listening" ? "animate-bar bg-primary" : state === "ok" ? "bg-success" : "bg-control/60")} style={{ height: `${state === "listening" ? 100 : h * 0.5}%`, "--dur": `${0.5 + (n % 4) * 0.12}s`, "--delay": `${n * 0.05}s` } as CSSProperties} />
          ))}
        </div>
        {canListen ? (
          <>
            <button type="button" aria-label={listening ? "Stop listening" : "Tap and say the phrase"} disabled={checking} onClick={() => { if (listening) stop(); else void test(); }} className={cx("mx-auto mt-4 grid size-24 place-items-center rounded-full text-on-primary transition-[translate,box-shadow,background-color] enabled:hover:translate-y-[3px] enabled:active:translate-y-1.5 enabled:active:shadow-none", state === "ok" ? "bg-success shadow-[0_6px_0_#157a44] enabled:hover:shadow-[0_3px_0_#157a44]" : "bg-primary shadow-[0_6px_0_#4a24a6] enabled:hover:shadow-[0_3px_0_#4a24a6]")}>
              <Icon name={state === "ok" ? "check" : "mic"} size={40} />
            </button>
            <p className="mt-4 min-h-7 font-display text-xl" aria-live="polite">{checking ? "Checking…" : listening ? "Listening…" : state === "ok" ? "Great, we hear you!" : problem ?? "Tap and say the phrase"}</p>
            {heard && <p className="text-ink-muted">I heard: <span lang={meta.htmlLang}>“{heard}”</span></p>}
          </>
        ) : (
          <p className="mt-4 rounded-2xl bg-surface-2 p-4 text-ink-muted">{listenMessage.unsupported} You can still do the lessons: speaking practice will let you skip ahead.</p>
        )}
      </div>
    </section>
  );
}

/** The real install prompt where the browser offers one; the iPhone steps otherwise. */
function InstallStep() {
  const { state, install } = useInstall();
  if (state === "installed") return <p className={cx(panel, "p-5")}>Voquilo is already on your home screen.</p>;
  if (state === "ready") {
    return (
      <div className={cx(panel, "flex flex-wrap items-center justify-between gap-4 p-5")}>
        <p>Your browser can add Voquilo in one tap.</p>
        <Button size="xl" onClick={() => { void install(); }}>Install Voquilo</Button>
      </div>
    );
  }
  if (state === "ios") {
    return (
      <ol className={cx(panel, "grid gap-4 p-5")}>
        {[["Tap the Share button", "At the bottom of Safari"], ["Choose “Add to Home Screen”", "Scroll down in the share sheet"], ["Tap “Add”", "Maya will wait for you on your home screen"]].map(([t, d], k) => (
          <li key={t} className="flex items-center gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-line font-display text-xl" style={{ background: ["var(--tint-blue)", "var(--tint-yellow)", "var(--tint-green)"][k] }}>{k + 1}</span><span><span className="block">{t}</span><span className="text-ink-muted">{d}</span></span></li>
        ))}
      </ol>
    );
  }
  return <p className={cx(panel, "p-5 text-ink-muted")}>You can install Voquilo later from your browser’s menu (look for “Install app” or “Add to Home screen”).</p>;
}
