"use client";

import Link from "next/link";
import type { ScreenKey } from "@/components/layout/ScreenShell";
import { useLocale } from "@/hooks/useLocale";

const screenRoutes: { key: ScreenKey; href: string }[] = [
  { key: "welcome", href: "/welcome" },
  { key: "levelTest", href: "/level-test" },
  { key: "conversation", href: "/conversation" },
  { key: "report", href: "/report" },
  { key: "install", href: "/install" },
  { key: "openInBrowser", href: "/open-in-browser" },
  { key: "home", href: "/home" },
  { key: "paywall", href: "/paywall" },
];

const linkRow =
  "flex min-h-tap items-center justify-between gap-3 px-4 py-3 " +
  "transition-colors duration-fast hover:bg-surface-2";

export function PlaygroundIndex() {
  const { t } = useLocale();

  return (
    <main className="mx-auto w-full max-w-app px-4 pt-8 pb-[calc(var(--safe-bottom)+var(--space-12))]">
      <p className="text-sm font-semibold text-primary">{t.app.name}</p>
      <h1 className="font-display text-3xl font-bold">{t.index.title}</h1>
      <p className="mt-2 text-ink-muted">{t.index.intro}</p>

      <h2 className="mt-8 mb-2 text-sm font-semibold uppercase text-ink-muted">
        {t.index.systemHeading}
      </h2>
      <nav className="overflow-hidden rounded-lg border border-line bg-surface">
        <Link href="/gallery" className={linkRow}>
          <span className="font-medium">{t.gallery.title}</span>
          <span aria-hidden="true" className="text-ink-muted">›</span>
        </Link>
      </nav>

      <h2 className="mt-8 mb-2 text-sm font-semibold uppercase text-ink-muted">
        {t.index.screensHeading}
      </h2>
      <nav>
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {screenRoutes.map(({ key, href }) => (
            <li key={key}>
              <Link href={href} className={linkRow}>
                <span className="font-medium">{t.screens[key]}</span>
                <span className="font-mono text-xs text-ink-muted">{href}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
