"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { learner, minutesToday } from "@/lib/mock/data";

export type NavKey = "learn" | "review" | "talk" | "translate" | "progress" | "profile" | "settings";

const navItems: { key: NavKey; href: string; icon: IconName; label: string }[] = [
  { key: "learn", href: "/course", icon: "home", label: "Learn" },
  { key: "review", href: "/review", icon: "replay", label: "Review" },
  { key: "translate", href: "/translate", icon: "chat", label: "Translate" },
  { key: "progress", href: "/progress", icon: "chart", label: "Progress" },
];

/** Page width shared by every app screen: 1240px max, 20px margins on a phone. */
export const pageClass = "mx-auto w-full max-w-page px-5 md:px-10";

/**
 * App header: Maya and the wordmark, the main nav as a floating pill
 * (desktop), today's free minutes, and the learner's avatar. On a phone the
 * nav moves to the TabBar at the bottom, near the thumb.
 */
export function AppHeader({ current }: { current?: NavKey }) {
  const { t } = useLocale();
  return (
    <header className={cx(pageClass, "flex items-center justify-between gap-3 pt-[calc(var(--safe-top)+1rem)] lg:pt-7")}>
      <Link href="/" className="-ml-1 flex min-h-tap items-center gap-1.5 rounded-full pr-2">
        <Buddy kind="maya" blink={false} className="w-10 sm:w-11" />
        <span className="font-display text-xl font-extrabold tracking-tight text-accent-ink sm:text-2xl">
          {t.app.name}
        </span>
      </Link>

      <nav aria-label={t.nav.label} className="hidden lg:block">
        <ul className="flex items-center gap-1 rounded-full bg-surface p-1.5 shadow-lg">
          {navItems.map((item) => {
            const on = item.key === current;
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={on ? "page" : undefined}
                  className={cx(
                    "inline-flex min-h-tap items-center gap-2 rounded-full px-5 font-display text-md font-bold transition-colors duration-fast",
                    on ? "bg-primary text-on-primary" : "text-ink-muted hover:bg-primary-soft hover:text-accent-ink",
                  )}
                >
                  <Icon name={item.icon} size={18} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <p className="inline-flex min-h-tap items-center gap-2 rounded-full bg-surface pr-4 pl-2.5 text-sm font-bold shadow-sm">
          <Ring
            value={minutesToday.left / minutesToday.limit}
            size={26}
            stroke={5}
            track="var(--color-accent-soft)"
          />
          {format(t.conversation.minutesLeft, { n: minutesToday.left })}
        </p>
        <Link href="/profile" aria-label="Profile" className="grid size-11 place-items-center rounded-full bg-[linear-gradient(150deg,var(--color-pastel-peach),var(--color-pastel-peach-2))] font-display text-lg font-extrabold ">
          {learner.name.charAt(0)}
        </Link>
      </div>
    </header>
  );
}

/** Phone and tablet nav: a floating dock pinned to the bottom (sticky, so it never covers the last card). */
export function TabBar({ current }: { current?: NavKey }) {
  const { t } = useLocale();
  return (
    <nav
      aria-label={t.nav.label}
      className="pointer-events-none sticky bottom-0 z-20 mt-auto px-3 pt-6 pb-[calc(var(--safe-bottom)+0.75rem)] lg:hidden"
    >
      <ul className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-2xl bg-dock p-2 shadow-float">
        {navItems.map((item) => {
          const on = item.key === current;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl font-display text-sm font-bold transition-colors duration-fast",
                  on ? "bg-primary-soft text-accent-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon name={item.icon} size={22} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
