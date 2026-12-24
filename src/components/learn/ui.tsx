"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { TabBar, pageClass, type NavKey } from "@/components/layout/AppNav";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { Cast, castRoles, type CastMood } from "@/components/buddy/Cast";
import { useCourse } from "@/lib/progressStore";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { sidebar } from "@/styles/fonts";
import { speakAs, speakIn } from "@/lib/speak";
import { pauseSpeaking, useSpeakingPause } from "@/lib/speakingPause";
import { useOnline } from "@/lib/online";
import { Button } from "@/components/ui/Button";

export const panel = "rounded-[24px] border-2 border-line bg-surface p-6 shadow-[4px_4px_0_var(--color-line)]";

const sideItems: { key?: NavKey; href: string; clay: keyof typeof tones; label: string }[] = [
  { key: "learn", href: "/course", clay: "target", label: "Learn" },
  { key: "talk", href: "/free-talk", clay: "mic", label: "Free talk" },
  { key: "stories", href: "/story", clay: "stories", label: "Stories" },
  { key: "review", href: "/review", clay: "book", label: "Review" },
  { key: "translate", href: "/translate", clay: "chat", label: "Translate" },
  { key: "progress", href: "/progress", clay: "chart", label: "Progress" },
  { key: "profile", href: "/profile", clay: "profile", label: "Profile" },
];

/** The learner's avatar: a soft peach disc with their initial. */
export function Avatar({ size = 36 }: { size?: number }) {
  const { name } = useAccount();
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full font-display text-ink" style={{ width: size, height: size, fontSize: size * 0.45, background: "linear-gradient(150deg, var(--color-pastel-peach), var(--color-pastel-peach-2))", boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.08)" }}>
      {name ? name.charAt(0).toUpperCase() : "?"}
    </span>
  );
}

/** Each sidebar icon is yellow, orange or green, and Free talk's microphone is purple. On the selected item it sits on a white disc so it stands out from the fill. */
const tones = { target: "green", mic: "purple", book: "orange", stories: "yellow", chat: "yellow", chart: "green", profile: "orange", more: "yellow", headphones: "green", settings: "yellow", install: "green", logout: "orange" } as const;
function SideIcon({ name, on }: { name: keyof typeof tones; on: boolean }) {
  return <span className={cx("grid size-10 shrink-0 place-items-center rounded-full", on && "bg-[#ffffff]")}><ClayIcon name={name} size={30} tone={tones[name]} /></span>;
}

const itemClass = (on: boolean) => cx("flex h-14 w-full items-center gap-3 rounded-md border-2 px-3 text-left text-[16px] font-bold uppercase tracking-[0.06em] transition-colors", on ? "border-nav-on bg-nav-on text-on-nav-on" : "border-transparent text-ink-muted hover:bg-surface-2");

/** "More": a small menu with Settings and the other rarely used places. */
function MoreMenu({ current }: { current: NavKey }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { signedIn } = useAccount();
  const router = useRouter();
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);
  const row = "flex h-12 items-center gap-3 rounded-sm px-3 text-[14px] uppercase tracking-[0.06em] text-ink-muted hover:bg-surface-2 hover:text-ink";
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(!open)} className={itemClass(open || current === "settings")}>
        <SideIcon name="more" on={open || current === "settings"} /> More
      </button>
      {open && (
        <div role="menu" className="absolute bottom-full left-0 z-30 mb-2 w-max min-w-full whitespace-nowrap rounded-md border border-line bg-surface p-2 shadow-float">
          <Link role="menuitem" href="/friends" className={row}><ClayIcon name="profile" size={32} tone={tones.profile} /> Friends</Link>
          <Link role="menuitem" href="/sound-clinic" className={row}><ClayIcon name="headphones" size={32} tone={tones.headphones} /> Sound clinic</Link>
          <Link role="menuitem" href="/settings" className={row}><ClayIcon name="settings" size={32} tone={tones.settings} /> Settings</Link>
          <Link role="menuitem" href="/install" className={row}><ClayIcon name="install" size={32} tone={tones.install} /> Install the app</Link>
          {signedIn ? (
            <button type="button" role="menuitem" className={cx(row, "w-full")} onClick={async () => { await authClient.signOut(); setOpen(false); router.push("/"); }}><ClayIcon name="logout" size={32} tone={tones.logout} /> Log out</button>
          ) : (
            <Link role="menuitem" href="/sign-up" className={row}><ClayIcon name="profile" size={32} tone={tones.profile} /> Create an account</Link>
          )}
        </div>
      )}
    </div>
  );
}

/** Desktop left sidebar: wordmark, the main places, Profile and More, and a small invitation to talk. */
function Sidebar({ current }: { current: NavKey }) {
  return (
    <aside aria-label="Main" className="sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line px-4 py-6 lg:flex" style={{ width: 240 }}>
      <Link href="/course" className="mb-6 flex items-center whitespace-nowrap px-2">
        <span className="font-display text-2xl text-accent-ink">Voquilo</span>
      </Link>
      <nav className={cx("grid gap-1.5", sidebar.className)}>
        {sideItems.map((it) => (
          <Link key={it.label} href={it.href} aria-current={it.key === current ? "page" : undefined} className={itemClass(it.key === current)}>
            <SideIcon name={it.clay} on={it.key === current} /> {it.label}
          </Link>
        ))}
        <MoreMenu current={current} />
      </nav>
      <AccountCard />
    </aside>
  );
}

/** Bottom of the sidebar, for guests only: an invitation to save progress. Signed-in learners reach their account via Profile. */
function AccountCard() {
  const { signedIn, pending } = useAccount();
  if (pending || signedIn) return null;
  return (
    <Link href="/sign-up" className="mt-auto flex items-center gap-3 rounded-md border border-line bg-surface p-3 transition-colors hover:bg-surface-2">
      <Cast kind="sunny" mood="talk" className="w-12 shrink-0" />
      <span className="text-[14px]"><span className="block">Learning as a guest</span><span className="text-accent-ink">Create a free account</span></span>
    </Link>
  );
}

/** Phone top bar: logo, a streak flame and today's minutes, and your avatar. */
function PhoneTop() {
  const { today } = useCourse();
  const pill = "inline-flex h-11 items-center gap-1.5 rounded-2xl border-2 border-line bg-surface pr-3 pl-1.5 font-display text-lg font-extrabold tracking-[0.04em]";
  return (
    <header className={cx(pageClass, "flex items-center justify-between gap-2 pt-[calc(var(--safe-top)+0.75rem)]")}>
      <Link href="/course" className="flex items-center gap-1 whitespace-nowrap">
        <Cast kind="maya" mood="talk" className="w-10" />
        <span className="hidden font-display text-2xl text-accent-ink min-[430px]:inline">Voquilo</span>
      </Link>
      <div className="flex min-w-0 items-center gap-2">
        {today.showStreak && <p className={pill} aria-label={`${today.streak} day streak`}><ClayIcon name="flame" size={30} className={today.practisedToday ? "animate-flicker" : undefined} /><span style={{ color: "#c2410c" }}>{today.streak}</span></p>}
        <p className={pill} aria-label={`${today.minutes} of ${today.goal} minutes today`}><ClayIcon name="mic" size={30} /><span className="text-accent-ink">{today.minutes}/{today.goal}</span></p>
        <Link href="/profile" aria-label="Profile"><Avatar size={44} /></Link>
      </div>
    </header>
  );
}

/** Maya (or a friend) says something. A speech bubble beside a small mascot. */
export function Coach({ say, kind = "maya", mood = "talk", tone = "var(--color-surface)" }: { say: ReactNode; kind?: BuddyKind; mood?: CastMood; tone?: string }) {
  return (
    <div className="flex items-end gap-3">
      <Cast kind={kind} mood={mood} className="w-20 shrink-0 sm:w-24" />
      <div className="relative mb-3 rounded-[22px] border-2 border-line px-5 py-3 font-display text-xl leading-snug text-balance sm:text-2xl" style={{ background: tone }}>
        {say}
        <span aria-hidden="true" className="absolute bottom-4 -left-2.5 size-4 rotate-45 border-b-2 border-l-2 border-line" style={{ background: tone }} />
      </div>
    </div>
  );
}

const RAIL_TO_TOP = "rail:to-top";
/** Shows the right rail from its top again. Call it after a scroll the page made itself, not the learner. */
export const railToTop = () => window.dispatchEvent(new Event(RAIL_TO_TOP));

/**
 * The right rail. It moves with the page until its far edge is in view, then holds there: its bottom on the
 * way down, its top on the way up. CSS sticky can only hold one edge, so the sticky offset follows the scroll.
 */
function RightRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const gap = 32;
    let top = gap;
    let last = window.scrollY;
    const place = () => {
      const lowest = Math.min(gap, window.innerHeight - el.offsetHeight - gap);
      top = Math.max(lowest, Math.min(gap, top - (window.scrollY - last)));
      last = window.scrollY;
      el.style.top = `${top}px`;
    };
    const toTop = () => {
      top = gap;
      last = window.scrollY;
      el.style.top = `${top}px`;
    };
    const size = new ResizeObserver(place);
    size.observe(el);
    window.addEventListener("scroll", place, { passive: true });
    window.addEventListener("resize", place);
    window.addEventListener(RAIL_TO_TOP, toTop);
    return () => { size.disconnect(); window.removeEventListener("scroll", place); window.removeEventListener("resize", place); window.removeEventListener(RAIL_TO_TOP, toTop); };
  }, []);
  return <aside ref={ref} aria-label="Your day" className="sticky top-8 hidden w-[300px] shrink-0 self-start min-[1120px]:block xl:w-[320px]">{children}</aside>;
}

/**
 * The colored panel beside a page's one task: the page's title and a big character. A strip above the task on a
 * phone; on a computer it stays in view while the task scrolls. The picture gives way first in a short window.
 */
export function Stage({ tint, art, children }: { /** A --tint-* color, so it follows the theme. */ tint: string; /** Picture under /cast, without its ending: "momo-ready" */ art: string; children: ReactNode }) {
  return (
    <section className="flex items-end gap-3 overflow-hidden px-5 pt-5 md:px-8 lg:sticky lg:top-0 lg:h-dvh lg:w-[42%] lg:shrink-0 lg:flex-col lg:items-stretch lg:justify-between lg:gap-5 lg:px-10 lg:pt-12 short:lg:pt-8" style={{ background: tint }}>
      <div className="min-w-0 flex-1 self-center pb-5 lg:flex-none lg:self-auto lg:pb-0">{children}</div>
      <Image src={`/cast/${art}.webp`} alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" draggable={false} className="h-auto w-28 shrink-0 select-none sm:w-36 lg:h-auto lg:max-h-[400px] lg:min-h-0 lg:w-full lg:flex-1 lg:object-contain lg:object-bottom" />
    </section>
  );
}

/** The title inside a Stage. */
export function StageTitle({ title, note }: { title: string; note?: ReactNode }) {
  return (
    <>
      <h1 className="font-display text-3xl leading-[1.08] text-balance lg:text-5xl lg:leading-[1.05]">{title}</h1>
      {note && <p className="mt-2 text-pretty lg:mt-3 lg:text-xl">{note}</p>}
    </>
  );
}

/** A page built around one task: a Stage, and the task beside it. `fill` stretches the task to the window's height. */
export function StagePage({ current, stage, children, fill }: { current: NavKey; stage: ReactNode; children: ReactNode; fill?: boolean }) {
  return (
    <div className="min-h-dvh lg:flex">
      <Sidebar current={current} />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <div className="pb-3 lg:hidden"><PhoneTop /></div>
        <main className="flex flex-1 flex-col lg:flex-row">
          {stage}
          <div className="flex min-w-0 flex-1 flex-col px-5 py-6 md:px-8 lg:px-10 lg:py-8 xl:px-12">
            <div className={cx("mx-auto w-full max-w-[640px]", fill ? "flex flex-1 flex-col" : "my-auto")}>{children}</div>
          </div>
        </main>
        <TabBar current={current} />
      </div>
    </div>
  );
}

/** A page's title, said by a character in a speech bubble. */
export function CoachTitle({ art, title, note }: { /** As in Stage */ art: string; title: string; note: string }) {
  return (
    <header className="flex items-end gap-4 sm:gap-6">
      <Image src={`/cast/${art}.webp`} alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" className="h-auto w-20 shrink-0 select-none sm:w-32" />
      <div className="relative mb-3 min-w-0 rounded-[22px] border-2 border-line bg-surface px-5 py-3 sm:px-6 sm:py-4">
        <span aria-hidden="true" className="absolute bottom-5 -left-2.5 size-4 rotate-45 border-b-2 border-l-2 border-line bg-surface" />
        <h1 className="font-display text-2xl text-balance sm:text-3xl">{title}</h1>
        <p className="mt-1 text-ink-muted sm:text-lg">{note}</p>
      </div>
    </header>
  );
}

/** An app page: left sidebar (desktop), content column, optional right rail, phone header and tab bar. */
export function AppPage({ current, children, rail, wide, fit }: { current: NavKey; children: ReactNode; rail?: ReactNode; wide?: boolean; /** Tighter space above and below on a computer, for a page that fits the window. */ fit?: boolean }) {
  return (
    <div className="min-h-dvh lg:flex">
      <Sidebar current={current} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="lg:hidden"><PhoneTop /></div>
        <div className={cx("flex flex-1 justify-center gap-6 px-5 pt-6 pb-10 md:px-8 xl:gap-8 xl:px-10", fit ? "lg:py-4 lg:short:py-2" : "lg:pt-8")}>
          <main className="min-w-0 w-full" style={{ maxWidth: wide ? 1000 : 600 }}>{children}</main>
          {rail && <RightRail>{rail}</RightRail>}
        </div>
        <TabBar current={current} />
      </div>
    </div>
  );
}

export function PageTitle({ eyebrow, title, note, action }: { eyebrow?: string; title: string; note?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-sm text-ink-muted">{eyebrow}</p>}
        <h1 className="mt-1 font-display text-4xl tracking-[-0.02em] text-balance">{title}</h1>
        {note && <p className="mt-2 max-w-[44rem] text-ink-muted">{note}</p>}
      </div>
      {action}
    </div>
  );
}

/** A page header with a mascot: a coloured card, a big title and a friendly line. */
export function Banner({ title, note, kind = "maya", mood = "happy", action, art, square, backdrop }: { title: string; note?: string; kind?: BuddyKind; mood?: CastMood; action?: ReactNode; /** A picture of its own, in place of the character's reaction */ art?: string; /** Corners as tight as the boxes under it. */ square?: boolean; /** Decoration behind the words. */ backdrop?: ReactNode }) {
  return (
    <section className={cx("relative isolate overflow-hidden bg-primary px-7 pr-36 text-on-primary sm:pr-48", "min-h-32 py-6", square ? "rounded-md" : "rounded-[28px]", "border-2 border-transparent")}>
      {backdrop}
      <Image src={art ?? `/cast/${kind}-${mood}.webp`} alt="" aria-hidden="true" width={512} height={512} unoptimized className="pointer-events-none absolute right-3 bottom-2 h-auto max-h-[calc(100%-1rem)] w-28 object-contain object-bottom select-none sm:right-6 sm:w-36" />
      <p className="text-sm font-bold opacity-90">{castRoles[kind]}</p>
      <h1 className="font-display text-4xl leading-tight text-balance">{title}</h1>
      {note && <p className="mt-1 max-w-[34rem] text-lg opacity-90">{note}</p>}
      {action && <div className="mt-3">{action}</div>}
    </section>
  );
}

/** Normal and slow audio for a phrase (browser voice). */
/** `icons`: just the icons, where space is short. */
/** `locale`: a language other than the course's, read by the browser's voice. */
export function AudioButtons({ text, who = "maya", className, icons, locale }: { text: string; who?: BuddyKind; className?: string; icons?: boolean; locale?: string }) {
  const say = (slow: boolean) => (locale ? speakIn(locale, text, slow) : speakAs(who, text, slow));
  const label = icons ? "sr-only" : undefined;
  const b = "inline-flex h-10 items-center gap-1.5 rounded-xl border-2 border-line bg-surface px-3.5 text-[15px] font-bold text-accent-ink shadow-[3px_3px_0_var(--color-line)] transition-[translate,box-shadow] duration-fast hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_var(--color-line)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";
  return (
    <span className={cx("inline-flex gap-2", className)}>
      <button type="button" onClick={() => say(false)} className={b}>
        <Icon name="play" size={16} /> <span className={label}>Listen</span>
      </button>
      <button type="button" onClick={() => say(true)} className={b}>
        <Icon name="speed" size={16} /> <span className={label}>Slow</span>
      </button>
    </span>
  );
}

/** "Can't speak now": turns speaking off for an hour on this device (see speakingPause.ts). */
export function CantSpeakButton({ onPaused, disabled, label = "Can’t speak now", className }: { onPaused?: () => void; disabled?: boolean; label?: string; className?: string }) {
  return (
    <Button variant="ghost" size="lg" className={className} disabled={disabled} onClick={() => { pauseSpeaking(); onPaused?.(); }}>
      {label}
    </Button>
  );
}

/** Shown in place of the microphone while speaking is paused, or while the device is offline. */
export function SpeakingPaused({ note, className }: { note?: string; className?: string }) {
  const { paused, untilLabel, resume } = useSpeakingPause();
  const online = useOnline();
  if (!paused && !online) {
    return (
      <div role="status" className={cx("rounded-2xl bg-surface-2 px-4 py-3 text-left", className)}>
        <p className="font-bold">You’re offline</p>
        {note && <p className="text-ink-muted">{note}</p>}
        <p className="mt-1 text-[15px] text-ink-muted">Checking your speech needs the internet. The microphone comes back when you reconnect.</p>
      </div>
    );
  }
  return (
    <div role="status" className={cx("rounded-2xl bg-surface-2 px-4 py-3 text-left", className)}>
      <p className="font-bold">Speaking is paused until {untilLabel}</p>
      {note && <p className="text-ink-muted">{note}</p>}
      <button type="button" onClick={resume} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold text-accent-ink hover:underline">
        <Icon name="mic" size={16} /> Turn speaking back on
      </button>
    </div>
  );
}

/** Top bar for focused flows (lesson, checkpoint, onboarding): exit, title, progress. */
export function FlowBar({ exit, title, progress, right }: { exit: string; title: string; progress: number; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 bg-bg/95 backdrop-blur">
      <div className={cx(pageClass, "flex h-16 items-center gap-4")}>
        <Link href={exit} aria-label="Leave and go back" className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-line bg-surface text-ink-muted shadow-[0_3px_0_var(--color-line)] transition-[translate,box-shadow] duration-fast hover:translate-y-[1.5px] hover:shadow-[0_1.5px_0_var(--color-line)] active:translate-y-[3px] active:shadow-none">
          <Icon name="close" size={20} />
        </Link>
        <p className="hidden shrink-0 font-display text-xl sm:block">{title}</p>
        <div
          role="progressbar"
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="h-5 min-w-0 flex-1 overflow-hidden rounded-full border-2 border-line bg-surface-2"
        >
          <div className="relative h-full rounded-full bg-primary transition-[width] duration-slow" style={{ width: `${Math.max(6, progress * 100)}%` }}><span aria-hidden="true" className="absolute top-1 right-2 left-2 h-1 rounded-full" style={{ background: "rgb(255 255 255 / 0.35)" }} /></div>
        </div>
        {right}
      </div>
    </header>
  );
}

export function Chip({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "good" | "warn" | "blue" }) {
  const t = { plain: "bg-surface-2 text-ink-muted", good: "bg-success-soft text-success", warn: "bg-warning-soft text-warning", blue: "bg-primary-soft text-accent-ink" }[tone];
  return <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[14px] font-bold", t)}>{children}</span>;
}

/** The round mark before something you can do: a check, or a lock for what comes next. */
export function Tick({ ok }: { ok?: boolean }) {
  return <span aria-hidden="true" className={cx("grid size-8 shrink-0 place-items-center rounded-full", ok ? "bg-success text-surface" : "bg-surface-2 text-ink-muted")}><Icon name={ok ? "check" : "lock"} size={16} strokeWidth={ok ? 3 : 2} /></span>;
}
