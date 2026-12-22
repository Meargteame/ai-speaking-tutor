"use client";

import Link from "next/link";
import { HERO_BUTTON } from "@/components/home/HomeHero";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { cx } from "@/lib/cx";
import { band, bandTitle, Block, card, Cta, PageHero, SectionHead, SiteShell, wrap } from "./Site";

/*
 * The Spanish course: what a unit holds, the 25 units to DELE A2, and what the exam's speaking part asks for.
 * Follows content/syllabus.md. Only the live units say "Available now": when a draft unit goes live, raise LIVE_UNITS.
 */
const LIVE_UNITS = 3;

const unitParts: [ClayIconName, string, string][] = [
  ["book", "Short lessons", "4 or 5 lessons of six phrases each. The last one reviews the unit."],
  ["mic", "Say it out loud", "Every lesson has a phrase to say and a question from Maya to answer."],
  ["target", "A spoken checkpoint", "Each unit ends with a role-play, like ordering at a café or checking in."],
  ["check", "A guide", "The grammar and sounds behind the phrases, explained in plain English."],
];

const units: [level: "A1" | "A2", title: string][] = [
  ["A1", "Hello and introductions"], ["A1", "At the café"], ["A1", "Getting around"], ["A1", "Shopping at the market"],
  ["A1", "Days, times and making plans"], ["A1", "Checking into a hotel"], ["A1", "My family"], ["A1", "Work and studies"],
  ["A1", "Describing people"], ["A1", "My home"], ["A1", "My day"], ["A1", "Free time and likes"],
  ["A1", "Weather, months and dates"],
  ["A2", "Shopping for clothes"], ["A2", "At the restaurant"], ["A2", "Health"], ["A2", "What have you done?"],
  ["A2", "Plans and the future"], ["A2", "Last weekend"], ["A2", "Your last holiday"], ["A2", "When I was little"],
  ["A2", "Phone calls and errands"], ["A2", "Instructions and advice"], ["A2", "Opinions and comparisons"],
  ["A2", "Putting it all together"],
];

const examTasks: [string, string][] = [
  ["Talk about yourself", "A short talk about you and your life: your family, your work, your day."],
  ["Describe a photo", "Say what you see, and keep talking when you don’t know a word."],
  ["A role-play", "An everyday situation: a shop, a restaurant, the doctor’s or a ticket office."],
];

export function CoursePage() {
  return (
    <SiteShell>
      <PageHero title="Learn Spanish by speaking," accent="all the way to A2." kind="maya" mood="talk"
        text="The Spanish of Spain, from your first “Hola” to the level of the DELE A2 exam. Short lessons you say out loud, with friendly characters.">
        <Link href="/onboarding" className={cx(HERO_BUTTON, "bg-[#ffffff] text-accent-ink")}>Start free</Link>
        <a href="#units" className={cx(HERO_BUTTON, "bg-[rgb(255_255_255/0.14)] text-[#ffffff]")}>See the units</a>
      </PageHero>

      <Block>
        <section aria-labelledby="unit-title" className={wrap}>
          <div className="rounded-[32px] bg-surface-2 px-6 py-12 md:px-12 md:py-16">
            <SectionHead id="unit-title" center title="What’s in every unit" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {unitParts.map(([icon, title, body]) => (
                <li key={title} className={card}>
                  <ClayIcon name={icon} size={52} className="-ml-1" />
                  <h3 className="mt-4 font-display text-[26px] leading-tight font-bold">{title}</h3>
                  <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Block>

      <Block>
        <section id="units" aria-labelledby="units-title" className={cx(wrap, "scroll-mt-24")}>
          <div className={cx(band, "bg-[var(--tint-blue)]")}>
            <h2 id="units-title" className={bandTitle}>25 units to DELE A2</h2>
            <p className="mt-3 max-w-[40rem] text-[17px] text-ink-muted">
              Units 1 to {LIVE_UNITS} are ready now. The rest are being written and checked, and arrive one by one.
            </p>
            {(["A1", "A2"] as const).map((level) => (
              <div key={level} className="mt-10">
                <h3 className="font-display text-[24px] font-bold">{level === "A1" ? "A1 · The basics" : "A2 · Everyday life"}</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {units.map(([l, title], i) => {
                    if (l !== level) return null;
                    const live = i < LIVE_UNITS;
                    return (
                      <li key={title} className="flex items-center gap-4 rounded-[22px] border-2 border-line bg-surface px-5 py-4 shadow-[4px_4px_0_var(--color-line)]">
                        <span className={cx("grid size-11 shrink-0 place-items-center rounded-full font-display text-[18px] font-bold tabular-nums", live ? "bg-primary text-on-primary" : "bg-surface-2 text-ink-muted")}>{i + 1}</span>
                        <span className="min-w-0">
                          <span className="block text-[17px] leading-snug font-bold">{title}</span>
                          <span className={cx("text-[14px] font-bold", live ? "text-[var(--color-success)]" : "text-faint")}>{live ? "Available now" : "Coming soon"}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </Block>

      <Block>
        <section aria-labelledby="exam-title" className={wrap}>
          <div className={band} style={{ background: "var(--tint-yellow)" }}>
            <h2 id="exam-title" className={bandTitle}>Ready for the speaking exam</h2>
            <p className="mt-3 max-w-[44rem] text-[17px] text-ink-muted">
              DELE A2 is the official Spanish diploma from the Instituto Cervantes. Its speaking part has three tasks, and the lessons
              and checkpoints practice each one.
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {examTasks.map(([title, body]) => (
                <li key={title} className={card}>
                  <h3 className="font-display text-[26px] leading-tight font-bold">{title}</h3>
                  <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{body}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] text-ink-muted">
              The exam also has reading, listening and writing parts. The course focuses on speaking. Talkly isn’t part of the Instituto Cervantes.
            </p>
          </div>
        </section>
      </Block>

      <Block><Cta title="Say your first “Hola” today" /></Block>
    </SiteShell>
  );
}
