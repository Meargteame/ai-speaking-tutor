"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { Confetti } from "@/components/ui/Confetti";
import { Buddy, type BuddyKind, type BuddyMood } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES, comingSoon } from "@/lib/course";
import { FlagTile } from "@/components/learn/FlagTile";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { setPrefs, useCourse } from "@/lib/progressStore";
import { useInstall } from "@/lib/install";
import { listenMessage, useCanListen, useListen } from "@/lib/listen";
import { panel } from "./ui";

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

const Choice = ({ on, onClick, title, sub, icon }: { on: boolean; onClick: () => void; title: string; sub?: string; icon?: ClayIconName }) => (
  <button type="button" role="radio" aria-checked={on} onClick={onClick} className={cx(tile(on), "flex min-h-16 items-center gap-3 p-3 lg:min-h-[72px]")}>
    {icon && <ClayIcon name={icon} size={44} />}
    <span className="flex-1"><span className="block font-display text-xl leading-tight">{title}</span>{sub && <span className="block text-sm text-ink-muted">{sub}</span>}</span>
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

/** What Maya says at each step. `language` is the course's: "Spanish". */
const stageFor = (language: string): Record<Step, { bg: string; kind: BuddyKind; mood: BuddyMood; pose: "wave" | "cheer" | "rest"; say: string }> => ({
  welcome: { bg: "var(--tint-blue)", kind: "maya", mood: "talk", pose: "wave", say: "Hi, I’m Maya! I’ll be your speaking buddy. Ready to talk?" },
  language: { bg: "var(--tint-green)", kind: "maya", mood: "smile", pose: "wave", say: "Great! First, let’s pick your language." },
  goal: { bg: "var(--tint-peach)", kind: "sunny", mood: "think", pose: "wave", say: `Why ${language}? Tell me and I’ll pick the best situations for you.` },
  mic: { bg: "var(--tint-pink)", kind: "maya", mood: "listen", pose: "wave", say: `Let’s test your microphone. Say hello in ${language}!` },
  habit: { bg: "var(--tint-yellow)", kind: "sunny", mood: "smile", pose: "wave", say: "Tiny steps win. A few minutes a day adds up fast." },
  install: { bg: "var(--tint-blue)", kind: "maya", mood: "grin", pose: "cheer", say: "You’re all set! Keep me on your home screen so I can wait for you." },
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
  const goalLabel = goals.find((g) => g.id === goal)?.label ?? "";
  // Opened from inside the app (signed in, or a course already started): leaving goes back to it, not to the landing page.
  const { signedIn } = useAccount();
  const { onboarded, lessonsFinished } = useCourse();
  const hasCourse = signedIn || onboarded || lessonsFinished > 0;

  return (
    <div className="flex h-dvh flex-col overflow-hidden lg:flex-row">
      <aside className="relative flex shrink-0 items-center gap-3 px-5 pt-16 pb-5 lg:h-full lg:w-[42%] lg:flex-col lg:justify-center lg:gap-6 lg:px-10 lg:py-12" style={{ background: st.bg }}>
        <Link href={hasCourse ? "/course" : "/"} aria-label="Leave set-up" className="absolute top-4 left-4 grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-ink-muted shadow-[0_3px_0_var(--color-line)] transition-[translate,box-shadow] duration-fast hover:translate-y-[1.5px] hover:shadow-[0_1.5px_0_var(--color-line)] active:translate-y-[3px] active:shadow-none">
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
        <div className="relative order-1 flex-1 rounded-[22px] border-2 border-line bg-surface p-4 shadow-[4px_4px_0_var(--color-line)] lg:order-1 lg:flex-none lg:p-6" style={{ maxWidth: 420 }}>
          <p className="mb-1 text-sm font-bold text-accent-ink">Maya</p>
          <p className="font-display text-xl leading-snug lg:text-2xl">{st.say}</p>
          <span aria-hidden="true" className="absolute top-1/2 -right-2.5 size-4 -translate-y-1/2 rotate-45 border-t-2 border-r-2 border-line bg-surface lg:top-auto lg:right-auto lg:-bottom-2.5 lg:left-1/2 lg:-translate-x-1/2 lg:border-t-0 lg:border-r-2 lg:border-b-2 lg:border-l-0" />
        </div>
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
            <Q title="Learn to speak, out loud." note="Set-up takes about three minutes.">
              <ul className="grid gap-3">
                {perks.map((p, n) => (
                  <li key={p.title} className="animate-rise flex items-center gap-4 rounded-[22px] border-2 border-line bg-surface p-4 shadow-[4px_4px_0_var(--color-line)]" style={{ animationDelay: `${0.1 + n * 0.1}s` }}>
                    <ClayIcon name={p.icon} size={56} />
                    <span><span className="block font-display text-2xl leading-tight">{p.title}</span><span className="text-ink-muted">{p.sub}</span></span>
                  </li>
                ))}
              </ul>
            </Q>
          )}
          {step === "language" && (
            <Q title="Which language do you want to learn?" note={`${meta.language} starts at level ${meta.level}. You can switch course later from the course page.`}>
              <div role="radiogroup" className="grid gap-3">
                {COURSES.map(({ meta: m }) => (
                  <Choice key={m.id} on={m.id === meta.id} onClick={() => setCourse(m.id)} title={m.language} sub={`${m.ownName} · ${m.level} beginner`} />
                ))}
                {comingSoon(COURSES.map((c) => c.meta.id)).map((p) => (
                  <div key={p.id} className="flex min-h-14 items-center gap-3 rounded-[20px] border-2 border-dashed border-line bg-surface-2 p-4 text-ink-muted"><FlagTile course={p.id} w={40} /><span className="font-display text-xl">{p.language}</span><span lang={p.htmlLang} className="ml-auto text-sm">{p.ownName} · Coming soon</span></div>
                ))}
              </div>
              <h2 className="mt-6 font-display text-xl">Your language, for translations and hints</h2>
              <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
                {natives.map((n) => (
                  <button key={n} type="button" role="radio" aria-checked={native === n} onClick={() => setNative(n)} className={cx(tile(native === n), "h-12 px-5 font-bold", native === n && "text-accent-ink")}>{n}</button>
                ))}
              </div>
            </Q>
          )}
          {step === "goal" && (
            <Q title={`What do you want ${meta.language} for?`} note="Your goal decides which situations come first.">
              <div role="radiogroup" className="grid gap-3 sm:grid-cols-2">{goals.map((g) => <Choice key={g.id} on={goal === g.id} onClick={() => setGoal(g.id)} title={g.label} sub={g.sub} icon={g.icon} />)}</div>
            </Q>
          )}
          {step === "mic" && <MicCheck onReady={() => setMicOk(true)} />}
          {step === "habit" && (
            <Q title="Set a daily habit" note="A little every day beats a lot once a week.">
              <div role="radiogroup" className="grid grid-cols-3 gap-3">
                {([[5, "Easy"], [10, "Steady"], [15, "Serious"]] as const).map(([m, label]) => (
                  <button key={m} type="button" role="radio" aria-checked={mins === m} onClick={() => setMins(m)} className={cx(tile(mins === m), "relative flex flex-col items-center p-4 pt-5 text-center")}>
                    <span className="block font-display text-5xl leading-none">{m}</span>
                    <span className="text-ink-muted">minutes</span>
                    <span className="mt-2 rounded-full bg-surface px-3 py-0.5 text-sm font-bold">{label}</span>
                  </button>
                ))}
              </div>
            </Q>
          )}
          {step === "install" && (
            <Q title="Add the app to your home screen" note="Your daily lesson is one tap away, full screen.">
              <InstallStep />
              <div className={cx(panel, "mt-4 flex items-center gap-4 p-5")} style={{ background: "var(--tint-yellow)" }}>
                <Confetti />
                <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="w-24 shrink-0" />
                <p className="text-lg"><strong className="font-display text-2xl">All set!</strong><br /> {goalLabel.toLowerCase()} {meta.language}, {mins} minutes a day. Your first lesson starts right away.</p>
              </div>
            </Q>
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

function Q({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section>
      <h1 className="font-display text-3xl leading-[1.05] text-balance lg:text-4xl lg:leading-[1.05]">{title}</h1>
      <div className="mt-5" />
      {children}
    </section>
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
    <Q title="Check your microphone" note="Say one phrase so we know it works. This is also how speaking exercises will look.">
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
    </Q>
  );
}

/** The real install prompt where the browser offers one; the iPhone steps otherwise. */
function InstallStep() {
  const { state, install } = useInstall();
  if (state === "installed") return <p className={cx(panel, "p-5")}>Talkly is already on your home screen.</p>;
  if (state === "ready") {
    return (
      <div className={cx(panel, "flex flex-wrap items-center justify-between gap-4 p-5")}>
        <p>Your browser can add Talkly in one tap.</p>
        <Button size="xl" onClick={() => { void install(); }}>Install Talkly</Button>
      </div>
    );
  }
  if (state === "ios") {
    return (
      <ol className={cx(panel, "grid gap-4 p-5")}>
        {[["Tap the Share button", "At the bottom of Safari"], ["Choose “Add to Home Screen”", "Scroll down in the share sheet"], ["Tap “Add”", "Maya will wait for you on your home screen"]].map(([t, d], k) => (
          <li key={t} className="flex items-center gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-line font-display text-xl shadow-[0_3px_0_var(--color-line)]" style={{ background: ["var(--tint-blue)", "var(--tint-yellow)", "var(--tint-green)"][k] }}>{k + 1}</span><span><span className="block">{t}</span><span className="text-ink-muted">{d}</span></span></li>
        ))}
      </ol>
    );
  }
  return <p className={cx(panel, "p-5 text-ink-muted")}>You can install Talkly later from your browser’s menu (look for “Install app” or “Add to Home screen”).</p>;
}
