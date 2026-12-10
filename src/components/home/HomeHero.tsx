"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { Sparkle, SPARKLE_GOLD, SPARKLE_VIOLET } from "@/components/buddy/Sparkle";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import type { Mood } from "./moods";

/**
 * The welcome: a big greeting on the left, the Buddy family on a hill on the
 * right (Maya, dressed for today's job interview, waves and talks). Today's
 * session is spelled out as facts (topic, level, speed) and the speed follows
 * the feelings check-in below.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function HomeHero({ mood }: { mood?: Mood }) {
  const { t } = useLocale();

  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate mt-5 grid overflow-clip rounded-3xl bg-[linear-gradient(160deg,var(--color-hero-from)_0%,var(--color-hero-to)_100%)] shadow-lg lg:mt-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]"
    >
      <span aria-hidden="true" className="halftone-corner -z-10" />
      <div className="relative flex flex-col items-start px-6 pt-1 pb-8 md:px-10 md:pb-10 lg:py-14 lg:pr-2 lg:pl-14">
        <h1
          id="home-title"
          className="font-display text-[clamp(2rem,9.6vw,2.5rem)] font-extrabold leading-[1] tracking-[-0.03em] text-balance sm:text-5xl xl:text-6xl lg:text-6xl xl:text-7xl"
        >
          Speak English out loud.{" "}
          <span className="block text-accent-ink">Without the fear.</span>
        </h1>
        <p className="mt-4 max-w-[32rem] text-ink-muted sm:text-lg md:text-xl">
          Maya and friends are here to practise with you. Mistakes are welcome here.
        </p>

        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-auto lg:mb-12">
          <Link href="/conversation" className={buttonClasses("primary", "xl")}>
            <Icon name="mic" size={24} />
            {t.conversation.startSpeaking}
          </Link>
          <a href="#practise" className={buttonClasses("secondary", "xl")}>
            Choose a topic
          </a>
        </div>
      </div>

      <FamilyScene />
    </section>
  );
}

function FamilyScene() {
  return (
    <div className="relative order-first h-[262px] sm:h-[360px] lg:order-none lg:h-auto lg:min-h-[520px]">
      {/* soft light behind the family, and two hills to stand on */}
      <div
        aria-hidden="true"
        className="absolute top-[58%] left-1/2 -z-10 aspect-square w-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-glow)_58%,transparent),transparent)]"
      />
      <svg
        viewBox="0 0 600 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="absolute inset-x-0 bottom-0 -z-10 h-[42%] w-full"
      >
        <path d="M0 200C70 120 170 64 290 54C410 44 500 30 600 36V200Z" fill="var(--color-surface)" fillOpacity="0.38" />
        <path d="M0 200C90 150 200 122 330 118C440 115 520 104 600 108V200Z" fill="var(--color-surface)" fillOpacity="0.75" />
      </svg>

      <Sparkle color={SPARKLE_GOLD} className="absolute top-[34%] left-[6%] w-7 animate-twinkle" />
      <Sparkle color={SPARKLE_VIOLET} className="absolute top-[12%] right-[7%] w-5 animate-twinkle [animation-delay:0.9s]" />
      <Sparkle color={SPARKLE_GOLD} className="absolute top-[22%] right-[30%] w-4 animate-twinkle [animation-delay:1.6s]" />
      <Sparkle color={SPARKLE_VIOLET} className="absolute top-[46%] right-[4%] w-3.5 animate-twinkle [animation-delay:0.4s]" />

      {/* back row */}
      <Buddy kind="momo" mood="calm" className="absolute bottom-[31%] left-[61%] w-[15%] animate-float [animation-delay:1.2s]" />
      {/* front row */}
      <Buddy kind="pip" mood="smile" className="absolute bottom-[7%] left-[4%] w-[25%]" />
      <Buddy kind="sunny" mood="grin" pose="cheer" className="absolute right-[4%] bottom-[6%] w-[24%]" />
      <Buddy
        kind="maya"
        mood="talk"
        pose="wave"
        prop="bowtie"
        className="absolute bottom-[9%] left-1/2 w-[40%] -translate-x-1/2 animate-float sm:w-[44%]"
      />

      <SpeechBubble
        className="absolute top-3 left-4 max-w-[11.5rem] px-4 py-2.5 shadow-lg sm:top-6 sm:left-8 sm:max-w-[17rem] lg:top-12 lg:left-[5%] lg:px-5 lg:py-4"
        tailClassName="-bottom-1.5 right-10"
      >
        <p className="font-display text-md font-bold leading-snug sm:text-lg lg:text-2xl lg:leading-tight">
          I’m Maya! What would you like to talk about?
        </p>
      </SpeechBubble>
    </div>
  );
}
