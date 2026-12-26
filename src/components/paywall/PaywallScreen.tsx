"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { buttonClasses, ledge } from "@/components/ui/Button";
import { AppPage } from "@/components/learn/ui";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { prices } from "@/lib/mock/data";

type PlanId = "monthly" | "yearly";

/**
 * An honest paywall: Free and Premium side by side. What stays free is said first, both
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
  return (
    <AppPage current="talk" wide>
      <h1 className="font-display text-4xl leading-[1.08] text-balance lg:text-5xl">{p.title}</h1>
      <p className="mt-2 text-pretty lg:text-xl">{p.intro}</p>

      {/* Premium comes first on a phone, and sits to the right of Free on a computer. */}
      <div className="mt-7 grid gap-5 lg:grid-cols-5 short:lg:mt-5">
        <section aria-labelledby="premium-title" className="relative flex flex-col gap-5 overflow-hidden rounded-[24px] bg-[#6a3fd8] p-5 text-[#ffffff] shadow-[4px_4px_0_#4a24a6] sm:p-7 lg:col-span-3 short:lg:gap-4 short:lg:p-6" style={{ backgroundImage: "radial-gradient(circle at 92% 62%, #9a7bf0 0%, transparent 52%)" }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="premium-title" className="font-display text-2xl">{p.premium}</h2>
            <fieldset className="min-w-0 max-sm:w-full">
              <legend className="sr-only">{p.plansLabel}</legend>
              <div className="flex rounded-[16px] bg-[#4a24a6] p-1">
                {plans.map((x) => (
                  <label key={x.id} className={cx("relative flex min-h-11 flex-1 cursor-pointer flex-wrap items-center justify-center gap-x-1.5 rounded-[12px] px-3.5 py-1 text-center leading-tight font-bold transition-colors duration-fast has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#ffffff]", x.id === plan && "bg-[#ffffff] text-[#4a24a6]")}>
                    <input type="radio" name="plan" value={x.id} checked={x.id === plan} onChange={() => setPlan(x.id)} className="sr-only" />
                    <span>{x.name}</span>
                    {x.badge && <span className="text-[15px]">{x.badge}</span>}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <div aria-live="polite">
            <p className="font-display text-4xl leading-none">{chosen.big}</p>
            <p className="mt-1.5">{chosen.billed}</p>
          </div>
          <div className="flex items-end justify-between gap-3">
            <Perks items={[p.premiumFree, p.premiumPractice, p.premiumScenarios, p.premiumReports]} />
            <Image src="/cast/momo-trophy.webp" alt="" width={512} height={512} unoptimized loading="eager" draggable={false} className="-mt-10 -mr-2 h-auto w-24 shrink-0 select-none sm:w-36" />
          </div>
          <button type="button" onClick={() => setTried(true)} className={cx("min-h-14 w-full rounded-[16px] bg-[#ffffff] px-5 py-2 text-[17px] font-bold text-[#4a24a6] [--ledge:#4a24a6] transition-[translate,box-shadow] duration-fast focus-visible:outline-[#ffffff] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none", ledge)}>{format(p.cta, { plan: chosen.name })}</button>
          <p>{chosen.billed}. {chosen.cancel}</p>
          <p aria-live="polite" className={cx("font-bold", tried ? "rounded-2xl bg-[#4a24a6] px-4 py-3" : "sr-only")}>{tried ? p.mockNote : ""}</p>
        </section>

        <section aria-labelledby="free-title" className="flex flex-col gap-5 rounded-[24px] border-2 border-line bg-surface p-5 shadow-[4px_4px_0_var(--color-line)] sm:p-7 lg:order-first lg:col-span-2 short:lg:p-6">
          <h2 id="free-title" className="font-display text-2xl">{p.free}</h2>
          <Perks items={[p.freeCourse, p.freePractice]} className="text-accent-ink" />
          <Link href="/course" className={cx(buttonClasses("secondary", "xl", true), "mt-auto")}>{p.notNow}</Link>
        </section>
      </div>
    </AppPage>
  );
}

/** What a plan includes. `className` colors the checks. */
function Perks({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className="grid min-w-0 gap-2.5 text-lg leading-snug font-bold">
      {items.map((x) => (
        <li key={x} className="flex items-start gap-2.5"><Icon name="check" size={20} strokeWidth={3} className={cx("mt-0.5 shrink-0", className)} />{x}</li>
      ))}
    </ul>
  );
}
