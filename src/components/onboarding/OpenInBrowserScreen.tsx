"use client";

import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { pageClass } from "@/components/layout/AppNav";
import { FlowHeader } from "@/components/layout/FlowHeader";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";

/** Shown inside in-app browsers (Instagram, TikTok…) that block the microphone. */
export function OpenInBrowserScreen() {
  const { t } = useLocale();
  const o = t.openInBrowser;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + "/home");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowHeader />
      <main className={cx(pageClass, "grid gap-6 pt-5 pb-10 lg:grid-cols-12 lg:gap-8 lg:pt-8 lg:pb-20")}>
        <section aria-labelledby="oib-title" className={cx(sceneGround, "flex flex-col lg:col-span-7")}>
          <SceneDecor glowAt="50% 80%" />
          <div className="px-6 pt-8 md:px-10 lg:px-14 lg:pt-14">
            <h1 id="oib-title" className="font-display text-[clamp(2.25rem,10.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.02em] text-balance sm:text-6xl">
              {o.title}
            </h1>
            <p className="mt-4 max-w-[34rem] text-ink-muted sm:text-lg md:text-xl">{o.intro}</p>
          </div>
          <div aria-hidden="true" className="relative mt-4 h-[240px] lg:mt-auto lg:h-[300px]">
            <SpeechBubble className="absolute top-2 left-1/2 ml-6 px-5 py-2 shadow-lg" tailClassName="-bottom-1.5 left-6">
              <span className="font-display text-4xl font-extrabold leading-none tracking-widest text-accent-ink">⋯</span>
            </SpeechBubble>
            <Buddy kind="maya" mood="smile" pose="wave" className="absolute bottom-[8%] left-1/2 w-[36%] max-w-[220px] -translate-x-1/2 animate-float" />
          </div>
        </section>

        <section aria-labelledby="steps-title" className={cx(cardClasses(), "self-start lg:col-span-5")}>
          <h2 id="steps-title" className="sr-only">
            {o.title}
          </h2>
          <ol className="flex flex-col gap-4">
            {[o.step1, o.step2, o.step3].map((step, n) => (
              <li key={step} className="flex items-center gap-4 text-lg font-bold">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl font-extrabold text-on-primary">
                  {n + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <button type="button" onClick={copy} className={cx(buttonClasses(copied ? "soft" : "primary", "xl", true), "mt-7")}>
            <Icon name={copied ? "check" : "send"} size={22} />
            {copied ? o.copied : o.copy}
          </button>
          <p aria-live="polite" className="sr-only">
            {copied ? o.copied : ""}
          </p>
          <p className="mt-5 rounded-2xl bg-surface-2 px-4 py-3 text-md text-ink-muted">{o.why}</p>
        </section>
      </main>
    </div>
  );
}
