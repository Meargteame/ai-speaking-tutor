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
import { useCourse } from "@/lib/progressStore";

export type NavKey = "learn" | "stories" | "review" | "talk" | "translate" | "progress" | "profile" | "settings";

const navItems: { key: NavKey; href: string; icon: IconName; label: string }[] = [
  { key: "learn", href: "/course", icon: "home", label: "Learn" },
  { key: "talk", href: "/free-talk", icon: "mic", label: "Free talk" },
  { key: "review", href: "/review", icon: "replay", label: "Review" },
  { key: "translate", href: "/translate", icon: "chat", label: "Translate" },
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

/** Phone and tablet nav (Progress is reached from Profile): the sidebar's purple panel as a bottom bar. Icons sit on white discs, the current place on a white tile. */
const tabIcons: Partial<Record<NavKey, { name: ClayIconName; tone: "green" | "purple" | "orange" | "yellow" }>> = {
  learn: { name: "target", tone: "green" }, talk: { name: "mic", tone: "purple" }, review: { name: "book", tone: "orange" }, translate: { name: "chat", tone: "yellow" },
};
export function TabBar({ current }: { current?: NavKey }) {
  const { t } = useLocale();
  const { today } = useCourse();
  const due = today.reviewed ? 0 : today.dueReview;
  return (
    <nav
      aria-label={t.nav.label}
      className="sticky bottom-0 z-20 mt-auto rounded-t-[24px] bg-side pb-[var(--safe-bottom)] lg:hidden [view-transition-name:tab-bar]"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1 px-2 py-2">
        {navItems.map((item) => {
          const on = item.key === current;
          const icon = tabIcons[item.key]!;
          return (
            <li key={item.key}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className={cx(
                  "flex flex-col items-center gap-0.5 rounded-[16px] pt-1 pb-1.5 text-[14px] leading-tight font-bold transition-[background-color,scale] duration-fast focus-visible:outline-[#ffffff] active:scale-95",
                  on ? "bg-[#ffffff] text-[#4a24a6] shadow-[3px_3px_0_var(--color-side-deep)]" : "text-[#ffffff] hover:bg-side-deep",
                )}
              >
                <span className="relative grid size-[38px] place-items-center rounded-full bg-[#ffffff]">
                  <ClayIcon name={icon.name} tone={icon.tone} size={27} />
                  {item.key === "review" && due > 0 && <span className="absolute -top-0.5 left-7 grid h-[22px] min-w-[22px] place-items-center rounded-full bg-[#ffc914] px-1 text-[13px] leading-none text-[#23193f]">{due}<span className="sr-only"> due</span></span>}
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
