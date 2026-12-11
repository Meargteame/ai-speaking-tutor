"use client";

import Link from "next/link";
import { Buddy, type BuddyKind, type BuddyMood } from "@/components/buddy/Buddy";
import { pastel } from "@/components/buddy/scenarioArt";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { DiffText } from "@/components/home/TopFixCard";
import { AppHeader, TabBar, pageClass } from "@/components/layout/AppNav";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { diffWords } from "@/lib/diff";
import { format } from "@/lib/i18n/format";
import { learner, minutesToday, report, scenarios } from "@/lib/mock/data";

type Skill = "pronunciation" | "fluency" | "grammar";

/** Each skill has a friend and a pastel, used by its score card and its fixes. */
const skillArt: Record<Skill, { kind: BuddyKind; mood: BuddyMood; ground: keyof typeof pastel }> = {
  pronunciation: { kind: "momo", mood: "talk", ground: "peach" },
  fluency: { kind: "pip", mood: "smile", ground: "mint" },
  grammar: { kind: "sunny", mood: "think", ground: "butter" },
};
const skills: Skill[] = ["pronunciation", "fluency", "grammar"];

/**
 * After a session: celebrate first, then the three scores, then the top
 * three fixes (what we heard → a better way → why), then what's next.
 * Scores are out of 100 and never compared with other people.
 */
export function ReportScreen() {
  const { t } = useLocale();
  const r = t.report;
  const scenario = scenarios.find((s) => s.id === report.scenarioId) ?? scenarios[0];
  const skillText: Record<Skill, { label: string; note: string }> = {
    pronunciation: { label: r.pronunciation, note: r.pronunciationNote },
    fluency: { label: r.fluency, note: r.fluencyNote },
    grammar: { label: r.grammar, note: r.grammarNote },
  };
  const fixText = [
    { title: r.f1Title, why: r.f1Why },
    { title: r.f2Title, why: r.f2Why },
    { title: r.f3Title, why: r.f3Why },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader current="progress" />
      <main className={cx(pageClass, "pb-8 lg:pb-20")}>
        {/* Celebration */}
        <section aria-labelledby="report-title" className={cx(sceneGround, "mt-5 grid lg:mt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]")}>
          <SceneDecor glowAt="76% 58%" />
          <div className="flex flex-col items-start px-6 pt-2 pb-8 md:px-10 lg:py-14 lg:pl-14">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface/85 py-2 pr-4 pl-3 font-display text-md font-bold">
              <Icon name="briefcase" size={18} className="text-accent-ink" />
              {format(r.meta, { scenario: t.scenarios[scenario.key].title, n: report.durationMinutes, tutor: learner.tutorName })}
            </p>
            <h1
              id="report-title"
              className="mt-5 font-display text-[clamp(2.25rem,10.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.03em] text-balance sm:text-5xl xl:text-6xl"
            >
              {format(r.headline, { name: learner.name })}
            </h1>
            <p className="mt-4 max-w-[32rem] text-ink-muted sm:text-lg md:text-xl">{r.overallNote}</p>
            <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/conversation" className={buttonClasses("primary", "xl")}>
                <Icon name="mic" size={24} />
                {r.practiseAgain}
              </Link>
              <Link href="/home" className={buttonClasses("secondary", "xl")}>
                {r.backHome}
              </Link>
            </div>
          </div>
          <div className="relative order-first flex h-[250px] items-center justify-center sm:h-[320px] lg:order-none lg:h-auto lg:min-h-[440px]">
            <Ring
              value={report.overall / 100}
              size={190}
              stroke={18}
              track="var(--color-surface)"
              className="mb-6 rounded-full bg-surface/60 shadow-glow max-sm:scale-[0.82] lg:scale-110"
            >
              <span className="block font-display text-6xl font-extrabold leading-none">{report.overall}</span>
              <span className="block text-sm font-bold text-ink-muted">{r.outOf}</span>
              <span className="sr-only">{r.overall}</span>
            </Ring>
            <Buddy
              kind="maya"
              mood={report.overall >= 70 ? "grin" : "smile"}
              pose="cheer"
              prop="medal"
              fx="sparkle"
              className="absolute bottom-[6%] left-[8%] w-[34%] max-w-[170px] animate-float lg:left-[6%]"
            />
          </div>
        </section>

        {/* Scores */}
        <section aria-labelledby="scores-title" className="mt-12 lg:mt-16">
          <h2 id="scores-title" className="font-display text-4xl font-extrabold leading-none md:text-5xl">
            {r.scoresTitle}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-5">
            {skills.map((skill) => {
              const art = skillArt[skill];
              const score = report.scores[skill];
              return (
                <li key={skill} className={cx("relative isolate overflow-clip rounded-card p-6 shadow-md", pastel[art.ground])}>
                  <h3 className="font-display text-2xl font-extrabold">{skillText[skill].label}</h3>
                  <p className="mt-2 font-display text-6xl font-extrabold leading-none">
                    {score}
                    <span className="text-2xl text-ink-muted">/100</span>
                  </p>
                  <div aria-hidden="true" className="mt-4 h-3 max-w-[62%] rounded-full bg-surface/70">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${score}%` }} />
                  </div>
                  <p className="mt-4 max-w-[64%] text-ink">{skillText[skill].note}</p>
                  <Buddy kind={art.kind} mood={score < 60 ? "worried" : score >= 75 ? "grin" : art.mood} className="absolute right-[4%] bottom-[-8%] -z-10 w-[34%] max-w-[150px]" />
                </li>
              );
            })}
          </ul>
        </section>

        {/* Top fixes */}
        <section aria-labelledby="fixes-title" className="mt-12 lg:mt-16">
          <h2 id="fixes-title" className="font-display text-4xl font-extrabold leading-none md:text-5xl">
            {r.fixesTitle}
          </h2>
          <p className="mt-2 text-lg text-ink-muted">{r.fixesNote}</p>
          <ol className="mt-6 grid gap-4 lg:grid-cols-3 lg:gap-5">
            {report.topFixes.map((fix, i) => {
              const skill = fix.category as Skill;
              const { heard, better } = diffWords(fix.youSaid, fix.tryInstead);
              return (
                <li key={fix.id} className={cx(cardClasses(), "flex flex-col")}>
                  <div className="flex items-center gap-3">
                    <span className={cx("grid size-11 shrink-0 place-items-center rounded-full font-display text-xl font-extrabold", pastel[skillArt[skill].ground])}>
                      {i + 1}
                    </span>
                    <span className="text-sm font-bold text-ink-muted">{skillText[skill].label}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight">{fixText[i].title}</h3>
                  <p className="mt-4 font-display text-md font-bold text-ink-muted">{t.home.weHeard}</p>
                  <p lang="en" className="mt-1.5 rounded-bubble rounded-bl-md bg-bubble-learner px-4 py-3 text-lg">
                    <DiffText parts={heard} />
                  </p>
                  <p className="mt-3 font-display text-md font-bold text-correction">{t.home.betterWay}</p>
                  <p lang="en" className="mt-1.5 rounded-bubble rounded-bl-md bg-correction-soft px-4 py-3 text-lg">
                    <DiffText parts={better} />
                  </p>
                  <p className="mt-3 mb-5 text-ink">{fixText[i].why}</p>
                  <Link href="/conversation" className={cx(buttonClasses("soft", "md"), "mt-auto w-fit")}>
                    <Icon name="mic" size={20} />
                    {t.home.practiseIt}
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* What's next */}
        <section
          aria-labelledby="next-title"
          className={cx(cardClasses(), "mt-12 flex flex-col gap-5 md:flex-row md:items-center lg:mt-16")}
        >
          <Ring value={minutesToday.left / minutesToday.limit} size={104} stroke={10}>
            <span className="block font-display text-3xl font-extrabold leading-none">{minutesToday.left}</span>
            <span className="mx-auto block max-w-[4.75rem] text-xs leading-tight font-bold text-ink-muted">{t.home.minLeft}</span>
          </Ring>
          <div className="min-w-0 flex-1">
            <h2 id="next-title" className="font-display text-3xl font-extrabold">
              {r.nextTitle}
            </h2>
            <p className="mt-1 text-ink-muted">
              {format(t.home.minutesBody, { used: minutesToday.used, total: minutesToday.limit })}
            </p>
          </div>
          <Link href="/conversation" className={buttonClasses("primary", "lg")}>
            <Icon name="mic" size={22} />
            {r.practiseAgain}
          </Link>
        </section>
      </main>
      <TabBar current="progress" />
    </div>
  );
}
