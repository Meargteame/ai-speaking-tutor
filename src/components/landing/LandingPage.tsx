"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Cast } from "@/components/buddy/Cast";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CheckIn } from "@/components/home/CheckIn";
import type { Mood } from "@/components/home/moods";
import { HomeHero } from "@/components/home/HomeHero";
import { band, Cta, Faq, SectionHead, SiteShell, wrap, type QA } from "@/components/site/Site";
import { useAccount } from "@/lib/account";
import { cx } from "@/lib/cx";
import { scenarios } from "@/lib/mock/data";
import { scenarios as talkScenarios } from "@/lib/courses/es/talk";
import type { ScenarioKey } from "@/lib/mock/types";

/*
 * Marketing landing page. Section order (hero band → feature bento → feedback
 * split → facts row → ways-to-practise band → phrases band → free talk recap
 * band → tips → CTA band → FAQ → footer) follows the reference's placement;
 * every word, colour, drawing and number is our own. Numbers are product facts
 * from the mock data, never invented stats. Copy is English-only for now.
 */

export function LandingPage() {
  const [mood, setMood] = useState<Mood | null>("okay");
  // Already signed in: skip the marketing page and open the course.
  const { signedIn } = useAccount();
  const router = useRouter();
  useEffect(() => { if (signedIn) router.replace("/course"); }, [signedIn, router]);
  const foldRef = useFoldContent();
  return (
    <SiteShell>
        {/* the first screen, below the 76px sticky top bar: the hero, then the check-in centered in the room left under it */}
        <div ref={foldRef}>
          <div className={wrap}><HomeHero mood={mood ?? undefined} /></div>
          <Screen first><Today mood={mood} onMood={setMood} /></Screen>
        </div>
        <Screen><Bento /></Screen>
        {SHOW_PLACEHOLDER_STATS && <Screen><Stats /></Screen>}
        <Screen><FeedbackSplit /></Screen>
        <Screen><Ways /></Screen>
        <Screen><ProductBand /></Screen>
        <Screen><Cta /></Screen>
        <Screen><Faq id="faq" items={faqs} /></Screen>
    </SiteShell>
  );
}

/** Keeps --fold-content on the first screen's wrapper at the hero's and check-in's combined height, for Screen's gap. */
function useFoldContent() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fold = ref.current;
    const hero = fold?.querySelector<HTMLElement>("section[aria-labelledby='home-title']");
    const checkIn = fold?.querySelector<HTMLElement>("#today");
    if (!fold || !hero || !checkIn) return;
    const set = () => fold.style.setProperty("--fold-content", `${hero.offsetHeight + checkIn.offsetHeight}px`);
    const observer = new ResizeObserver(set);
    observer.observe(hero);
    observer.observe(checkIn);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/** One section per block; the hero fills the first screen. */
function Screen({ first, children }: { first?: boolean; children: ReactNode }) {
  return (
    <div
      className={cx(
        "flex flex-col justify-center",
        // above the check-in: half the room the first screen has left (its top bar and the hero's 16px margin take 92px),
        // at least 20px and at most 64px. --fold-content is the hero and check-in's height, set by LandingPage.
        // Every other section has 24px (32px on wide screens) above and below, so sections sit 48px (64px) apart.
        first ? "pt-4 pb-6 lg:pt-[clamp(20px,calc((100dvh_-_92px_-_var(--fold-content,600px))/2),64px)] lg:pb-8" : "py-6 lg:py-8",
      )}
    >
      {children}
    </div>
  );
}

/* ---------- from Home: today's check-in and week ---------- */
function Today({ mood, onMood }: { mood: Mood | null; onMood: (m: Mood | null) => void }) {
  return (
    <section id="today" className={cx(wrap, "scroll-mt-24")}>
      <CheckIn strip mood={mood} onMood={onMood} className="rounded-[28px]" />
    </section>
  );
}


/**
 * A feature card in the hero's purple: title and text at the top left, and right under them a 3D picture of one of the cast in the
 * feature's setting at the bottom right, cut off by the card's edges. The pictures (public/features) are cutouts:
 * three made with gemini-3-pro-image from the cast pictures, Maya's is her cheering cast picture.
 */
function FeatureCard({ picture, name, title, body, shift = "-right-[8%]" }: { picture: string; name: string; title: string; body: string; shift?: string }) {
  return (
    <li className="relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-[28px] bg-accent-ink p-7 shadow-[5px_5px_0_#2a1585]">
      <h3 className="font-display text-[28px] leading-tight font-bold text-[#ffffff]">{title}</h3>
      <p className="mt-2 text-[17px] leading-[26px] text-[var(--color-hero-from)]">{body}</p>
      {/* the character's name, in the open corner beside the picture */}
      <span className="absolute bottom-7 left-7 font-display text-[18px] font-bold text-[#ffffff]">{name}</span>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small still cutout, already sized */}
      <img
        src={`/features/${picture}-cutout.webp`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        draggable={false}
        className={cx("pointer-events-none absolute -bottom-[8%] -z-10 h-[62%] w-auto max-w-none select-none", shift)}
      />
    </li>
  );
}

/* ---------- 2. features ---------- */
function Bento() {
  return (
    <section id="features" className={cx(wrap, "scroll-mt-6")}>
      <SectionHead center title="Everything you need to practice speaking" />
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard picture="heard" name="Pip" shift="-right-[24%]" title="One clear fix" body="Say it your way. Then one small fix, with the reason, that you can save to review." />
        <FeatureCard picture="retry-think" name="Momo" shift="right-[2%]" title="Misses come back" body="Anything you get wrong returns at the end of the lesson, until you get it right." />
        <FeatureCard picture="score" name="Sunny" title="Checkpoint scores" body="Checkpoints score you out of 100, so you can see yourself improve." />
        <FeatureCard picture="daily-happy" name="Maya" shift="-right-[2%]" title="A little every day" body="Set a daily goal of 5 to 15 minutes and keep your streak. A freeze covers a missed day." />
      </ul>
    </section>
  );
}

/* ---------- 3. how it works ---------- */
const steps: [string, string][] = [
  ["Play, don’t study", "Match pairs, build sentences from word tiles and pick what you hear. No lectures."],
  ["Speak out loud", "Say each phrase. We check how it sounded."],
  ["Fix and repeat", "Get one clear fix, then say it again."],
];
function FeedbackSplit() {
  return (
    <section className={wrap}>
      {/* the extra top margin is the room Pip sits in above the panel */}
      <div className="relative md:mt-20">
      {/* Pip sits on the panel's top edge, outside the panel's clipping so nothing is cut: the seat is 78% down the
          picture, so the legs dangle over the panel's front. Made with gemini-3-pro-image from Pip's cast picture, looking
          at the reader, on green, then cut out. Wide screens only. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- a small still cutout, already sized */}
      <img
        src="/features/pip-sitting-front.webp"
        alt=""
        aria-hidden="true"
        width={420}
        height={380}
        loading="lazy"
        draggable={false}
        className="pointer-events-none absolute top-0 left-[8%] z-10 hidden w-[150px] -translate-y-[78%] select-none md:block lg:w-[170px]"
      />
      <div className="relative overflow-hidden rounded-[32px] bg-surface-2 px-6 py-12 md:px-12 md:py-16">
      {/* Momo hangs from the panel's top edge; the panel cuts off the paws above it. Made with
          gemini-3-pro-image from Momo's cast picture, on green, then cut out. Wide screens only. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- a small still cutout, already sized */}
      <img
        src="/features/momo-hanging.webp"
        alt=""
        aria-hidden="true"
        width={420}
        height={538}
        loading="lazy"
        draggable={false}
        className="pointer-events-none absolute top-0 right-[7%] z-10 hidden w-[150px] -translate-y-[16%] select-none md:block lg:w-[170px]"
      />
      <SectionHead center title="How it works" />
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map(([title, body]) => (
          <li key={title} className="rounded-[28px] border-2 border-line bg-surface p-7 shadow-[5px_5px_0_var(--color-line)]">
            <h3 className="font-display text-[28px] leading-tight font-bold">{title}</h3>
            <p className="mt-2 text-[17px] leading-[26px] text-ink-muted">{body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex justify-center">
        <Link href="/onboarding" className={buttonClasses("primary", "xl")}>Try a conversation</Link>
      </div>
      </div>
      </div>
    </section>
  );
}

/* ---------- stats strip: PLACEHOLDER numbers ---------- */
/**
 * PLACEHOLDER: these figures are made up, for the design only. Replace each one with a real, checkable number
 * (the admin's learner stats, the named people who built the course) before showing them to the public.
 * Until then they only show in `next dev`: a production build leaves the strip out.
 */
const SHOW_PLACEHOLDER_STATS = process.env.NODE_ENV !== "production";
const placeholderStats: [string, string][] = [
  ["50,000+", "learners helped to speak up"],
  ["2 million", "phrases spoken out loud"],
  ["12", "language teachers built the course"],
  ["9 in 10", "feel more confident in a month"],
];
function Stats() {
  return (
    <section aria-label="Talkly in numbers" className={wrap}>
      <ul className="grid gap-4 rounded-[32px] bg-[var(--tint-lilac)] p-6 sm:grid-cols-2 md:p-10 lg:grid-cols-4">
        {placeholderStats.map(([n, label]) => (
          <li key={label} className="rounded-[22px] bg-surface p-6 text-center shadow-[4px_4px_0_var(--color-line)]">
            <p className="font-display text-[clamp(2.25rem,3.5vw,3rem)] leading-none font-extrabold text-accent-ink">{n}</p>
            <p className="mt-2 text-[16px] font-bold text-ink-muted">{label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 5. ways to practise (blue band) ---------- */
/** The moment in each scenario when you need to speak, in one sentence. Each card's cutout picture (public/scenarios: the
 *  scenario's host from scenarioArt, made with gemini-3-pro-image from their cast picture on a key color, then cut out)
 *  sits at the card's bottom right, cut off by its edges. */
const scenarioMoment: Record<ScenarioKey, string> = {
  jobInterview: "The interviewer asks you to tell them about yourself.",
  teamMeeting: "It’s your turn to give the team an update.",
  cafe: "You want your coffee just the way you like it.",
  smallTalk: "A coworker asks how your weekend was.",
  airport: "Your flight is boarding and you can’t find the gate.",
  hotel: "You’ve just arrived and need to check in.",
};
function Ways() {
  return (
    <section id="practise" className={cx(wrap, "scroll-mt-6")}>
      <div className={cx(band, "bg-[var(--tint-blue)]")}>
        <h2 className="text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-display font-bold tracking-[-0.01em]">For whatever you need!</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((x) => (
            <li key={x.id} className="relative isolate min-h-[300px] overflow-hidden rounded-[28px] border-2 border-line bg-surface p-7 shadow-[5px_5px_0_var(--color-line)]">
              <h3 className="max-w-[18rem] font-display text-[26px] leading-tight font-bold">{scenarioMoment[x.key]}</h3>
              {/* eslint-disable-next-line @next/next/no-img-element -- a small still cutout, already sized */}
              <img src={`/scenarios/${x.key}.webp`} alt="" aria-hidden="true" loading="lazy" draggable={false} className="pointer-events-none absolute -right-6 -bottom-8 -z-10 h-[190px] w-auto max-w-none select-none" />
            </li>
          ))}
        </ul>
        <Link href="/onboarding" className={cx(buttonClasses("secondary", "lg"), "mt-8")}>Pick a scenario</Link>
      </div>
    </section>
  );
}

/* ---------- 8. product band: what a free talk with Lucía ends with ---------- */
// An example of the real end-of-talk summary in FreeTalkScreen: turns, the
// scenario's goals (from the Spanish course's talk scenarios), and fixes in the same shape.
const sampleTalk = {
  turns: 9,
  scenario: talkScenarios.find((s) => s.id === "restaurant") ?? talkScenarios[0],
  reached: ["table", "order"],
  fixes: [
    { youSaid: "Un mesa para dos", tryInstead: "Una mesa para dos, por favor", en: "A table for two, please", why: "Mesa is feminine, so it takes una." },
    { youSaid: "Tengo hambre mucho", tryInstead: "Tengo mucha hambre", en: "I’m very hungry", why: "Mucha goes before hambre." },
  ],
};

function ProductBand() {
  const { turns, scenario, reached, fixes } = sampleTalk;
  return (
    <section className={wrap}>
      <div className={cx(band, "grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")} style={{ background: "var(--tint-yellow)" }}>
        <div>
          <Cast kind="maya" mood="cheer" className="w-32" />
          <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] font-display font-extrabold tracking-[-0.01em]">Every free talk ends with a recap</h2>
          <Link href="/free-talk" className={cx(buttonClasses("primary", "lg"), "mt-7")}>Try free talk</Link>
          <p className="mt-3 text-[15px] font-bold text-ink-muted">Free talk with Lucía comes with Premium.</p>
        </div>

        <div data-ui className="rounded-[28px] border-2 border-line bg-surface p-5 shadow-[6px_6px_0_var(--color-line)] md:p-7">
          <p className="text-[15px] font-bold text-ink-muted">Example · {scenario.title}</p>
          <p className="mt-1 font-display text-2xl leading-tight font-bold">Nice talking, {turns} turns in Spanish</p>
          <p className="mt-3 text-[17px]">You reached {reached.length} of {scenario.goals.length} goals.</p>
          <ul className="mt-2 grid gap-1.5 text-[16px]">
            {scenario.goals.map((g) => (
              <li key={g.id} className={cx("flex items-center gap-2", reached.includes(g.id) ? "text-success" : "text-ink-muted")}>
                <Icon name={reached.includes(g.id) ? "check" : "plus"} size={16} strokeWidth={2.75} />
                {g.label}
              </li>
            ))}
          </ul>

          <p className="mt-6 font-display text-lg font-bold">Things worth another look</p>
          <ul className="mt-2 grid gap-3">
            {fixes.map((f) => (
              <li key={f.tryInstead} className="grid gap-2">
                <p className="max-w-[85%] rounded-[18px] rounded-bl-md bg-surface-2 px-4 py-2 text-[16px]">
                  <span className="block text-[13px] font-bold text-ink-muted">You said</span>
                  <del lang="es" className="text-ink-muted">{f.youSaid}</del>
                </p>
                <p className="max-w-[85%] justify-self-end rounded-[18px] rounded-br-md bg-accent-ink px-4 py-2 text-[16px] text-[#ffffff]">
                  <span className="block text-[13px] font-bold text-[rgb(255_255_255/0.8)]">Try this</span>
                  <span lang="es" className="font-bold">{f.tryInstead}</span> <span className="text-[rgb(255_255_255/0.8)]">· {f.en}</span>
                  <span className="mt-1 block text-[14px] text-[rgb(255_255_255/0.8)]">{f.why}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 11. FAQ ---------- */
const faqs: QA[] = [
  ["Is it really free?", "Yes. Try 2 lessons without an account, then create a free account for the whole course and its checkpoints. No card needed. Premium adds free talk with Lucía."],
  ["I’m nervous about speaking. Is that okay?", "That’s who we built it for. Choose “Nervous” and Maya slows down and waits longer for you. Mistakes are expected."],
  ["What level do I need?", "Any. A short level check places you between A1 and C1, and you can change it anytime."],
  ["Can I cancel Premium?", "Anytime in Settings. You keep access until the end of the period you paid for, and yearly plans get a reminder 7 days before renewal."],
  ["What if I can’t talk out loud right now?", "Switch to typing. You still get what we heard and a better way to say it."],
];
