"use client";

import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { SceneDecor, sceneGround } from "@/components/buddy/SceneDecor";
import { FlowHeader } from "@/components/layout/FlowHeader";
import { pageClass } from "@/components/layout/AppNav";
import { buttonClasses } from "@/components/ui/Button";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { prices } from "@/lib/mock/data";

type PlanId = "monthly" | "yearly";
const PREMIUM_MINUTES = 60;

/**
 * An honest paywall: the free minutes stay free and are said first, both
 * prices show the full amount billed, nothing is preselected towards the
 * bigger charge, and the cancel terms sit under the button at body size.
 */
export function PaywallScreen() {
  const { locale, t } = useLocale();
  const p = t.paywall;
  const [plan, setPlan] = useState<PlanId>("monthly");
  const [tried, setTried] = useState(false);
  const money = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency: prices.currency }).format(n);
  const monthly = prices.plans.find((x) => x.id === "monthly")!;
  const yearly = prices.plans.find((x) => x.id === "yearly")!;
  const plans = [
    { id: "monthly" as const, name: p.monthly, big: format(p.perMonth, { price: money(monthly.price) }), billed: format(p.billedMonthly, { price: money(monthly.price) }), cancel: p.cancelMonthly },
    {
      id: "yearly" as const,
      name: p.yearly,
      big: format(p.perMonth, { price: money(yearly.pricePerMonth ?? yearly.price / 12) }),
      billed: format(p.billedYearly, { price: money(yearly.price) }),
      cancel: p.cancelYearly,
      badge: format(p.save, { n: yearly.savingsPercent ?? 0 }),
    },
  ];
  const chosen = plans.find((x) => x.id === plan)!;
  const rows = [
    { label: p.rowMinutes, free: String(prices.freeMinutesPerDay), premium: String(PREMIUM_MINUTES) },
    { label: p.rowScenarios, free: p.scenariosFree, premium: p.scenariosAll },
    { label: p.rowReports, free: p.reportsFree, premium: p.reportsFull },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <FlowHeader back="/home" />
      <main className={cx(pageClass, "grid gap-6 pt-5 pb-10 lg:grid-cols-12 lg:gap-8 lg:pt-8 lg:pb-20")}>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <section aria-labelledby="paywall-title" className={cx(sceneGround, "min-h-[360px]")}>
            <SceneDecor glowAt="80% 64%" />
            <div className="relative px-6 pt-8 pb-[220px] sm:max-w-[64%] sm:pb-10 md:px-10 lg:py-12">
              <h1 id="paywall-title" className="font-display text-[clamp(2.25rem,10.5vw,2.75rem)] font-extrabold leading-[1] tracking-[-0.02em] text-balance sm:text-6xl">
                {p.title}
              </h1>
              <p className="mt-4 max-w-[30rem] text-lg text-ink-muted md:text-xl">{p.intro}</p>
            </div>
            <Buddy kind="sunny" mood="grin" pose="cheer" prop="crown" fx="sparkle" className="absolute right-[8%] bottom-[7%] w-[42%] max-w-[200px] animate-float sm:w-[30%]" />
            <Buddy kind="maya" mood="smile" className="absolute right-[48%] bottom-[5%] w-[20%] max-w-[96px] sm:right-[37%] sm:w-[14%]" />
          </section>

          <section aria-labelledby="compare-title" className={cardClasses()}>
            <h2 id="compare-title" className="font-display text-3xl font-extrabold">
              {p.compareTitle}
            </h2>
            <table className="mt-4 w-full border-separate border-spacing-y-2 text-left">
              <thead>
                <tr className="text-sm text-ink-muted">
                  <th scope="col" className="font-bold">
                    <span className="sr-only">{p.compareTitle}</span>
                  </th>
                  <th scope="col" className="w-[26%] px-3 font-bold">{p.free}</th>
                  <th scope="col" className="w-[30%] rounded-t-2xl px-3 font-bold text-accent-ink">{p.premium}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="rounded-l-2xl bg-surface-2 py-3 pl-4 font-bold">{row.label}</th>
                    <td className="bg-surface-2 px-3 py-3">{row.free}</td>
                    <td className="rounded-r-2xl bg-primary-soft px-3 py-3 font-extrabold text-accent-ink">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="check" size={18} strokeWidth={2.5} />
                        {row.premium}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>

        <section aria-labelledby="plans-title" className={cx(cardClasses(), "self-start lg:sticky lg:top-8 lg:col-span-5")}>
          <h2 id="plans-title" className="font-display text-3xl font-extrabold">
            {p.plansLabel}
          </h2>
          <fieldset className="mt-5">
            <legend className="sr-only">{p.plansLabel}</legend>
            <div className="flex flex-col gap-3">
              {plans.map((x) => {
                const on = x.id === plan;
                return (
                  <label
                    key={x.id}
                    className={cx(
                      "relative flex cursor-pointer items-center gap-4 rounded-3xl border-2 p-5 transition-colors duration-fast has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus",
                      on ? "border-primary bg-primary-soft" : "border-line hover:border-glow",
                    )}
                  >
                    <input type="radio" name="plan" value={x.id} checked={on} onChange={() => setPlan(x.id)} className="sr-only" />
                    <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-full border-2", on ? "border-primary bg-primary text-on-primary" : "border-line bg-surface")}>
                      {on && <Icon name="check" size={16} strokeWidth={3} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-xl font-extrabold">{x.name}</span>
                        {x.badge && <span className="rounded-full bg-pastel-butter px-2.5 py-0.5 text-sm font-extrabold text-ink">{x.badge}</span>}
                      </span>
                      <span className="block font-display text-2xl font-extrabold text-accent-ink">{x.big}</span>
                      <span className="block text-md text-ink-muted">{x.billed}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <button type="button" onClick={() => setTried(true)} className={cx(buttonClasses("primary", "xl", true), "mt-6")}>
            {format(p.cta, { plan: chosen.name })}
          </button>
          <p className="mt-3 text-md text-ink">
            {chosen.billed}. {chosen.cancel}
          </p>
          <p aria-live="polite" className={cx("text-md font-bold text-warning", tried && "mt-3 rounded-2xl bg-warning-soft px-4 py-3")}>
            {tried ? p.mockNote : ""}
          </p>
          <Link href="/home" className={cx(buttonClasses("ghost", "lg", true), "mt-2")}>
            {p.notNow}
          </Link>
        </section>
      </main>
    </div>
  );
}
