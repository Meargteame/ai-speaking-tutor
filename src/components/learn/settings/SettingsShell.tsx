"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useAccount } from "@/lib/account";
import { cx } from "@/lib/cx";
import { SETTINGS_SECTIONS, sectionOfPath, settingsHref } from "@/lib/settingsRoutes";
import { AppPage, Banner } from "../ui";

/**
 * The frame every Settings page shares: the Maya banner, the section list on
 * the left (desktop) and the privacy links. On a phone the section list is the
 * /settings page itself, and each section page gets a back arrow to it.
 */
export function SettingsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const active = sectionOfPath(pathname);
  const { signedIn } = useAccount();
  const current = SETTINGS_SECTIONS.find((s) => s.id === active);

  return (
    <AppPage current="settings" wide>
      <div className={cx(active && "max-lg:hidden")}>
        <Banner title="Make it yours" kind="maya" note={signedIn ? "Changes save as you make them, to your account." : "Changes save as you make them, on this device."} />
      </div>
      {current && (
        <Link href="/settings" className="-ml-2 inline-flex h-12 items-center gap-2 rounded-xl px-2 font-bold text-ink-muted hover:text-ink lg:hidden">
          <Icon name="back" size={22} /> Settings
        </Link>
      )}
      <div className="grid gap-6 lg:mt-8 lg:grid-cols-[180px_1fr]">
        <nav aria-label="Settings sections" className="hidden lg:block">
          <ul className="sticky top-8 grid gap-1">
            {SETTINGS_SECTIONS.map((s) => {
              const on = s.id === active;
              return (
                <li key={s.id}>
                  <Link href={settingsHref(s.id)} aria-current={on ? "page" : undefined} className={cx("block rounded-xl px-4 py-2.5 text-[14px] uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-primary", on ? "bg-nav-on font-bold text-on-nav-on" : "text-ink-muted hover:bg-surface-2 hover:text-ink")}>{s.label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="grid min-w-0 gap-4 max-lg:mt-4">
          {children}
          <p className="px-2 text-ink-muted">
            <Link href="/privacy" className="underline hover:text-ink">Privacy policy</Link>
            {" · "}
            <Link href="/terms" className="underline hover:text-ink">Terms of use</Link>
          </p>
        </div>
      </div>
    </AppPage>
  );
}
