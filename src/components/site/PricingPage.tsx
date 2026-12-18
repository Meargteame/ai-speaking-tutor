"use client";

import Link from "next/link";
import { HERO_BUTTON } from "@/components/home/HomeHero";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { prices } from "@/lib/mock/data";
import { Block, Cta, Faq, PageHero, Plans, SectionHead, SiteShell, wrap, type QA } from "./Site";

/*
 * Pricing: the plans, Free and Premium side by side, and questions about paying. Every claim matches the landing page,
 * prices.json and the terms; there's no refund policy yet (the terms say billing terms come when payments launch).
 */
const [monthly, yearly] = prices.plans;

/** true: included, false: not included, text: how much. */
const compare: [string, string | boolean, string | boolean][] = [
  ["AI practice each day", "Standard", "Much more"],
  ["The whole course and its checkpoints", true, true],
  ["What we heard + a better way", true, true],
  ["Free talk with Lucía", false, true],
  ["6 role-plays with goals to reach", false, true],
  ["A recap after every free talk", false, true],
  ["Full history and progress", false, true],
];

const pricingFaqs: QA[] = [
  ["Do I need a card to start?", "No. Try 2 lessons without an account, then create a free account for the whole course. No card needed."],
  ["Is there a daily limit?", "Yes, on the AI parts, like Lucía’s replies and speaking checks. It resets each day, and Premium’s limit is much higher."],
  ["What’s the difference between monthly and yearly?", `The same Premium. Monthly is ${monthly.billedAs}. Yearly is ${yearly.billedAs}, which works out at $${yearly.pricePerMonth?.toFixed(2)} a month, ${yearly.savingsPercent}% less.`],
  ["How do I cancel?", <>Anytime in Settings. On the monthly plan you keep access until the end of the month. On the yearly plan we remind you 7 days before it renews. The <Link href="/terms">terms</Link> have the details.</>],
  ["What currency are the prices in?", `${prices.currency}.`],
];

function Mark({ v }: { v: string | boolean }) {
  if (typeof v === "string") return <span className="font-display text-[20px] font-bold tabular-nums">{v}</span>;
  return v
    ? <Icon name="check" size={16} label="Included" className="text-[var(--color-success)]" />
    : <span className="text-faint" aria-label="Not included">—</span>;
}

export function PricingPage() {
  return (
    <SiteShell>
      <PageHero title="Start free." accent="Upgrade when you want more." kind="sunny" mood="cheer"
        text="Try 2 lessons without an account, then the whole course is free with one. Premium adds free talk with Lucía and much more AI practice each day.">
        <Link href="/onboarding" className={cx(HERO_BUTTON, "bg-[#ffffff] text-accent-ink")}>Start free</Link>
        <a href="#compare" className={cx(HERO_BUTTON, "bg-[rgb(255_255_255/0.14)] text-[#ffffff]")}>Compare plans</a>
      </PageHero>

      <Block><Plans /></Block>

      <Block>
        <section id="compare" aria-labelledby="compare-title" className={cx(wrap, "scroll-mt-24")}>
          <div className="rounded-[32px] bg-surface-2 px-6 py-12 md:px-12 md:py-16">
            <SectionHead id="compare-title" center title="Free and Premium, side by side" />
            <div className="mx-auto mt-10 max-w-[760px] overflow-hidden rounded-[28px] border-2 border-line bg-surface shadow-[5px_5px_0_var(--color-line)]">
              <table className="w-full text-left text-[16px]">
                <thead>
                  <tr className="border-b-2 border-line">
                    <th scope="col" className="px-5 py-4 font-medium text-ink-muted md:px-7"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="w-[22%] px-3 py-4 text-center font-display text-[20px] font-bold">Free</th>
                    <th scope="col" className="w-[22%] bg-primary-soft px-3 py-4 text-center font-display text-[20px] font-bold text-primary">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([label, free, premium]) => (
                    <tr key={label} className="border-b border-line last:border-b-0">
                      <th scope="row" className="px-5 py-4 font-bold md:px-7">{label}</th>
                      <td className="px-3 py-4 text-center"><span className="inline-flex justify-center"><Mark v={free} /></span></td>
                      <td className="bg-primary-soft px-3 py-4 text-center"><span className="inline-flex justify-center"><Mark v={premium} /></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-center text-[16px] text-ink-muted">Premium is {monthly.billedAs}, or {yearly.billedAs}.</p>
          </div>
        </section>
      </Block>

      <Block><Faq title="Questions about paying" items={pricingFaqs} /></Block>
      <Block><Cta /></Block>
    </SiteShell>
  );
}
