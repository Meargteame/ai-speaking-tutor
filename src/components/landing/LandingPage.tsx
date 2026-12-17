"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { CheckIn } from "@/components/home/CheckIn";
import type { Mood } from "@/components/home/moods";
import { HomeHero } from "@/components/home/HomeHero";
import { useLocale } from "@/hooks/useLocale";
import { useAccount } from "@/lib/account";
import { cx } from "@/lib/cx";
import { prices, report, scenarios } from "@/lib/mock/data";

/*
 * Marketing landing page. Section order (hero band → feature bento → feedback
 * split → facts row → ways-to-practise band → phrases band → plans → product
 * band → tips → CTA band → FAQ → footer) follows the reference's placement;
 * every word, colour, drawing and number is our own. Numbers are product facts
 * from the mock data, never invented stats. Copy is English-only for now.
 */

const wrap = "mx-auto w-full max-w-page px-5 md:px-10";
const band = "relative overflow-hidden rounded-[32px] border-2 border-line px-6 py-12 md:px-12 md:py-16";

export function LandingPage() {
  const [mood, setMood] = useState<Mood>("okay");
  // Already signed in: skip the marketing page and open the course.
  const { signedIn } = useAccount();
  const router = useRouter();
  useEffect(() => { if (signedIn) router.replace("/course"); }, [signedIn, router]);
  return (
    <div id="top" className="min-h-dvh bg-bg pb-10">
      <TopBar />
      <main>
        <div className={wrap}><HomeHero mood={mood} /></div>
        <Screen><Today mood={mood} onMood={setMood} /></Screen>
        <Screen><Bento /></Screen>
        <Screen><FeedbackSplit /></Screen>
        <Screen><Ways /></Screen>
        <Screen><Plans /></Screen>
        <Screen><ProductBand /></Screen>
        <Screen><Cta /></Screen>
        <Screen><Faq /></Screen>
      </main>
      <Footer />
    </div>
  );
}

/** One section per block; the hero fills the first screen. */
function Screen({ first, children }: { first?: boolean; children: ReactNode }) {
  return (
    <div
      className={cx(
        "flex flex-col justify-center py-10 lg:py-14",
        first && "pt-4 lg:pt-5 lg:pb-14",
      )}
    >
      {children}
    </div>
  );
}

/* ---------- top bar: sticky rounded bar, active section, phone menu ---------- */
const navLinks: [string, string][] = [
  ["features", "Features"],
  ["practise", "Scenarios"],
  ["plans", "Pricing"],
  ["faq", "FAQ"],
];
function TopBar() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navLinks.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 pt-3">
      <div className="w-full px-3 md:px-5">
        <div
          className={cx(
            "relative flex h-16 items-center justify-between gap-4 rounded-[22px] bg-surface pr-2.5 pl-4 transition-shadow duration-base",
            scrolled
              ? "shadow-[0_0_0_1px_var(--color-line),0_10px_30px_-18px_rgb(37_37_37/0.35)]"
              : "shadow-[0_0_0_1px_var(--color-line)]",
          )}
        >
          <Link href="/" className="flex items-center gap-2 rounded-full pr-2">
            <Buddy kind="maya" blink={false} className="w-9" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap">{t.app.name}</span>
          </Link>

          <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
            <ul className="flex items-center gap-1 rounded-full bg-surface-2 p-1">
              {navLinks.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className={cx(
                      "inline-flex h-9 items-center rounded-full px-4 text-[15px] font-bold transition-colors duration-fast",
                      active === id ? "bg-surface font-medium text-ink shadow-[0_0_0_1px_var(--color-line)]" : "text-ink-muted hover:text-ink",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <span className="hidden sm:block"><Link href="/sign-in" className={buttonClasses("ghost", "lg")}>Log in</Link></span>
            <Link href="/onboarding" className={buttonClasses("primary", "lg")}>Start free</Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full bg-surface-2 md:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={16} />
            </button>
          </div>

          {open && (
            <nav id="mobile-nav" aria-label="Main" className="absolute inset-x-0 top-[calc(100%+8px)] rounded-[22px] bg-surface p-2 shadow-[0_0_0_1px_var(--color-line),0_16px_40px_-20px_rgb(37_37_37/0.4)] md:hidden">
              <ul className="flex flex-col">
                {navLinks.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setOpen(false)} className="flex h-12 items-center rounded-[14px] px-4 text-[15px] hover:bg-surface-2">
                      {label}
                    </a>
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

/* ---------- from Home: today's check-in and week ---------- */
function Today({ mood, onMood }: { mood: Mood; onMood: (m: Mood) => void }) {
  return (
    <section id="today" className={cx(wrap, "scroll-mt-24")}>
      <CheckIn mood={mood} onMood={onMood} className="mx-auto max-w-[880px] rounded-[28px]" />
    </section>
  );
}

/* ---------- section heading (shared) ---------- */
function SectionHead({ id, title, note, center }: { id?: string; title: string; note?: string; center?: boolean }) {
  return (
    <div className={cx("max-w-[40rem]", center && "mx-auto text-center")}>
      <h2 id={id} className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.05] font-display font-bold tracking-[-0.01em] text-balance">{title}</h2>
      {note && <p className="mt-3 text-[17px] text-ink-muted">{note}</p>}
    </div>
  );
}

/* ---------- shared card: clay icon, title, text, chips at the foot ---------- */
function PlayCard({ icon, title, body, chips, className }: { icon: ClayIconName; title: string; body: string; chips?: string[]; className?: string }) {
  return (
    <li className={cx("flex flex-col rounded-[28px] border-2 border-line bg-surface p-7 shadow-[0_5px_0_var(--color-line)]", className)}>
      <ClayIcon name={icon} size={60} className="-ml-1" />
      <h3 className="mt-5 font-display text-[28px] leading-tight font-bold">{title}</h3>
      <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{body}</p>
      {chips && chips.length > 0 && (
        <ul className="mt-auto flex flex-col items-start gap-2 pt-6">
          {chips.map((c) => (
            <li key={c} className="inline-flex h-9 items-center rounded-full bg-surface-2 px-4 text-[14px] font-bold">{c}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

/* ---------- 2. features ---------- */
function Bento() {
  return (
    <section id="features" className={cx(wrap, "scroll-mt-6")}>
      <SectionHead center title="Everything you need to practise speaking" note="Talk, get kind feedback, try again, and watch your score move." />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PlayCard icon="check" title="What we heard, first" body="Your words come first so you can check them. Then one clear fix, with the reason." chips={["What we heard", "A better way"]} />
        <PlayCard icon="speed" title="Your speed" body="Start slow and speed up when you feel ready. It’s always one tap away." chips={["Slow", "Normal", "Fast"]} />
        <PlayCard icon="chart" title="Score report" body={`A short report after every talk, out of 100.`} chips={["Pronunciation", "Fluency", "Grammar"]} />
        <PlayCard icon="flame" title="A little every day" body={`${prices.freeMinutesPerDay} free minutes refill each night. Keep your streak going.`} chips={[`${prices.freeMinutesPerDay} free min a day`, "Build a streak"]} />
      </ul>
    </section>
  );
}

/* ---------- 3. how it works ---------- */
function FeedbackSplit() {
  const { t } = useLocale();
  return (
    <section className={wrap}>
      <SectionHead center title="How it works" note="Three steps, about ten minutes." />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        <PlayCard icon="target" title="Pick a real situation" body="Choose what you need this week, from a job interview to ordering coffee." chips={scenarios.slice(0, 3).map((x) => t.scenarios[x.key].title)} />
        <PlayCard icon="mic" title="Speak out loud" body="Maya asks, you answer in your own words. Slow is fine. Pauses are fine." chips={["Mic or keyboard", "Speed always visible"]} />
        <PlayCard icon="book" title="Get a better way" body="See what we heard, one kind fix and why. Then say it again." chips={["What we heard", "One clear fix"]} />
      </ul>
      <div className="mt-10 flex justify-center">
        <Link href="/onboarding" className={buttonClasses("primary", "xl")}><Icon name="mic" size={16} />Try a conversation</Link>
      </div>
    </section>
  );
}

/* ---------- 5. ways to practise (blue band) ---------- */
const scenarioIcon: Record<string, ClayIconName> = { jobInterview: "briefcase", teamMeeting: "chat", cafe: "coffee", smallTalk: "smalltalk", airport: "plane", hotel: "key" };
const topicName: Record<string, string> = { work: "Work", daily: "Daily life", travel: "Travel" };
function Ways() {
  const { t } = useLocale();
  return (
    <section id="practise" className={cx(wrap, "scroll-mt-6")}>
      <div className={cx(band, "bg-[var(--tint-blue)]")}>
        <h2 className="text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">{scenarios.length} ways to practise speaking</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((x) => (
            <PlayCard
              key={x.id}
              icon={scenarioIcon[x.key]}
              title={t.scenarios[x.key].title}
              body={t.scenarios[x.key].note}
              chips={[`${x.minutes} min · ${x.level}`, topicName[x.topic]]}
              className="shadow-[0_5px_0_var(--color-line)]"
            />
          ))}
        </ul>
        <Link href="/onboarding" className={cx(buttonClasses("secondary", "lg"), "mt-8")}>Pick a scenario</Link>
      </div>
    </section>
  );
}

/* ---------- 7. plans ---------- */
function Plans() {
  const [monthly, yearly] = prices.plans;
  return (
    <section id="plans" className={cx(wrap, "scroll-mt-6")}>
      <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-end">
        <h2 className="text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">Three plans. One is free.</h2>
        <p className="text-[16px] text-ink-muted">Prices in {prices.currency}. Cancel anytime.</p>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Plan name="Free" price="$0" per="forever" cta="Start free" variant="secondary"
          items={[`${prices.freeMinutesPerDay} minutes a day`, "All 6 scenarios", "What we heard + a better way", "Session report"]} />
        <Plan name="Yearly" price={`$${yearly.pricePerMonth?.toFixed(2)}`} per="a month" note={yearly.billedAs} badge={`Save ${yearly.savingsPercent}%`} cta="Choose yearly" featured
          items={["60 minutes a day", "Every scenario, every level", "Full history and progress", yearly.cancelNote]} />
        <Plan name="Monthly" price={`$${monthly.price}`} per="a month" note={monthly.billedAs} cta="Choose monthly" variant="secondary"
          items={["60 minutes a day", "Every scenario, every level", "Full history and progress", monthly.cancelNote]} />
      </div>
    </section>
  );
}

function Plan({ name, price, per, note, badge, items, cta, featured, variant = "primary" }: {
  name: string; price: string; per: string; note?: string; badge?: string; items: string[]; cta: string; featured?: boolean; variant?: "primary" | "secondary";
}) {
  return (
    <div className={cx("flex flex-col rounded-[28px] p-7", featured ? "relative overflow-hidden border-2 border-primary bg-primary-soft shadow-[0_5px_0_var(--color-primary)]" : "border-2 border-line bg-surface shadow-[0_5px_0_var(--color-line)]")}>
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

/* ---------- 8. product band: a report card, soft tint, mascot with a medal ---------- */
function ProductBand() {
  const skills = [
    ["Pronunciation", report.scores.pronunciation, "var(--tint-pink)", "#e0446a", "mic"],
    ["Fluency", report.scores.fluency, "var(--tint-lilac)", "#7c4ddb", "speed"],
    ["Grammar", report.scores.grammar, "var(--tint-green)", "#1f9d5a", "book"],
  ] as const;
  return (
    <section className={wrap}>
      <div className={cx(band, "grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")} style={{ background: "var(--tint-yellow)" }}>
        <div>
          <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" className="w-28" />
          <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] font-display font-extrabold tracking-[-0.01em]">Every talk ends with a report card</h2>
          <p className="mt-3 max-w-[28rem] text-[17px] text-ink-muted">Your score, what went well, and the fixes worth your time. Short, kind and never scary.</p>
          <Link href="/report" className={cx(buttonClasses("primary", "lg"), "mt-7")}>See a sample report</Link>
        </div>

        <div data-ui className="rounded-[28px] border-2 border-line bg-surface p-5 shadow-[0_6px_0_var(--color-line)] md:p-7">
          <div className="flex items-center gap-5">
            <Ring value={report.overall / 100} size={112} stroke={14} track="var(--color-surface-2)" fill="#6a3fd8">
              <span className="block font-display text-[40px] leading-none font-extrabold tabular-nums">{report.overall}</span>
              <span className="text-[13px] font-bold text-ink-muted">of 100</span>
            </Ring>
            <div>
              <p className="text-[15px] font-bold text-ink-muted">Example report · {report.durationMinutes} min</p>
              <p className="font-display text-2xl leading-tight font-bold">Nice work, you kept going!</p>
            </div>
          </div>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
            {skills.map(([l, v, bg, c, ic]) => (
              <li key={l} className="rounded-[18px] border-2 border-line p-3" style={{ background: bg }}>
                <ClayIcon name={ic} size={34} />
                <p className="mt-1 text-[15px] font-bold">{l}</p>
                <p className="font-display text-3xl leading-none font-extrabold tabular-nums" style={{ color: c }}>{v}</p>
                <span className="mt-2 block h-2.5 rounded-full bg-surface/70"><span className="block h-full rounded-full" style={{ width: `${v}%`, background: c }} /></span>
              </li>
            ))}
          </ul>

          <p className="mt-6 font-display text-lg font-bold">Two quick fixes</p>
          <ul className="mt-2 grid gap-3">
            {report.topFixes.slice(0, 2).map((f) => (
              <li key={f.id} className="grid gap-2">
                <p className="max-w-[85%] rounded-[18px] rounded-bl-md bg-surface-2 px-4 py-2 text-[16px]">
                  <span className="block text-[13px] font-bold text-ink-muted">You said</span>
                  <del className="text-ink-muted">{f.youSaid}</del>
                </p>
                <p className="max-w-[85%] justify-self-end rounded-[18px] rounded-br-md border-2 border-success bg-[var(--color-success-soft)] px-4 py-2 text-[16px]">
                  <span className="block text-[13px] font-bold text-[var(--color-success)]">Try this</span>
                  {f.tryInstead}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. CTA band (pink) ---------- */
function Cta() {
  return (
    <section className={wrap}>
      <div className={cx(band, "bg-[var(--tint-pink)] text-center")}>
        <span aria-hidden="true" className="halftone-corner" />
        <Buddy kind="maya" mood="talk" pose="wave" className="relative mx-auto w-32" />
        <h2 className="relative mt-4 text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">Start speaking today</h2>
        <p className="relative mt-2 text-[18px] text-ink-muted">{prices.freeMinutesPerDay} free minutes are waiting. It takes two minutes to set up.</p>
        <Link href="/onboarding" className={cx(buttonClasses("primary", "xl"), "relative mt-7")}>
          <Icon name="mic" size={16} />
          Start speaking free
        </Link>
      </div>
    </section>
  );
}

/* ---------- 11. FAQ ---------- */
const faqs: [string, string][] = [
  ["Is it really free?", `Yes. You get ${prices.freeMinutesPerDay} minutes of speaking practice every day. They refill at midnight. No card needed.`],
  ["I’m nervous about speaking. Is that okay?", "That’s who we built it for. Choose “Nervous” and Maya slows down and waits longer for you. Mistakes are expected."],
  ["What level do I need?", "Any. A short level check places you between A1 and C1, and you can change it anytime."],
  ["Can I cancel Premium?", "Anytime in Settings. You keep access until the end of the period you paid for, and yearly plans get a reminder 7 days before renewal."],
  ["What if I can’t talk out loud right now?", "Switch to typing. You still get what we heard and a better way to say it."],
];
function Faq() {
  return (
    <section id="faq" className={cx(wrap, "scroll-mt-6")}>
      <div className="grid gap-8 rounded-[32px] border-2 border-line shadow-[0_5px_0_var(--color-line)] bg-surface p-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:p-12">
        <h2 className="text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">Frequently asked questions</h2>
        <div className="flex flex-col gap-2">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-[18px] border-2 border-line bg-surface px-5 open:bg-surface-2">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold">
                {q}
                <Icon name="plus" size={14} className="shrink-0 text-faint transition-transform duration-fast group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-[16px] text-ink-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 12. footer: one ENQOR panel + panel-footer bar ---------- */
function Footer() {
  const { t } = useLocale();
  const cols: [string, [string, string][]][] = [
    ["Product", [["#features", "Features"], ["#practise", "Scenarios"], ["#plans", "Pricing"]]],
    ["Practise", [["/onboarding", "Get started"], ["/translate", "Translator"], ["/install", "Install the app"]]],
    ["Help", [["#faq", "FAQ"], ["/report", "Sample report"]]],
  ];
  return (
    <footer className={cx(wrap, "mt-10")}>
      <div className="relative overflow-hidden rounded-[24px] border-2 border-line shadow-[0_5px_0_var(--color-line)] bg-surface">
        <span aria-hidden="true" className="halftone-corner" />

        <div className="relative flex flex-col items-center px-6 pt-12 pb-10 text-center md:pt-16">
          <div className="flex items-center justify-center gap-3 md:gap-5">
            <Buddy kind="maya" blink={false} className="w-14 shrink-0 md:w-24" />
            <p className="text-[clamp(2.5rem,8vw,6.5rem)] leading-none font-medium tracking-[-0.04em] text-[#5230d2]">{t.app.name}</p>
          </div>
          <p className="mt-4 text-[15px] text-ink-muted">Calm speaking practice for adults learning English.</p>

          <div className="mt-10 grid w-full max-w-[640px] grid-cols-3 gap-6 text-left sm:text-center">
            {cols.map(([h, links]) => (
              <div key={h}>
                <h3 className="text-[15px] font-medium text-ink-muted">{h}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-[16px]">
                  {links.map(([href, l]) => (
                    <li key={l}><Link href={href} className="rounded-[6px] hover:text-[#5230d2]">{l}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ENQOR panel footer bar */}
        <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-b-[11px] border-t border-line bg-surface-2 px-5 py-3 text-[15px] text-faint sm:justify-between">
          <span>© 2026 {t.app.name}</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-2 rounded-full bg-[#19c46a]" />{prices.freeMinutesPerDay} free minutes refill at midnight</span>
          <a href="#top" className="hover:text-ink">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
