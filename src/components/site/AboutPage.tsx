"use client";

import Link from "next/link";
import { Cast } from "@/components/buddy/Cast";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { band, bandTitle, Block, card, Cta, PageHero, SectionHead, SiteShell, wrap } from "./Site";
import { cx } from "@/lib/cx";

/*
 * About: why Voquilo exists, the cast, and how AI is used. No team names or numbers yet: add them when they're real.
 * The AI section must stay in step with the privacy policy.
 */
const beliefs: [string, string][] = [
  ["Speaking first", "Most apps get you reading and tapping. Voquilo gets you saying things out loud from your first lesson."],
  ["Kind feedback", "You see what we heard before any correction, then one clear fix at a time. Mistakes are part of it."],
  ["Your pace", "Tell us how you feel today. Nervous? We slow down and wait longer for you."],
];

// each one hosts the scenarios the landing page shows them in (scenarioArt)
const cast: [BuddyKind, string, string][] = [
  ["maya", "Maya", "The purple cat who asks you a question in every lesson."],
  ["pip", "Pip", "The frog who’s always up for a chat at work."],
  ["sunny", "Sunny", "The chick who’s ready for any trip or meeting."],
  ["momo", "Momo", "The fox who knows every café and hotel desk."],
];

export function AboutPage() {
  return (
    <SiteShell>
      <PageHero title="Made for people" accent="who are nervous to speak." kind="pip" mood="happy"
        text="Voquilo is a calm place to practice a new language out loud. Speak at your own pace, see what we heard, and get one kind fix at a time." />

      <Block>
        <section aria-labelledby="beliefs-title" className={wrap}>
          <div className="rounded-[32px] bg-surface-2 px-6 py-12 md:px-12 md:py-16">
            <SectionHead id="beliefs-title" center title="What we believe" />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {beliefs.map(([title, body]) => (
                <li key={title} className={card}>
                  <h3 className="font-display text-[28px] leading-tight font-bold">{title}</h3>
                  <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Block>

      <Block>
        <section aria-labelledby="cast-title" className={wrap}>
          <div className={cx(band, "bg-[var(--tint-blue)]")}>
            <h2 id="cast-title" className={bandTitle}>Meet the cast</h2>
            <p className="mt-3 max-w-[40rem] text-[17px] text-ink-muted">Four friends lead your lessons and play the people you meet. Each one has their own voice.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {cast.map(([kind, name, line]) => (
                <li key={kind} className={cx(card, "text-center")}>
                  <Cast kind={kind} mood="happy" className="mx-auto w-36" />
                  <h3 className="mt-3 font-display text-[28px] leading-tight font-bold">{name}</h3>
                  <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Block>

      <Block>
        <section aria-labelledby="ai-title" className={wrap}>
          <div className={cx(band, "grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")} style={{ background: "var(--tint-yellow)" }}>
            <div>
              <h2 id="ai-title" className={bandTitle}>How we use AI</h2>
              <p className="mt-3 text-[17px] text-ink-muted">Honest answers, in plain words.</p>
            </div>
            <ul className="grid gap-3 text-[17px] leading-[26px]">
              <li className={card}><strong>It listens.</strong> When you speak, AI writes down what you said and checks how it sounded.</li>
              <li className={card}><strong>It gives feedback.</strong> It shows what we heard, then suggests a better way to say it.</li>
              <li className={card}><strong>It talks back.</strong> In Premium free talk, AI plays Maya, a patient conversation partner.</li>
              <li className={card}><strong>It doesn’t keep your voice.</strong> Voquilo doesn’t store your recordings. The <Link href="/privacy" className="font-bold text-primary underline">privacy policy</Link> says exactly what happens.</li>
            </ul>
          </div>
        </section>
      </Block>

      <Block><Cta /></Block>
    </SiteShell>
  );
}
