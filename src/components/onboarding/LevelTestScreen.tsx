"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { MicButton } from "@/components/conversation/parts";
import { pageClass } from "@/components/layout/AppNav";
import { FlowHeader } from "@/components/layout/FlowHeader";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { learner } from "@/lib/mock/data";

type Phase = "intro" | "listening" | "checking" | "result";
const phases: Phase[] = ["intro", "listening", "checking", "result"];
const levels = ["a1", "a2", "b1", "b2", "c1"] as const;
const MOCK_LEVEL = "b1";

const noSubscribe = () => () => {};
const readUrlState = () => new URLSearchParams(window.location.search).get("state");

/**
 * Voice level check: Maya asks one open question, you talk for ~30 seconds,
 * and we place you on the scale (mocked: always B1). Add ?state=result (or
 * listening, checking) to the URL to preview a state.
 */
export function LevelTestScreen() {
  const { t } = useLocale();
  const l = t.levelTest;
  const c = t.conversation;
  // A ?state= preview sets where we start; anything the learner does takes over.
  const urlState = useSyncExternalStore(noSubscribe, readUrlState, () => null);
  const [chosen, setPhase] = useState<Phase | null>(null);
  const phase: Phase = chosen ?? (phases.includes(urlState as Phase) ? (urlState as Phase) : "intro");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const finish = () => {
    clearTimeout(timer.current);
    setPhase("checking");
    timer.current = setTimeout(() => setPhase("result"), 1600);
  };
  const onMic = () => {
    if (phase === "listening") return finish();
    if (phase !== "intro") return;
    setPhase("listening");
    timer.current = setTimeout(finish, 5000);
  };
  const restart = () => {
    clearTimeout(timer.current);
    setPhase("intro");
  };

  const level = MOCK_LEVEL.toUpperCase();
  const look =
    phase === "listening"
      ? ({ mood: "smile", fx: "listen" } as const)
      : phase === "checking"
        ? ({ mood: "think", fx: "think" } as const)
        : phase === "result"
          ? ({ mood: "grin", fx: "sparkle", pose: "cheer", prop: "medal" } as const)
          : ({ mood: "talk", pose: "wave" } as const);

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowHeader back="/welcome" step={2} total={2} />
      <main className={cx(pageClass, "grid gap-6 pt-5 pb-10 lg:grid-cols-12 lg:gap-8 lg:pt-8 lg:pb-20")}>
        <section aria-hidden="true" className={cx(sceneGround, "flex min-h-[330px] flex-col items-center justify-end px-6 pt-6 lg:col-span-6 lg:min-h-[560px]")}>
          <SceneDecor glowAt="50% 70%" />
          <SpeechBubble tail="bottom" className="relative mb-5 max-w-md px-5 py-4 text-center shadow-lg lg:px-7 lg:py-5">
            <p className="font-display text-md font-bold text-accent-ink">{format(c.tutorAsks, { name: learner.tutorName })}</p>
            <p lang="en" className="font-display text-2xl font-bold leading-snug lg:text-3xl">
              {l.prompt}
            </p>
          </SpeechBubble>
          <Buddy kind="maya" {...look} className={cx("mb-4 w-[46%] max-w-[250px]", phase === "intro" && "animate-float")} />
        </section>

        <section aria-labelledby="level-title" className={cx(cardClasses(), "flex flex-col lg:col-span-6")}>
          {phase !== "result" ? (
            <>
              <h1 id="level-title" className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
                {l.title}
              </h1>
              <p className="mt-3 text-lg text-ink-muted">{l.intro}</p>
              <div className="my-8 flex flex-1 flex-col items-center justify-center gap-4 rounded-3xl bg-surface-2 px-4 py-8">
                <p aria-live="polite" className="text-center font-display text-xl font-bold">
                  {phase === "listening" ? c.listening : phase === "checking" ? l.checking : c.buddyIdle}
                </p>
                <MicButton status={phase === "listening" ? "listening" : phase === "checking" ? "processing" : "idle"} onClick={onMic} />
              </div>
              <Link href="/home" className={cx(buttonClasses("ghost", "lg"), "self-center")}>
                {l.skip}
              </Link>
            </>
          ) : (
            <>
              <h1 id="level-title" aria-live="polite" className="font-display text-4xl font-extrabold leading-tight md:text-5xl">
                {format(l.resultTitle, { level })}
              </h1>
              <p className="mt-3 text-lg text-ink">{format(l.resultBody, { level })}</p>
              <ol className="mt-6 flex flex-col-reverse gap-2">
                {levels.map((code) => {
                  const on = code === MOCK_LEVEL;
                  return (
                    <li
                      key={code}
                      aria-current={on ? "step" : undefined}
                      className={cx("flex items-center gap-4 rounded-2xl px-4 py-2.5", on ? "bg-primary text-on-primary shadow-glow" : "bg-surface-2")}
                    >
                      <span className={cx("w-9 font-display text-xl font-extrabold", !on && "text-accent-ink")}>{code.toUpperCase()}</span>
                      <span className="flex-1 font-bold">{l[code]}</span>
                      {on && <Icon name="check" size={22} strokeWidth={2.75} />}
                    </li>
                  );
                })}
              </ol>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/home" className={buttonClasses("primary", "xl")}>
                  {t.common.continue}
                  <Icon name="arrowRight" size={22} />
                </Link>
                <button type="button" onClick={restart} className={buttonClasses("soft", "xl")}>
                  <Icon name="replay" size={22} />
                  {c.tryAgain}
                </button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
