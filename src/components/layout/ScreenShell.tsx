"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLocale } from "@/hooks/useLocale";
import type { Dictionary } from "@/lib/i18n";

export type ScreenKey = keyof Dictionary["screens"];

/**
 * Mobile column (max 430px) with a back link and a translated title.
 * Every screen in (screens)/ renders inside this.
 */
export function ScreenShell({ screen, children }: { screen: ScreenKey; children?: ReactNode }) {
  const { t } = useLocale();

  return (
    <main className="mx-auto flex w-full max-w-app flex-col px-4 pt-2 pb-[calc(var(--safe-bottom)+var(--space-12))]">
      <Link
        href="/"
        className="-ml-2 inline-flex min-h-tap items-center self-start rounded-full px-2 text-primary"
      >
        <span aria-hidden="true">‹&nbsp;</span>
        {t.common.back}
      </Link>
      <h1 className="mt-2 font-display text-3xl font-bold">{t.screens[screen]}</h1>
      {children ?? <p className="mt-3 text-ink-muted">{t.common.placeholder}</p>}
    </main>
  );
}
