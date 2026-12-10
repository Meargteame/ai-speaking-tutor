"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { pageClass } from "./AppNav";

/** Header for one-off and onboarding screens: back, the wordmark, and the step. */
export function FlowHeader({ back, step, total }: { back?: string; step?: number; total?: number }) {
  const { t } = useLocale();
  return (
    <header className={cx(pageClass, "flex items-center gap-3 pt-[calc(var(--safe-top)+1rem)] lg:pt-7")}>
      {back && (
        <Link
          href={back}
          aria-label={t.common.back}
          className="grid size-tap shrink-0 place-items-center rounded-full bg-surface text-accent-ink shadow-sm transition-colors duration-fast hover:bg-primary-soft"
        >
          <Icon name="back" size={22} />
        </Link>
      )}
      <span className="flex min-w-0 flex-1 items-center gap-1.5">
        <Buddy kind="maya" blink={false} className="w-10 shrink-0" />
        <span className={cx("truncate font-display text-xl font-extrabold tracking-tight text-accent-ink sm:text-2xl", !!back && !!step && "max-sm:sr-only")}>
          {t.app.name}
        </span>
      </span>
      {step && total && (
        <p className="flex shrink-0 items-center gap-2 rounded-full bg-surface py-2 pr-4 pl-3 text-sm font-bold shadow-sm">
          <span aria-hidden="true" className="flex gap-1">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={cx("h-2 rounded-full", i < step ? "w-5 bg-primary" : "w-2 bg-surface-2")} />
            ))}
          </span>
          {format(t.levelTest.step, { n: step, total })}
        </p>
      )}
    </header>
  );
}
