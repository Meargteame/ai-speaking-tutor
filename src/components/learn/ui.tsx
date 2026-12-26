"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, ViewTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { TabBar, pageClass, type NavKey } from "@/components/layout/AppNav";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { LiveCast, castRoles, type CastMood } from "@/components/buddy/Cast";
import { useCourse } from "@/lib/progressStore";
import { useActiveCourse } from "@/lib/courseStore";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { speakAs, speakIn } from "@/lib/speak";
import { pauseSpeaking, useSpeakingPause } from "@/lib/speakingPause";
import { useOnline } from "@/lib/online";
import { useSidebar } from "@/hooks/useSidebar";
import { Button, ledge } from "@/components/ui/Button";

export const panel = "rounded-[24px] border-2 border-line bg-surface p-6 shadow-[4px_4px_0_var(--color-line)]";

const sideItems: { key?: NavKey; href: string; clay: keyof typeof tones; label: string }[] = [
  { key: "learn", href: "/course", clay: "target", label: "Learn" },
  { key: "talk", href: "/free-talk", clay: "mic", label: "Free talk" },
  { key: "stories", href: "/story", clay: "stories", label: "Stories" },
  { key: "review", href: "/review", clay: "book", label: "Review" },
  { key: "translate", href: "/translate", clay: "chat", label: "Translate" },
  { key: "progress", href: "/progress", clay: "chart", label: "Progress" },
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

/** Each sidebar icon is yellow, orange or green, and Free talk's microphone is purple. They sit on white discs, to stand out from the purple. */
const tones = { target: "green", mic: "purple", book: "orange", stories: "yellow", chat: "yellow", chart: "green", profile: "orange", more: "yellow", headphones: "green", settings: "yellow", install: "green", logout: "orange", bell: "orange", smalltalk: "yellow" } as const;
export function SideIcon({ name }: { name: keyof typeof tones }) {
  return <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#ffffff]"><ClayIcon name={name} size={27} tone={tones[name]} /></span>;
}

export const sideFocus = "focus-visible:outline-[#ffffff]";
const sideOn = "bg-[#ffffff] text-[#4a24a6] shadow-[3px_3px_0_var(--color-side-deep)]";
/** A row in a sidebar that never minimizes. */
export const sideRow = (on: boolean) => cx("relative flex h-[50px] w-full items-center gap-3 rounded-[16px] pr-3 pl-2 text-left text-lg font-bold transition-colors [@media(max-height:640px)]:h-11", sideFocus, on ? sideOn : "text-[#ffffff] hover:bg-side-deep");
const itemClass = (on: boolean) => cx(sideRow(on), "mini:justify-center mini:px-0");

/** "More": a small menu with Settings and the other rarely used places. */
function MoreMenu({ current }: { current: NavKey }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { signedIn } = useAccount();
  const { mini } = useSidebar();
  const router = useRouter();
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);
  const row = "flex h-12 items-center gap-3 rounded-sm px-3 font-bold text-ink hover:bg-surface-2";
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="menu" title={mini ? "More" : undefined} onClick={() => setOpen(!open)} className={itemClass(open || current === "settings")}>
        <SideIcon name="more" /> <span className="mini:sr-only">More</span>
      </button>
      {open && (
        <div role="menu" className="absolute bottom-full left-0 z-30 mb-2 w-max min-w-full whitespace-nowrap rounded-[16px] border-2 border-line bg-surface p-2 shadow-float">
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

/** The purple panel down the left on a computer. */
export function SidePanel({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <aside aria-label={label} className={cx("sticky top-0 z-20 hidden h-dvh w-60 shrink-0 flex-col gap-4 bg-side px-3.5 py-5 lg:flex", className)} style={{ backgroundImage: "radial-gradient(circle at 90% 100%, var(--color-side-glow) 0%, transparent 55%)" }}>
      {children}
    </aside>
  );
}

/** Desktop left sidebar: a purple panel with the wordmark, the places to practice, Progress and More, and the learner at the bottom. The button at the top minimizes it to its icons. */
function Sidebar({ current }: { current: NavKey }) {
  const { today } = useCourse();
  const due = today.reviewed ? 0 : today.dueReview;
  const { mini, toggle } = useSidebar();
  const toggleLabel = mini ? "Expand sidebar" : "Minimize sidebar";
  return (
    <SidePanel label="Main" className="mini:w-20">
      <div className="flex items-center justify-between mini:justify-center">
        <Link href="/course" className={cx("flex h-[46px] items-center rounded-[16px] px-3 whitespace-nowrap mini:hidden", sideFocus)}>
          <span className="font-display text-2xl text-[#ffffff]">Voquilo</span>
        </Link>
        <button type="button" aria-label={toggleLabel} title={toggleLabel} onClick={toggle} className={cx("grid size-[46px] shrink-0 place-items-center rounded-[16px] text-[#ffffff] transition-colors hover:bg-side-deep", sideFocus)}>
          <Icon name="sidebar" size={24} strokeWidth={2.25} />
        </button>
      </div>
      <nav className="grid gap-[5px]">
        {sideItems.map((it) => (
          <Fragment key={it.label}>
            {it.key === "progress" && <span aria-hidden="true" className="mx-2 my-1 h-0.5 bg-side-line" />}
            <Link href={it.href} aria-current={it.key === current ? "page" : undefined} title={mini ? it.label : undefined} className={itemClass(it.key === current)}>
              <SideIcon name={it.clay} /> <span className="mini:sr-only">{it.label}</span>
              {it.key === "review" && due > 0 && <span className="ml-auto grid h-[26px] min-w-[26px] place-items-center rounded-full bg-[#ffc914] px-1.5 text-[15px] leading-none text-[#23193f] mini:absolute mini:-top-0.5 mini:-right-1 mini:h-[22px] mini:min-w-[22px] mini:px-1 mini:text-[13px]">{due}<span className="sr-only"> due</span></span>}
            </Link>
          </Fragment>
        ))}
        <MoreMenu current={current} />
      </nav>
      <LearnerCard on={current === "profile"} />
    </SidePanel>
  );
}

/** Bottom of the sidebar: the learner and their course, opening Profile. Guests also get an invitation to save their progress. */
function LearnerCard({ on }: { on: boolean }) {
  const { name, signedIn, pending } = useAccount();
  const { meta } = useActiveCourse();
  const { mini } = useSidebar();
  return (
    <div className={cx("mt-auto grid gap-2.5", pending && !signedIn && "invisible")}>
      {!signedIn && <Link href="/sign-up" className={cx("rounded-[16px] px-2 py-2.5 text-center font-bold text-[#ffffff] underline underline-offset-4 hover:bg-side-deep mini:hidden", sideFocus)}>Create a free account</Link>}
      <Link href="/profile" aria-current={on ? "page" : undefined} title={mini ? "Profile" : undefined} className={cx("flex min-h-16 items-center gap-3 rounded-[18px] px-3 py-2 transition-colors mini:min-h-13 mini:justify-center mini:p-0", sideFocus, on ? sideOn : "bg-side-deep text-[#ffffff]")}>
        <span aria-hidden="true" className="grid size-[42px] shrink-0 place-items-center rounded-full bg-[#ece6ff] font-display text-xl leading-none text-[#4a24a6]">{(name || "Guest").charAt(0).toUpperCase()}</span>
        <span className="min-w-0 flex-1 leading-tight mini:sr-only">
          <span className="block truncate text-lg leading-tight font-bold">{name || "Guest"}</span>
          <span className="block truncate text-[15px]">{meta.language}, {meta.level}</span>
        </span>
        <Icon name="chevron" size={20} strokeWidth={2.5} className="shrink-0 mini:hidden" />
      </Link>
    </div>
  );
}

/** Phone top bar: the name, a streak flame and today's minutes, and your avatar. On a narrow phone the two counts lose their boxes. */
function PhoneTop() {
  const { today } = useCourse();
  const pill = "inline-flex h-11 items-center gap-1.5 rounded-2xl border-2 border-line bg-surface pr-3 pl-1.5 font-display text-lg font-extrabold tracking-[0.04em] max-[379px]:gap-0.5 max-[379px]:border-0 max-[379px]:bg-transparent max-[379px]:px-0 max-[379px]:text-[16px] max-[379px]:tracking-normal";
  return (
    <header className={cx(pageClass, "flex items-center justify-between gap-2 pt-[calc(var(--safe-top)+0.75rem)]")}>
      <Link href="/course" className="flex min-h-11 items-center whitespace-nowrap">
        <span className="font-display text-xl text-accent-ink min-[430px]:text-2xl">Voquilo</span>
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
      <LiveCast kind={kind} mood={mood} className="w-20 shrink-0 sm:w-24" />
      <div className="relative mb-3 rounded-[22px] border-2 border-line px-5 py-3 font-display text-xl leading-snug text-balance sm:text-2xl" style={{ background: tone }}>
        {say}
        <span aria-hidden="true" className="absolute bottom-4 -left-2.5 size-4 rotate-45 border-b-2 border-l-2 border-line" style={{ background: tone }} />
      </div>
    </div>
  );
}

/** Slides its content over to the next or previous one when `id` changes, in a transition marked "turn-next" or "turn-prev" (see globals.css). Any other change is instant. */
export function Turn({ id, children }: { id: string | number; children: ReactNode }) {
  const way = { "turn-next": "turn-next", "turn-prev": "turn-prev", default: "none" };
  return <ViewTransition key={id} enter={way} exit={way} default="none">{children}</ViewTransition>;
}

/** A Stage's picture: one under /cast, without its ending ("momo-ready"), or a wide scene of its own. */
export type StageArt = string | { src: string; w: number; h: number };

/**
 * The panel beside a page's one task: the page's title and a big character. A strip above the task on a
 * phone; on a computer it stays in view while the task scrolls. The picture gives way first in a short window.
 */
export function Stage({ art, top, children }: { art: StageArt; /** Controls across the top, over the words and the picture. */ top?: ReactNode; children: ReactNode }) {
  const scene = typeof art === "string" ? null : art;
  return (
    <section className="overflow-hidden border-b-2 border-line bg-bg px-5 pt-5 md:px-8 lg:border-b-0 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[42%] lg:shrink-0 lg:flex-col lg:px-10 lg:pt-12 short:lg:pt-8">
      {top && <div className="mb-4 lg:mb-8 lg:-mt-4 short:lg:mt-0 short:lg:mb-5">{top}</div>}
      <div className="flex items-end gap-3 lg:min-h-0 lg:flex-1 lg:flex-col lg:items-stretch lg:justify-between lg:gap-5">
        <div className="min-w-0 flex-1 self-center pb-5 lg:flex-none lg:self-auto lg:pb-0">{children}</div>
        <Turn id={scene?.src ?? String(art)}>
          <Image src={scene?.src ?? `/cast/${String(art)}.webp`} alt="" aria-hidden="true" width={scene?.w ?? 512} height={scene?.h ?? 512} unoptimized loading="eager" draggable={false} className={cx("cut-feet h-auto shrink-0 select-none lg:h-auto lg:max-h-[400px] lg:min-h-0 lg:flex-1 lg:object-contain lg:object-bottom", scene ? "w-40 sm:w-56 lg:-mx-6 lg:w-[calc(100%+3rem)]" : "w-28 sm:w-36 lg:w-full")} />
        </Turn>
      </div>
    </section>
  );
}

/** A round arrow button, for going from one unit to the next. */
export const roundButton = "grid size-12 shrink-0 place-items-center rounded-full bg-primary-soft text-accent-ink transition-colors hover:bg-surface-2 disabled:opacity-45";

/** Widths for picture buttons two to a row, in fifths of it: a wide one and a narrow one, the other way round on every second row. */
export const spans = ["col-span-3", "col-span-2", "col-span-2", "col-span-3"];

/** A purple box to press, in a grid of five columns. Its picture runs off the bottom right corner. */
export function PictureButton({ span, picture, title, blurb, tag, disabled, onClick }: { /** One of `spans`, or "col-span-5". */ span: string; picture: string; title: string; blurb: string; /** A few words at the bottom left, on a wide box's free side. */ tag?: ReactNode; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={cx("relative flex min-h-44 flex-col items-start overflow-hidden rounded-[20px] bg-[#6a3fd8] p-3.5 text-left text-[#ffffff] [--ledge:#4a24a6] transition-[translate,box-shadow] duration-fast active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0 sm:p-4 lg:min-h-0", span, ledge)}>
      <Image src={picture} alt="" width={480} height={400} unoptimized loading="eager" draggable={false} className="pointer-events-none absolute -right-2 -bottom-4 h-[66%] w-auto max-w-none select-none" />
      <span className="relative block font-display text-lg leading-tight sm:text-xl">{title}</span>
      {/* A narrow box in a narrow window has no room for this above the picture. */}
      <span className={cx("relative mt-0.5 block text-[15px] leading-snug", span === "col-span-2" && "max-sm:sr-only lg:max-xl:sr-only max-w-full short:truncate")}>{blurb}</span>
      {tag && <span className="relative mt-auto rounded-full bg-[#4a24a6] px-2.5 py-0.5 text-sm font-bold">{tag}</span>}
    </button>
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

/** A page built around one task: a Stage, and the task beside it. `fill` stretches the task to the window's height. `fixed` keeps the
 * page exactly as tall as the window on a computer: a task that doesn't fit scrolls in its own column. */
export function StagePage({ current, stage, children, fill, fixed }: { current: NavKey; stage: ReactNode; children: ReactNode; fill?: boolean; fixed?: boolean }) {
  return (
    <div className={cx("min-h-dvh lg:flex", fixed && "lg:h-dvh lg:overflow-hidden")}>
      <Sidebar current={current} />
      <div className={cx("flex min-h-dvh min-w-0 flex-1 flex-col", fixed && "lg:h-dvh")}>
        <div className="pb-3 lg:hidden"><PhoneTop /></div>
        <main className={cx("flex flex-1 flex-col lg:flex-row", fixed && "lg:min-h-0")}>
          {stage}
          <div className={cx("flex min-w-0 flex-1 flex-col px-5 py-6 md:px-8 lg:px-10 xl:px-12", fixed ? "lg:overflow-y-auto lg:pt-5 lg:pb-2" : "lg:py-8")}>
            <div className={cx("mx-auto w-full max-w-[640px]", fill ? "flex flex-1 flex-col" : "my-auto")}>{children}</div>
          </div>
        </main>
        <TabBar current={current} />
      </div>
    </div>
  );
}

/** An app page: left sidebar (desktop), content column, phone header and tab bar. `side` replaces the main sidebar with the page's own. */
export function AppPage({ current, children, wide, side }: { current: NavKey; children: ReactNode; wide?: boolean; side?: ReactNode }) {
  return (
    <div className="min-h-dvh lg:flex">
      {side ?? <Sidebar current={current} />}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="lg:hidden"><PhoneTop /></div>
        <div className="flex flex-1 justify-center px-5 pt-6 pb-10 md:px-8 lg:pt-8 xl:px-10">
          <main className="min-w-0 w-full" style={{ maxWidth: wide ? 1000 : 600 }}>{children}</main>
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

/** Normal and slow audio for a phrase. */
/** `icons`: just the icons, where space is short. */
/** `locale`: a language other than the course's, read in Maya's voice. */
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
