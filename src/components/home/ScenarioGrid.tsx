"use client";

import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { pastel, scenarioArt } from "@/components/buddy/scenarioArt";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { scenarios } from "@/lib/mock/data";
import type { ScenarioTopic } from "@/lib/mock/types";

type Filter = "all" | ScenarioTopic;
const filters: Filter[] = ["all", "work", "daily", "travel"];

/** Scenario cards, each hosted by a friend holding the right prop. The topic chips really filter. */
export function ScenarioGrid() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? scenarios : scenarios.filter((s) => s.topic === filter);
  const filterLabel: Record<Filter, string> = {
    all: t.home.topicAll,
    work: t.home.topicWork,
    daily: t.home.topicDaily,
    travel: t.home.topicTravel,
  };

  return (
    <section id="scenarios" aria-labelledby="scenarios-title" className="mt-14 scroll-mt-6 lg:mt-20">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 id="scenarios-title" className="font-display text-4xl font-extrabold leading-none tracking-[-0.01em] md:text-5xl xl:text-6xl">
          {t.home.scenariosTitle}
        </h2>
        <div role="group" aria-label={t.home.topicsLabel} className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const on = f === filter;
            const count = f === "all" ? scenarios.length : scenarios.filter((s) => s.topic === f).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={cx(
                  "inline-flex min-h-tap items-center gap-2 rounded-full pr-2 pl-4 font-display text-md font-bold transition-colors duration-fast",
                  on ? "bg-primary text-on-primary shadow-pop" : "bg-surface text-ink shadow-sm hover:bg-primary-soft",
                )}
              >
                {filterLabel[f]}
                <span
                  className={cx(
                    "grid min-w-7 place-items-center rounded-full px-1.5 py-0.5 text-sm",
                    on ? "bg-on-primary/20" : "bg-surface-2 text-ink-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
        {shown.map((s) => {
          const art = scenarioArt[s.key];
          const copy = t.scenarios[s.key];
          return (
            <li key={s.id}>
              <Link
                href="/conversation"
                className={cx(
                  "group relative isolate flex h-full min-h-[288px] flex-col overflow-clip rounded-card p-6 shadow-md transition-[transform,box-shadow] duration-base ease-standard hover:-translate-y-1 hover:shadow-pop",
                  pastel[art.ground],
                )}
              >
                <span className="w-fit rounded-full bg-surface/80 px-3 py-1.5 text-sm font-bold">
                  {format(t.home.minutesLevel, { n: s.minutes, level: s.level })}
                </span>
                <h3 className="mt-4 max-w-[68%] font-display text-2xl font-extrabold leading-tight xl:text-3xl xl:leading-tight">
                  {copy.title}
                </h3>
                <p className="mt-1.5 mb-5 max-w-[60%] text-ink">{copy.note}</p>
                <Buddy
                  kind={art.kind}
                  prop={art.prop}
                  mood={art.mood}
                  blink={false}
                  className="absolute right-[5%] bottom-[-6%] -z-10 w-[42%] max-w-[180px] transition-transform duration-base ease-standard group-hover:-translate-y-1.5 group-hover:rotate-[-3deg]"
                />
                <span className="mt-auto inline-flex min-h-tap w-fit items-center gap-1.5 rounded-full bg-primary px-5 font-display text-md font-bold text-on-primary">
                  {t.home.start}
                  <Icon name="arrowRight" size={18} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
