"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Cast, type CastMood } from "@/components/buddy/Cast";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { FadedWords, type FadedWord } from "@/components/home/HomeHero";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { cx } from "@/lib/cx";
import { prices } from "@/lib/mock/data";

/*
 * The marketing site's shared parts: the landing page and the Pricing, Course, About and Help pages are built from
 * these, so they look and move the same. Copy is English-only for now.
 */

export const wrap = "mx-auto w-full max-w-page px-5 md:px-10";
export const band = "relative overflow-hidden rounded-[32px] border-2 border-line px-6 py-12 md:px-12 md:py-16";
/** A plain white card with the site's solid shadow. */
export const card = "rounded-[28px] border-2 border-line bg-surface p-7 shadow-[5px_5px_0_var(--color-line)]";
/** The heading size of a section inside a colored band. */
export const bandTitle = "text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]";

/** A page of the marketing site: the top bar, the page's sections and the footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="min-h-dvh bg-bg pb-10">
      <TopBar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/** The room around one section: 24px (32px on wide screens) above and below, so sections sit 48px (64px) apart. */
export function Block({ children }: { children: ReactNode }) {
  return <div className="py-6 lg:py-8">{children}</div>;
}

/* ---------- top bar: sticky rounded bar, current page, phone menu ---------- */
/** `id` marks a landing page section: the link is current while that section is in view. */
const navLinks: { href: string; label: string; id?: string }[] = [
  { href: "/#features", label: "Features", id: "features" },
  { href: "/spanish", label: "Course" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];
function TopBar() {
  const { t } = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(({ id }) => {
      const el = id && document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const current = (l: (typeof navLinks)[number]) => (l.id ? pathname === "/" && section === l.id : pathname === l.href);
  // a link to a landing page section is a plain link, so it also scrolls when you're already on the landing page
  const navLink = (l: (typeof navLinks)[number], className: string, onClick?: () => void) =>
    l.id ? (
      <a href={l.href} onClick={onClick} aria-current={current(l) ? "true" : undefined} className={className}>{l.label}</a>
    ) : (
      <Link href={l.href} onClick={onClick} aria-current={current(l) ? "page" : undefined} className={className}>{l.label}</Link>
    );

  return (
    <header className="sticky top-0 z-30 pt-3">
      <div className="mx-auto w-full max-w-[1440px] px-3 md:px-5">
        <div
          className={cx(
            "relative flex h-16 items-center justify-between gap-4 rounded-[100px] bg-surface pr-2.5 pl-6 transition-shadow duration-base",
            scrolled ? "shadow-[0_10px_30px_-18px_rgb(37_37_37/0.35)]" : "shadow-none",
          )}
        >
          <Link href="/" className="flex items-center rounded-full pr-2">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap">{t.app.name}</span>
          </Link>

          <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  {navLink(
                    l,
                    cx(
                      "inline-flex h-9 items-center rounded-full px-4 text-[15px] font-bold transition-colors duration-fast",
                      current(l) ? "bg-primary-soft text-primary" : "text-ink-muted hover:text-ink",
                    ),
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <span className="hidden sm:block"><Link href="/sign-in" className="inline-flex h-12 items-center rounded-[100px] bg-primary-soft px-5 text-[16px] font-bold whitespace-nowrap text-primary transition-colors duration-fast hover:bg-[var(--tint-blue)]">Log in</Link></span>
            <Link href="/onboarding" className={cx(buttonClasses("primary", "lg"), "rounded-[100px]! shadow-none! hover:bg-primary-hover hover:translate-x-0! hover:translate-y-0! active:translate-x-0! active:translate-y-0!")}>Start free</Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full bg-surface-2 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={16} />
            </button>
          </div>

          {open && (
            <nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-[calc(100%+8px)] rounded-[22px] bg-surface p-2 shadow-[0_0_0_1px_var(--color-line),0_16px_40px_-20px_rgb(37_37_37/0.4)] lg:hidden">
              <ul className="flex flex-col">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    {navLink(l, cx("flex h-12 items-center rounded-[14px] px-4 text-[15px] hover:bg-surface-2", current(l) && "font-bold text-primary"), () => setOpen(false))}
                  </li>
                ))}
                <li>
                  <Link href="/sign-in" className="flex h-12 items-center rounded-[14px] px-4 text-[15px] text-ink-muted hover:bg-surface-2">Log in</Link>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

/* ---------- page hero: the landing hero's purple panel, with one of the cast in the corner ---------- */
const PAGE_HERO_WORDS: readonly FadedWord[] = [
  { word: "Habla", lang: "es", className: "top-[8%] right-[30%] text-4xl" },
  { word: "Parle", lang: "fr", className: "top-[4%] right-[4%] text-3xl" },
  { word: "说", lang: "zh", className: "top-[34%] right-[40%] text-3xl" },
  { word: "Sprich", lang: "de", className: "bottom-[10%] right-[44%] text-2xl" },
  { word: "Fala", lang: "pt", className: "top-[30%] right-[3%] text-2xl" },
];
/**
 * The top of every page but the landing page. The title's second part (`accent`) goes on its own line in the hero's
 * light lilac. The character stands at the bottom right, cut off by the panel's bottom edge (wide screens only).
 */
export function PageHero({ title, accent, text, kind, mood, children }: {
  title: string; accent?: string; text: string; kind: BuddyKind; mood: CastMood; children?: ReactNode;
}) {
  return (
    <div className={wrap}>
      <section aria-labelledby="page-title" className="relative isolate mt-5 grid overflow-hidden rounded-3xl bg-accent-ink md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:mt-4">
        <div aria-hidden="true" className="absolute inset-0 hidden md:block"><FadedWords words={PAGE_HERO_WORDS} /></div>
        <div className="relative px-6 py-10 md:px-10 lg:py-16 lg:pl-14">
          <h1 id="page-title" className="font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance text-[#ffffff]">
            {title}
            {accent && <span className="block text-[var(--color-hero-to)]">{accent}</span>}
          </h1>
          <p className="mt-4 max-w-[34rem] text-[17px] font-medium text-pretty text-[var(--color-hero-from)] md:text-lg">{text}</p>
          {children && <div className="mt-7 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        <div className="relative hidden min-h-[300px] md:block">
          <Cast kind={kind} mood={mood} className="absolute right-[10%] -bottom-[14%] w-[80%] max-w-[330px]" />
        </div>
      </section>
    </div>
  );
}

/* ---------- section heading ---------- */
export function SectionHead({ id, title, note, center }: { id?: string; title: string; note?: string; center?: boolean }) {
  return (
    <div className={cx("max-w-[40rem]", center && "mx-auto text-center")}>
      <h2 id={id} className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] font-display font-bold tracking-[-0.01em] text-balance">{title}</h2>
      {note && <p className="mt-3 text-[17px] text-ink-muted">{note}</p>}
    </div>
  );
}

/* ---------- plans ---------- */
export function Plans() {
  const [monthly, yearly] = prices.plans;
  return (
    <section id="plans" className={cx(wrap, "scroll-mt-24")}>
      <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
        <h2 className={bandTitle}>Three plans. One is free.</h2>
        <p className="text-[16px] text-ink-muted">Prices in {prices.currency}. Cancel anytime.</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Plan name="Free" price="$0" per="forever" cta="Start free" variant="secondary"
          items={["Try 2 lessons, no account needed", "The whole course with a free account", "What we heard + a better way"]} />
        <Plan name="Yearly" price={`$${yearly.pricePerMonth?.toFixed(2)}`} per="a month" note={yearly.billedAs} badge={`Save ${yearly.savingsPercent}%`} cta="Choose yearly" featured
          items={["Free talk with Lucía", "Much more AI practice each day", "6 role-plays with goals to reach", "A recap after every free talk", "Full history and progress", yearly.cancelNote]} />
        <Plan name="Monthly" price={`$${monthly.price}`} per="a month" note={monthly.billedAs} cta="Choose monthly" variant="secondary"
          items={["Free talk with Lucía", "Much more AI practice each day", "6 role-plays with goals to reach", "A recap after every free talk", "Full history and progress", monthly.cancelNote]} />
      </div>
    </section>
  );
}

function Plan({ name, price, per, note, badge, items, cta, featured, variant = "primary" }: {
  name: string; price: string; per: string; note?: string; badge?: string; items: string[]; cta: string; featured?: boolean; variant?: "primary" | "secondary";
}) {
  return (
    <div className={cx("flex flex-col rounded-[28px] p-7", featured ? "relative overflow-hidden border-2 border-primary bg-primary-soft shadow-[5px_5px_0_var(--color-primary)]" : "border-2 border-line bg-surface shadow-[5px_5px_0_var(--color-line)]")}>
      <ClayIcon name={name === "Free" ? "mic" : name === "Yearly" ? "target" : "chart"} size={52} className="relative -ml-1 mb-5" />
      {featured && <span aria-hidden="true" className="halftone-corner" />}
      <div className="relative flex items-center justify-between">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{name}</h3>
        {badge && <span className="inline-flex h-6 items-center rounded-full bg-[var(--color-success-soft)] px-2.5 text-[14px] font-medium text-[var(--color-success)]">{badge}</span>}
      </div>
      <p className="relative mt-4"><span className="text-[40px] leading-none font-display font-bold tracking-[-0.01em] tabular-nums">{price}</span> <span className="text-[16px] text-ink-muted">{per}</span></p>
      {note && <p className="relative mt-1 text-[15px] text-faint">{note}</p>}
      <ul className="relative mt-5 flex flex-col gap-2.5 text-[16px]">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2.5"><Icon name="check" size={14} className="mt-1 shrink-0 text-[var(--color-success)]" />{i}</li>
        ))}
      </ul>
      <Link href={name === "Free" ? "/onboarding" : "/paywall"} className={cx(buttonClasses(featured ? "primary" : variant, "lg", true), "relative mt-6")}>{cta}</Link>
    </div>
  );
}

/* ---------- FAQ: a white panel, the title on the left and the questions on the right ---------- */
export type QA = [question: string, answer: ReactNode];
export function Faq({ id, title = "Frequently asked questions", items }: { id?: string; title?: string; items: QA[] }) {
  return (
    <section id={id} aria-label={title} className={cx(wrap, "scroll-mt-24")}>
      <div className="grid gap-8 rounded-[32px] border-2 border-line bg-surface p-6 shadow-[5px_5px_0_var(--color-line)] md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:p-12">
        <h2 className={bandTitle}>{title}</h2>
        <div className="flex flex-col gap-2">
          {items.map(([q, a]) => (
            <details key={q} className="group rounded-[18px] border-2 border-line bg-surface px-5 open:bg-surface-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold">
                {q}
                <Icon name="plus" size={14} className="shrink-0 text-faint transition-transform duration-fast group-open:rotate-45" />
              </summary>
              <div className="pb-5 text-[16px] text-ink-muted [&_a]:font-bold [&_a]:text-primary [&_a]:underline">{a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- call to action (pink band) ---------- */
export function Cta({ title = "Start speaking today", text = "Try 2 lessons free, no account needed. It takes two minutes to set up." }: { title?: string; text?: string }) {
  return (
    <section className={wrap}>
      <div className={cx(band, "bg-[var(--tint-pink)] text-center")}>
        <span aria-hidden="true" className="halftone-corner" />
        <Cast kind="maya" mood="talk" className="relative mx-auto w-32" />
        <h2 className="relative mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">{title}</h2>
        <p className="relative mt-2 text-[18px] text-ink-muted">{text}</p>
        <Link href="/onboarding" className={cx(buttonClasses("primary", "xl"), "relative mt-7")}>
          <Icon name="mic" size={16} />
          Start speaking free
        </Link>
      </div>
    </section>
  );
}

/* ---------- footer: one panel ---------- */
const footerCols: [string, [string, string][]][] = [
  ["Product", [["/#features", "Features"], ["/#practise", "Scenarios"], ["/spanish", "Course"], ["/pricing", "Pricing"]]],
  ["Practice", [["/onboarding", "Get started"], ["/report", "Sample report"], ["/translate", "Translator"], ["/install", "Install the app"]]],
  ["Company", [["/about", "About"], ["/help", "Help"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
];
function Footer() {
  const { t } = useLocale();
  return (
    <footer className={cx(wrap, "mt-10")}>
      {/* the whole footer on the hero's purple */}
      <div className="relative overflow-hidden rounded-3xl bg-accent-ink text-[#ffffff]">
        <div className="relative grid gap-4 px-3 py-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-stretch md:px-5 md:py-5">
          {/* the brand on the side */}
          <div className="flex flex-col justify-between gap-10 px-4 pt-6 md:px-6 md:py-8">
            <div className="flex items-center gap-3 md:gap-4">
              <Cast kind="maya" mood="talk" className="w-14 shrink-0 md:w-20" />
              <p className="text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-medium tracking-[-0.04em]">{t.app.name}</p>
            </div>
            <p className="text-[15px] text-[rgb(255_255_255/0.75)]">© 2026 {t.app.name}</p>
          </div>

          <div className="grid grid-cols-3 gap-6 self-center px-3 py-6 text-left md:px-6">
            {footerCols.map(([h, links]) => (
              <div key={h}>
                <h3 className="text-[15px] font-medium text-[rgb(255_255_255/0.6)]">{h}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-[16px]">
                  {links.map(([href, l]) => (
                    <li key={l}><Link href={href} className="rounded-[6px] text-[rgb(255_255_255/0.9)] hover:text-[#ffffff] hover:underline">{l}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
