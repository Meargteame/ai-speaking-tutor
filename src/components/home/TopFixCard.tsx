"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { diffWords, type DiffPart } from "@/lib/diff";
import { report } from "@/lib/mock/data";

/** Words joined with spaces; dropped words struck through, new words marked. */
export function DiffText({ parts }: { parts: DiffPart[] }) {
  return parts.map((p, i) => (
    <span key={i}>
      {i > 0 && " "}
      {p.kind === "del" ? (
        <del className="text-ink-muted decoration-2">{p.text}</del>
      ) : p.kind === "ins" ? (
        <ins className="rounded-md bg-surface/80 px-1 font-extrabold text-correction no-underline">{p.text}</ins>
      ) : (
        p.text
      )}
    </span>
  ));
}

/**
 * The last session's top fix, in the app's order: first what we heard (so
 * the learner can check it), then the better way, then why.
 */
export function TopFixCard({ className }: { className?: string }) {
  const { t } = useLocale();
  const fix = report.topFixes[0];
  const { heard, better } = diffWords(fix.youSaid, fix.tryInstead);

  return (
    <section aria-labelledby="fix-title" className={cx(cardClasses(), "relative", className)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="fix-title" className="font-display text-3xl font-extrabold leading-tight">
            {t.home.topFixTitle}
          </h2>
          <p className="mt-1 text-ink-muted">{t.home.topFixNote}</p>
        </div>
        <Buddy kind="pip" mood="grin" fx="sparkle" blink={false} className="-mt-3 w-20 shrink-0 md:w-24" />
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
        <div>
          <p className="font-display text-md font-bold text-ink-muted">{t.home.weHeard}</p>
          <p className="mt-1.5 rounded-bubble rounded-bl-md bg-bubble-learner px-4 py-3 text-lg">
            <DiffText parts={heard} />
          </p>
        </div>
        <span className="grid size-10 place-items-center self-center justify-self-center rounded-full bg-primary-soft text-accent-ink md:mt-7">
          <Icon name="arrowRight" size={22} className="rotate-90 md:rotate-0" />
        </span>
        <div>
          <p className="font-display text-md font-bold text-correction">{t.home.betterWay}</p>
          <p className="mt-1.5 rounded-bubble rounded-bl-md bg-correction-soft px-4 py-3 text-lg">
            <DiffText parts={better} />
          </p>
        </div>
      </div>

      <p className="mt-4 text-ink">{fix.why}</p>
      <Link href="/conversation" className={cx(buttonClasses("soft", "lg"), "mt-6")}>
        <Icon name="mic" size={22} />
        {t.home.practiseIt}
      </Link>
    </section>
  );
}
