"use client";

import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { learner, minutesToday } from "@/lib/mock/data";

/** Mock dates are calendar days: format them in UTC so no time zone shifts them. */
const utcDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

/** The streak, the last seven days, and today's free minutes. */
export function WeekCard({ className }: { className?: string }) {
  const { locale, t } = useLocale();
  const narrow = new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" });
  const long = new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" });
  const days = learner.lastSevenDays;

  return (
    <section aria-labelledby="week-title" className={cx(cardClasses(), "flex flex-col", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="week-title" className="font-display text-3xl font-extrabold leading-tight">
            {t.home.weekTitle}
          </h2>
          <p className="mt-1 text-ink-muted">{format(t.home.longestStreak, { n: learner.longestStreakDays })}</p>
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft py-2 pr-4 pl-3 font-display text-lg font-extrabold text-warning">
          <Icon name="flame" size={20} />
          {format(t.home.streak, { n: learner.streakDays })}
        </p>
      </div>

      <ol className="mt-6 mb-6 grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day, i) => {
          const date = utcDay(day.date);
          const isToday = i === days.length - 1;
          return (
            <li key={day.date} className="flex flex-col items-center gap-1.5">
              <span
                className={cx(
                  "grid aspect-square w-full max-w-12 place-items-center rounded-full",
                  day.practised ? "bg-primary text-on-primary" : "border-2 border-dashed border-line text-ink-muted",
                  isToday && "ring-4 ring-primary-soft",
                )}
              >
                {day.practised && <Icon name="check" size={20} strokeWidth={2.75} />}
              </span>
              <span aria-hidden="true" className={cx("text-sm font-extrabold", isToday ? "text-accent-ink" : "text-ink-muted")}>
                {narrow.format(date)}
              </span>
              <span className="sr-only">
                {isToday ? t.home.today : long.format(date)}: {day.practised ? t.home.dayDone : t.home.dayMissed}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-auto flex items-center gap-4 rounded-3xl bg-surface-2 p-4">
        <Ring value={minutesToday.left / minutesToday.limit} size={104} stroke={10} track="var(--color-surface)">
          <span className="block font-display text-3xl font-extrabold leading-none">{minutesToday.left}</span>
          <span className="mx-auto block max-w-[4.75rem] text-xs leading-tight font-bold text-ink-muted">{t.home.minLeft}</span>
        </Ring>
        <div>
          <h3 className="font-display text-xl font-extrabold">{t.home.minutesTitle}</h3>
          <p className="text-ink-muted">
            {format(t.home.minutesBody, { used: minutesToday.used, total: minutesToday.limit })}
          </p>
        </div>
      </div>
    </section>
  );
}
