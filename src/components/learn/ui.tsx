"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { learner } from "@/lib/mock/data";
import { AppHeader, TabBar, pageClass, type NavKey } from "@/components/layout/AppNav";
import { Buddy } from "@/components/buddy/Buddy";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { speak } from "@/lib/speak";

export const panel = "rounded-[28px] border border-line bg-surface p-6";

const sideItems: { key?: NavKey; href: string; clay?: ClayIconName; label: string }[] = [
  { key: "learn", href: "/course", clay: "target", label: "Learn" },
  { key: "review", href: "/review", clay: "book", label: "Review" },
  { key: "talk", href: "/conversation", clay: "chat", label: "Talk" },
  { key: "progress", href: "/progress", clay: "chart", label: "Progress" },
  { href: "/paywall", clay: "key", label: "Plans" },
  { key: "profile", href: "/profile", label: "Profile" },
];

/** The learner's avatar: a soft peach disc with their initial. */
export function Avatar({ size = 36 }: { size?: number }) {
  return (
    <span aria-hidden="true" className="grid shrink-0 place-items-center rounded-full font-display text-ink" style={{ width: size, height: size, fontSize: size * 0.45, background: "linear-gradient(150deg, var(--color-pastel-peach), var(--color-pastel-peach-2))", boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.08)" }}>
      {learner.name.charAt(0)}
    </span>
  );
}

const itemClass = (on: boolean) => cx("flex h-14 w-full items-center gap-3 rounded-xl border px-3 text-left text-[14px] uppercase tracking-[0.06em] transition-colors", on ? "border-primary bg-primary-soft text-accent-ink" : "border-transparent text-ink-muted hover:bg-surface-2");

/** "More": a small menu with Settings and the other rarely used places. */
function MoreMenu({ current }: { current: NavKey }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);
  const row = "flex h-12 items-center gap-3 rounded-xl px-3 text-[14px] uppercase tracking-[0.06em] text-ink-muted hover:bg-surface-2 hover:text-ink";
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(!open)} className={itemClass(open || current === "settings")}>
        <span className="grid size-9 shrink-0 place-items-center rounded-full text-[#ffffff]" style={{ background: "#8b5cf6" }}><Icon name="menu" size={18} /></span> More
      </button>
      {open && (
        <div role="menu" className="absolute bottom-full left-0 z-30 mb-2 w-full rounded-2xl border border-line bg-surface p-2 shadow-float">
          <Link role="menuitem" href="/settings" className={row}><Icon name="settings" size={20} /> Settings</Link>
          <Link role="menuitem" href="/install" className={row}><Icon name="plus" size={20} /> Install the app</Link>
          <Link role="menuitem" href="/" className={row}><Icon name="back" size={20} /> Log out</Link>
        </div>
      )}
    </div>
  );
}

/** Desktop left sidebar: wordmark, the main places, Profile and More, and a small invitation to talk. */
function Sidebar({ current }: { current: NavKey }) {
  return (
    <aside aria-label="Main" className="sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line px-4 py-6 lg:flex" style={{ width: 240 }}>
      <Link href="/" className="mb-6 flex items-center gap-1.5 whitespace-nowrap px-2">
        <Buddy kind="maya" blink={false} className="w-10" />
        <span className="font-display text-2xl text-accent-ink">Talkly</span>
      </Link>
      <nav className="grid gap-1.5">
        {sideItems.map((it) => (
          <Link key={it.label} href={it.href} aria-current={it.key === current ? "page" : undefined} className={itemClass(it.key === current)}>
            {it.clay ? <ClayIcon name={it.clay} size={36} /> : <Avatar />} {it.label}
          </Link>
        ))}
        <MoreMenu current={current} />
      </nav>
      <Link href="/conversation" className="mt-auto flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 transition-colors hover:bg-surface-2">
        <Buddy kind="sunny" mood="grin" className="w-12 shrink-0" />
        <span className="text-[14px]"><span className="block">Just want to chat?</span><span className="text-accent-ink">Talk with Maya</span></span>
      </Link>
    </aside>
  );
}

/** An app page: left sidebar (desktop), content column, optional right rail, phone header and tab bar. */
export function AppPage({ current, children, rail, wide }: { current: NavKey; children: ReactNode; rail?: ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-dvh lg:flex">
      <Sidebar current={current} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="lg:hidden"><AppHeader current={current} /></div>
        <div className="flex flex-1 justify-center gap-8 px-5 pt-6 pb-10 lg:px-10 lg:pt-8">
          <main className="min-w-0 w-full" style={{ maxWidth: wide ? 1000 : 600 }}>{children}</main>
          {rail && <aside aria-label="Your day" className="sticky top-8 hidden shrink-0 self-start xl:block" style={{ width: 320 }}>{rail}</aside>}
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

/** Normal and slow audio for a phrase (browser voice). */
export function AudioButtons({ text, className }: { text: string; className?: string }) {
  const b = "inline-flex h-9 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-[14px] text-ink transition-colors duration-fast hover:bg-primary-soft";
  return (
    <span className={cx("inline-flex gap-2", className)}>
      <button type="button" onClick={() => speak(text)} className={b}>
        <Icon name="play" size={16} /> Listen
      </button>
      <button type="button" onClick={() => speak(text, true)} className={b}>
        <Icon name="speed" size={16} /> Slow
      </button>
    </span>
  );
}

/** Top bar for focused flows (lesson, checkpoint, onboarding): exit, title, progress. */
export function FlowBar({ exit, title, progress, right }: { exit: string; title: string; progress: number; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
      <div className={cx(pageClass, "flex h-16 items-center gap-4")}>
        <Link href={exit} aria-label="Leave and go back" className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-ink-muted ring-1 ring-line transition-colors hover:bg-surface-2">
          <Icon name="close" size={20} />
        </Link>
        <p className="hidden shrink-0 font-display text-lg sm:block">{title}</p>
        <div
          role="progressbar"
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-surface-2"
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-slow" style={{ width: `${Math.max(2, progress * 100)}%` }} />
        </div>
        {right}
      </div>
    </header>
  );
}

export function Chip({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "good" | "warn" | "blue" }) {
  const t = { plain: "bg-surface-2 text-ink-muted", good: "bg-success-soft text-success", warn: "bg-warning-soft text-warning", blue: "bg-primary-soft text-accent-ink" }[tone];
  return <span className={cx("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px]", t)}>{children}</span>;
}
