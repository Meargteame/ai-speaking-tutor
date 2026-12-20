"use client";

import Link from "next/link";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { Cast, type CastMood } from "@/components/buddy/Cast";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import type { Mood } from "./moods";

/**
 * The welcome: a big greeting on the left, the Buddy family on a hill on the
 * right (still 3D pictures, each saying hi in a language people most want to learn). Today's
 * session is spelled out as facts (topic, level, speed) and the speed follows
 * the feelings check-in below.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function HomeHero({ mood }: { mood?: Mood }) {
  const { t } = useLocale();

  return (
    <section
      aria-labelledby="home-title"
      className="relative isolate mx-auto mt-5 grid max-w-[1120px] rounded-3xl lg:mt-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-20 rounded-3xl bg-accent-ink" />
      <div className="relative flex flex-col items-start lg:justify-center px-6 pt-1 pb-8 md:px-10 md:pb-10 lg:py-10 lg:pr-2 lg:pl-14">
        <FadedWords words={TEXT_SIDE_WORDS} />
        <h1
          id="home-title"
          className="font-display text-[clamp(2rem,9.6vw,2.5rem)] font-extrabold leading-[1] tracking-[-0.03em] text-balance text-[#ffffff] sm:text-5xl lg:text-6xl"
        >
          Speak out loud.{" "}
          <span className="block text-[var(--color-hero-to)]">Without the fear.</span>
        </h1>
        <p className="mt-4 max-w-[30rem] text-pretty font-medium text-[var(--color-hero-from)] sm:text-md md:text-lg">
          A course crafted by language experts and personalized by AI to fit how you learn. Build your confidence with us, one conversation at a time.
        </p>

        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:mt-8">
          <Link href="/onboarding" className={cx(HERO_BUTTON, "bg-[#ffffff] text-accent-ink")}>
            {t.conversation.startSpeaking}
          </Link>
          <a href="#practise" className={cx(HERO_BUTTON, "bg-[rgb(255_255_255/0.14)] text-[#ffffff]")}>
            Choose a topic
          </a>
        </div>
      </div>

      <FamilyScene />
    </section>
  );
}

/**
 * The hero's buttons, in the light lilacs on the purple hero (the app's other buttons are purple on white).
 * Like the landing page's check-in cards they have a thick edge seen from the top left: hover sinks them
 * halfway into it, a press all the way.
 */
export const HERO_BUTTON =
  "inline-flex h-14 select-none items-center justify-center gap-2 whitespace-nowrap rounded-[16px] px-7 text-[17px] font-bold transition-[translate,box-shadow] duration-fast shadow-[4px_4px_0_#2a1585] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#2a1585] active:translate-x-1 active:translate-y-1 active:shadow-none";

function FamilyScene() {
  return (
    <div className="relative order-first h-[300px] sm:h-[420px] lg:order-none lg:h-auto lg:min-h-[440px]">
      {/* "speak" in other languages, faded into the sky behind the family */}
      <FadedWords words={SCENE_WORDS} />

      {/* the family stands side by side on one ground line: the two on the left face right, the two on the right face left */}
      {/* crops the family's feet at the hero's bottom edge */}
      <div className="absolute inset-0 overflow-clip rounded-t-3xl lg:rounded-none lg:rounded-r-3xl">
      <div className="absolute inset-x-[3%] -bottom-[4%] flex items-end justify-center lg:-inset-x-[1%]">
        <Friend kind="pip" mood="happy" hi="你好!" lang="zh" facing="right" className="w-[23%] lg:w-[29%]" />
        <Friend kind="maya" mood="talk" hi="¡Hola!" lang="es" facing="right" className="z-10 -mx-[2%] w-[30%] lg:-mx-[6%] lg:w-[38%]" />
        <Friend kind="momo" mood="listen" hi="Hello!" lang="en" facing="left" className="w-[23%] lg:w-[29%]" />
        <Friend kind="sunny" mood="happy" hi="Bonjour!" lang="fr" facing="left" className="-ml-[2%] w-[22%] lg:-ml-[6%] lg:w-[28%]" />
      </div>
      </div>
    </div>
  );
}

export type FadedWord = { word: string; lang: string; className: string };

/** "Speak" in many languages, faded into whatever space the hero leaves open. Decoration only, so screen readers skip it. */
export function FadedWords({ words }: { words: readonly FadedWord[] }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 font-display font-extrabold tracking-[-0.02em] text-[rgb(255_255_255/0.2)] select-none">
      {words.map(({ word, lang, className }) => (
        <span key={lang} lang={lang} className={cx("absolute whitespace-nowrap", className)}>
          {word}
        </span>
      ))}
    </div>
  );
}

/** The open sky above the speech bubbles, plus the gaps beside them on wide screens. */
const SCENE_WORDS: readonly FadedWord[] = [
  { word: "Habla", lang: "es", className: "top-[5%] left-[6%] text-3xl sm:text-5xl" },
  { word: "Parle", lang: "fr", className: "top-[3%] right-[8%] text-2xl sm:text-4xl" },
  { word: "Sprich", lang: "de", className: "top-[20%] left-[36%] text-xl sm:text-3xl" },
  { word: "说", lang: "zh", className: "top-[22%] left-[2%] text-2xl sm:text-4xl" },
  { word: "Parla", lang: "it", className: "top-[17%] right-[2%] text-xl sm:text-3xl" },
  { word: "話して", lang: "ja", className: "top-[2%] left-[40%] text-lg sm:text-2xl" },
  { word: "Fala", lang: "pt", className: "top-[31%] right-[24%] text-lg sm:text-2xl" },
  { word: "말해요", lang: "ko", className: "hidden lg:block top-[34%] left-[18%] text-2xl" },
  { word: "Mów", lang: "pl", className: "hidden lg:block top-[38%] right-[4%] text-2xl" },
  // the small gaps around the family's heads and bubbles (wide screens only, where the family's place is fixed)
  { word: "Μίλα", lang: "el", className: "hidden lg:block top-[47%] left-[6%] text-2xl" },
  { word: "Mluv", lang: "cs", className: "hidden lg:block top-[54%] left-[23%] text-xl" },
  { word: "Bicara", lang: "id", className: "hidden lg:block top-[50%] left-[56%] text-2xl" },
  { word: "Puhu", lang: "fi", className: "hidden lg:block top-[62%] left-[51%] text-lg" },
  { word: "Prata", lang: "sv", className: "hidden lg:block top-[52%] right-[3%] text-xl" },
  { word: "พูด", lang: "th", className: "hidden lg:block top-[43%] left-[39%] text-2xl" },
];

/** The bands above the headline and below the buttons, which only open up on wide screens. */
const TEXT_SIDE_WORDS: readonly FadedWord[] = [
  { word: "Говори", lang: "ru", className: "hidden lg:block top-[4%] left-[10%] text-4xl" },
  { word: "Spreek", lang: "nl", className: "hidden lg:block top-[11%] left-[52%] text-2xl" },
  { word: "बोलो", lang: "hi", className: "hidden lg:block top-[2%] right-[4%] text-3xl" },
  { word: "تكلّم", lang: "ar", className: "hidden lg:block bottom-[3%] left-[9%] text-3xl" },
  { word: "Konuş", lang: "tr", className: "hidden lg:block bottom-[6%] left-[44%] text-4xl" },
  { word: "Nói", lang: "vi", className: "hidden lg:block bottom-[2%] right-[6%] text-2xl" },
];

/**
 * One of the family, saying hi in their own language above their head. The pictures all face right, so
 * `facing="left"` mirrors the picture (not the bubble) to turn the ones on the right towards the group.
 * The bubble leans the way they face, with its tail on the near side, pointing back down at them.
 */
function Friend({ kind, mood, hi, lang, facing, className }: { kind: BuddyKind; mood: CastMood; hi: string; lang: string; facing: "left" | "right"; className: string }) {
  const left = facing === "left";
  return (
    <div className={cx("relative flex flex-col items-center", className)}>
      <SpeechBubble
        tail={left ? "bottom-right" : "bottom-left"}
        tailClassName={left ? "-bottom-1.5 right-3 lg:right-4" : "-bottom-1.5 left-3 lg:left-4"}
        className={cx("relative z-10 -mb-[6%] px-3 py-1 lg:px-4 lg:py-1.5", left ? "-translate-x-[18%]" : "translate-x-[18%]")}
      >
        <p lang={lang} dir="auto" className="font-display text-sm font-bold whitespace-nowrap sm:text-md lg:text-lg">{hi}</p>
      </SpeechBubble>
      <Cast kind={kind} mood={mood} className={cx("w-full", left && "-scale-x-100")} />
    </div>
  );
}
