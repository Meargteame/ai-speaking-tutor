"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";

/** An honest premium teaser: what you get, and that the free minutes stay free. */
export function PremiumCard({ className }: { className?: string }) {
  const { t } = useLocale();
  return (
    <section
      aria-labelledby="premium-title"
      className={cx(
        "relative isolate flex min-h-[300px] flex-col overflow-clip rounded-card bg-[linear-gradient(150deg,var(--color-primary),var(--color-accent-ink))] p-6 text-on-primary shadow-glow md:p-8",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute -right-[18%] -bottom-[30%] -z-10 aspect-square w-[78%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.32),transparent)]"
      />
      <h2 id="premium-title" className="max-w-[17rem] font-display text-3xl font-extrabold leading-tight">
        {t.home.premiumTitle}
      </h2>
      <p className="mt-2 mb-6 max-w-[62%] text-md">{t.home.premiumBody}</p>
      <Link href="/paywall" className={cx(buttonClasses("secondary", "lg"), "mt-auto w-fit")}>
        {t.home.premiumCta}
        <Icon name="arrowRight" size={20} />
      </Link>
      <Buddy
        kind="sunny"
        prop="crown"
        pose="cheer"
        mood="grin"
        fx="sparkle"
        className="absolute right-[2%] bottom-[-4%] -z-10 w-[36%] max-w-[180px]"
      />
    </section>
  );
}
