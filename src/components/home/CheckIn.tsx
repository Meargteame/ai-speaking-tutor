"use client";

import { Cast } from "@/components/buddy/Cast";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { learner } from "@/lib/mock/data";
import { moodText, moods, type Mood } from "./moods";

/**
 * Feelings check-in. It isn't decoration: the answer sets the tutor's speed
 * (shown in the hero's "Today's session" facts and in the line below).
 *
 * `strip` (the landing page): sits on a lilac band; each feeling shows what it does to the tutor
 * up front, so there is no separate answer line, and tapping the picked one again unpicks it. On wide screens the question sits to the left of the four.
 */
export function CheckIn({ mood, onMood, className, strip = false }: { mood: Mood | null; onMood: (m: Mood | null) => void; className?: string; strip?: boolean }) {
  const { t } = useLocale();
  const tutor = learner.tutorName;

  return (
    <section
      aria-labelledby="checkin-title"
      className={cx(strip ? "rounded-card bg-[var(--tint-lilac)] p-6 lg:flex lg:items-center lg:gap-8" : cardClasses(), className)}
    >
      <div className={cx(strip && "lg:w-[17rem] lg:shrink-0 xl:w-[19rem]")}>
      <h2 id="checkin-title" className={cx("font-display text-3xl font-extrabold leading-tight", strip && "lg:text-[28px]")}>
        <span className="sm:hidden">{t.home.checkInTitleShort}</span>
        <span className="hidden sm:inline">{t.home.checkInTitle}</span>
      </h2>
      {!strip && <p className="mt-1 text-ink-muted">{format(t.home.checkInNote, { tutor })}</p>}
      </div>

      <div
        role="group"
        aria-labelledby="checkin-title"
        className={cx("mt-6 grid grid-cols-2 gap-3 md:grid-cols-4", strip && "lg:mt-0 lg:flex-1 lg:gap-3")}
      >
        {moods.map((m) => {
          const on = m.id === mood;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={on}
              onClick={() => onMood(strip && on ? null : m.id)}
              className={cx(
                "relative flex flex-col items-center gap-1 rounded-3xl border-2 px-3 pt-4 pb-3 font-display text-lg font-bold duration-fast",
                strip
                  ? "transition-[border-color,translate,box-shadow]"
                  : "transition-[border-color,background-color,transform] active:scale-[0.97]",
                strip && "bg-surface text-center lg:flex-row lg:items-center lg:gap-3 lg:rounded-[22px] lg:p-3 lg:pr-4 lg:text-left",
                strip
                  ? on
                    ? "border-primary shadow-[4px_4px_0_var(--color-primary)]"
                    : /* hover sinks it halfway into its edge, a press all the way; the color stays gray until it's picked */
                      "border-line shadow-[4px_4px_0_var(--color-line)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_var(--color-line)] active:translate-x-1 active:translate-y-1 active:shadow-none"
                  : on
                    ? "border-primary bg-primary-soft"
                    : "border-line hover:border-glow hover:bg-surface-2/50",
              )}
            >
              {on && !strip && (
                <span className={cx("absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full bg-primary text-on-primary")}>
                  <Icon name="check" size={14} strokeWidth={3} />
                </span>
              )}
              {strip ? (
                /* zoomed in to head and shoulders: the tile cuts them off at the chest */
                <span className="relative block size-[76px] shrink-0 overflow-hidden rounded-[18px] bg-[var(--tint-lilac)] lg:size-16">
                  <Cast kind={m.kind} mood={m.face} className="absolute top-[6%] left-1/2 w-[135%] max-w-none -translate-x-1/2" />
                </span>
              ) : (
                <Cast kind={m.kind} mood={m.face} className="w-[76px] shrink-0" />
              )}
              {strip ? (
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span>{moodText(t, m.id).label}</span>
                  <span className={cx("font-sans text-[14px] leading-snug font-medium lg:min-h-[2lh]", on ? "text-primary" : "text-ink-muted")}>
                    {format(moodText(t, m.id).effect, { tutor })}
                  </span>
                </span>
              ) : (
                moodText(t, m.id).label
              )}
            </button>
          );
        })}
      </div>

      {!strip && mood && (
      <p
        aria-live="polite"
        className={cx("mt-5 flex items-center gap-3 rounded-2xl bg-success-soft px-4 py-3 font-bold text-success", strip && "lg:mt-0 lg:min-w-0 lg:flex-1")}
      >
        <Icon name="speed" size={22} className="shrink-0" />
        {format(moodText(t, mood).effect, { tutor })}
      </p>
      )}
    </section>
  );
}
