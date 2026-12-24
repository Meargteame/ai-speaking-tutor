"use client";

import Link from "next/link";
import { Cast } from "@/components/buddy/Cast";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { format } from "@/lib/i18n/format";
import { learner, minutesToday } from "@/lib/mock/data";

export type NavKey = "learn" | "stories" | "review" | "talk" | "translate" | "progress" | "profile" | "settings";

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
        <Cast kind="maya" mood="talk" className="w-10 sm:w-11" />
        <span className="font-display text-xl font-extrabold tracking-tight text-accent-ink sm:text-2xl">
          {t.app.name}
        </span>
      </Link>

      <nav aria-label={t.nav.label} className="hidden lg:block">
        <ul className="flex items-center gap-1 rounded-full bg-surface p-1.5">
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
        <p className="inline-flex min-h-tap items-center gap-2 rounded-full bg-surface pr-4 pl-2.5 text-sm font-bold">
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

/** Phone and tablet nav: a full-width bar with clay icons. The current place sits in a solid tile; the rest are quiet. */
const tabIcons: Partial<Record<NavKey, ClayIconName>> = { learn: "target", review: "book", talk: "chat", translate: "chat", progress: "chart" };
export function TabBar({ current }: { current?: NavKey }) {
  const { t } = useLocale();
  return (
    <nav
      aria-label={t.nav.label}
      className="sticky bottom-0 z-20 mt-auto border-t-2 border-line bg-surface pb-[var(--safe-bottom)] lg:hidden [view-transition-name:tab-bar]"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2 py-1.5">
        {navItems.map((item) => {
          const on = item.key === current;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className="group flex flex-col items-center gap-0.5 py-1 font-display text-[12px] font-bold tracking-[0.06em] uppercase"
              >
                <span className={cx("grid size-12 place-items-center rounded-2xl border-2 transition-[background-color,border-color,transform] duration-fast group-active:scale-95", on ? "border-primary bg-primary-soft" : "border-transparent group-hover:bg-surface-2")}>
                  <ClayIcon name={tabIcons[item.key] ?? "target"} size={34} className={on ? undefined : "opacity-55 grayscale"} />
                </span>
                <span className={on ? "text-accent-ink" : "text-ink-muted"}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
