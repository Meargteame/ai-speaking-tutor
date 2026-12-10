"use client";

import { Buddy } from "@/components/buddy/Buddy";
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
 */
export function CheckIn({ mood, onMood, className }: { mood: Mood; onMood: (m: Mood) => void; className?: string }) {
  const { t } = useLocale();
  const tutor = learner.tutorName;

  return (
    <section aria-labelledby="checkin-title" className={cx(cardClasses(), className)}>
      <h2 id="checkin-title" className="font-display text-3xl font-extrabold leading-tight">
        <span className="sm:hidden">{t.home.checkInTitleShort}</span>
        <span className="hidden sm:inline">{t.home.checkInTitle}</span>
      </h2>
      <p className="mt-1 text-ink-muted">{format(t.home.checkInNote, { tutor })}</p>

      <div role="group" aria-labelledby="checkin-title" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {moods.map((m) => {
          const on = m.id === mood;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={on}
              onClick={() => onMood(m.id)}
              className={cx(
                "relative flex flex-col items-center gap-1 rounded-3xl border-2 px-3 pt-4 pb-3 font-display text-lg font-bold transition-[border-color,background-color,transform] duration-fast active:scale-[0.97]",
                on ? "border-primary bg-primary-soft" : "border-line hover:border-glow hover:bg-surface-2/50",
              )}
            >
              {on && (
                <span className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full bg-primary text-on-primary">
                  <Icon name="check" size={14} strokeWidth={3} />
                </span>
              )}
              <Buddy kind={m.kind} mood={m.face} blink={false} className="w-[76px]" />
              {moodText(t, m.id).label}
            </button>
          );
        })}
      </div>

      <p
        aria-live="polite"
        className="mt-5 flex items-center gap-3 rounded-2xl bg-success-soft px-4 py-3 font-bold text-success"
      >
        <Icon name="speed" size={22} className="shrink-0" />
        {format(moodText(t, mood).effect, { tutor })}
      </p>
    </section>
  );
}
