"use client";

import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { panel } from "../ui";

export function Row({ label, hint, children, stack }: { label: string; hint?: string; children: ReactNode; stack?: boolean }) {
  return (
    <div className={cx("flex gap-4 border-t border-rule py-4 first:border-t-0 first:pt-0 last:pb-0", stack ? "flex-col" : "flex-wrap items-center justify-between")}>
      <div className="min-w-0 flex-1" style={{ minWidth: 200 }}>
        <p className="text-lg">{label}</p>
        {hint && <p className="text-ink-muted">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

export function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className={cx("relative shrink-0 rounded-full transition-colors disabled:opacity-60", on ? "bg-primary" : "bg-control")} style={{ width: 56, height: 32 }}>
      <span className="absolute top-1 rounded-full bg-surface transition-[left]" style={{ left: on ? 32 : 4, width: 24, height: 24 }} />
    </button>
  );
}

export function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-full bg-surface-2 p-1">
      {options.map((o) => (
        <button key={String(o.v)} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)} className={cx("h-10 rounded-full px-4 transition-colors", value === o.v ? "bg-surface text-ink shadow-sm ring-1 ring-line" : "text-ink-muted hover:text-ink")}>{o.l}</button>
      ))}
    </div>
  );
}

/** A wrapped row of pill buttons: pick one. Replaces dropdowns, so every option is visible at a glance. */
export function Chips<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex w-full flex-wrap gap-2">
      {options.map((o) => (
        <button key={String(o.v)} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)} className={cx("h-11 rounded-full border-2 px-5 font-bold transition-colors duration-fast", value === o.v ? "border-primary bg-primary text-on-primary" : "border-line bg-surface text-ink-muted hover:bg-surface-2 hover:text-ink")}>{o.l}</button>
      ))}
    </div>
  );
}

/** One settings page's card: a heading and its rows. */
export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section className={panel} aria-labelledby={`h-${id}`}>
      <h2 id={`h-${id}`} className={cx("font-display text-2xl", intro ? "mb-1" : "mb-4")}>{title}</h2>
      {intro && <p className="mb-4 text-ink-muted">{intro}</p>}
      {children}
    </section>
  );
}
