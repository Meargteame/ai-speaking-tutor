"use client";

import Link from "next/link";
import { HERO_BUTTON } from "@/components/home/HomeHero";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { FlagTile } from "@/components/learn/FlagTile";
import { cx } from "@/lib/cx";
import { COURSES, comingSoon, getCourse, type CourseId } from "@/lib/course";
import { band, bandTitle, Block, card, Cta, PageHero, SectionHead, SiteShell, wrap } from "./Site";

/*
 * What a language course holds and its units, read from the course itself, so a new language gets
 * its page the moment it has a unit: nothing here is written per language.
 */

/** How many units are A1; the rest are A2 (each language's outline sets its own split). */
const A1_UNITS: Record<CourseId, number> = { es: 13, fr: 13, it: 13, de: 15, "pt-br": 13, "pt-pt": 13, en: 13, ja: 15 };

const unitParts: [ClayIconName, string, string][] = [
  ["book", "Short lessons", "4 or 5 lessons of six phrases each. The last one reviews the unit."],
  ["mic", "Say it out loud", "Every lesson has a phrase to say and a question from Maya to answer."],
  ["target", "A spoken checkpoint", "Each unit ends with a role-play, like ordering at a café or checking in."],
  ["check", "A guide", "The grammar and sounds behind the phrases, explained in plain English."],
];

const firstPhrase = (example: string) => example.split(/[.!?]\s/)[0].replace(/[.!?]$/, "");

export function LanguagePage({ id }: { id: CourseId }) {
  const course = getCourse(id);
  const { meta, units } = course;
  const a1 = A1_UNITS[id] ?? 13;
  const hello = firstPhrase(units[0].example);

  return (
    <SiteShell>
      <PageHero title={`Learn ${meta.language} by speaking,`} accent="all the way to A2." kind="maya" mood="talk"
        text={`The ${meta.language} of ${meta.variety}, from your first “${hello}” to everyday conversations. Short lessons you say out loud, with friendly characters.`}>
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
            <h2 id="units-title" className={bandTitle}>{units.length} units, from A1 to A2</h2>
            <p className="mt-3 max-w-[40rem] text-[17px] text-ink-muted">
              Every unit is a real situation: you learn the phrases, say them out loud, then try them in a role-play.
            </p>
            {(["A1", "A2"] as const).map((level) => (
              <div key={level} className="mt-10">
                <h3 className="font-display text-[24px] font-bold">{level === "A1" ? "A1 · The basics" : "A2 · Everyday life"}</h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {units.filter((u) => (u.id <= a1 ? "A1" : "A2") === level).map((u) => (
                    <li key={u.id} className="flex items-center gap-4 rounded-[22px] border-2 border-line bg-surface px-5 py-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-display text-[18px] font-bold text-on-primary tabular-nums">{u.id}</span>
                      <span className="min-w-0">
                        <span className="block text-[17px] leading-snug font-bold">{u.title}</span>
                        <span lang={meta.htmlLang} className="block text-[14px] text-ink-muted">{firstPhrase(u.example)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      </Block>

      <Block><Cta title={`Say your first “${hello}” today`} /></Block>
    </SiteShell>
  );
}

/** Every language: the ones open now, and the ones coming. */
export function LanguagesIndex() {
  const open = COURSES.map((c) => c.meta);
  const soon = comingSoon(open.map((m) => m.id));
  return (
    <SiteShell>
      <PageHero title="Learn a language" accent="by speaking it." kind="maya" mood="talk"
        text="Pick a language and start saying your first phrases today. Every course goes from A1 to A2, with every line spoken by a recorded voice.">
        <Link href="/onboarding" className={cx(HERO_BUTTON, "bg-[#ffffff] text-accent-ink")}>Start free</Link>
      </PageHero>

      <Block>
        <section aria-labelledby="open-title" className={wrap}>
          <SectionHead id="open-title" title="Ready now" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {open.map((m) => (
              <li key={m.id}>
                <Link href={`/languages/${m.id}`} className={cx(card, "flex items-center gap-4 transition-colors hover:bg-surface-2")}>
                  <FlagTile course={m.id} w={64} />
                  <span>
                    <span className="block font-display text-[26px] leading-tight font-bold">{m.language}</span>
                    <span lang={m.htmlLang} className="block text-[15px] text-ink-muted">{m.ownName} · {m.variety}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Block>

      {soon.length > 0 && (
        <Block>
          <section aria-labelledby="soon-title" className={wrap}>
            <SectionHead id="soon-title" title="Coming soon" />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {soon.map((p) => (
                <li key={p.id} className="flex items-center gap-4 rounded-[28px] border-2 border-dashed border-line p-7 text-ink-muted">
                  <FlagTile course={p.id} w={64} />
                  <span>
                    <span className="block font-display text-[26px] leading-tight font-bold">{p.language}</span>
                    <span lang={p.htmlLang} className="block text-[15px]">{p.ownName}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Block>
      )}

      <Block><Cta title="Say your first words today" /></Block>
    </SiteShell>
  );
}
