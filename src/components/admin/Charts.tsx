"use client";

import { useState } from "react";
import { cx } from "@/lib/cx";
import { fmt, type Fmt } from "@/lib/admin/format";

/** A round axis maximum: 1, 2, 5 × 10ⁿ. */
function niceMax(v: number, f: Fmt) {
  if (v <= 0) return f === "usd" ? 0.01 : 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const top = [1, 2, 5, 10].map((m) => m * p).find((x) => x >= v) ?? 10 * p;
  return f === "usd" ? top : Math.max(1, top);
}

type Point = { label: string; value: number };

/**
 * One series over time as columns: ≤24px columns with 4px rounded tops, a hairline
 * grid, a value tooltip on hover/focus, and a table view underneath.
 */
export function BarChart({ title, note, data, format = "int", height = 168 }: { title: string; note?: string; data: Point[]; format?: Fmt; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)), format);
  const total = data.reduce((n, d) => n + d.value, 0);
  const ticks = [max, max / 2, 0];
  const show = (i: number) => i === 0 || i === data.length - 1 || i === Math.floor((data.length - 1) / 2);
  return (
    <figure className="rounded-2xl border-2 border-line bg-surface p-5">
      <figcaption className="flex items-baseline justify-between gap-3">
        <span className="font-bold">{title}</span>
        <span className="text-sm text-ink-muted tabular-nums">{fmt(total, format)} total</span>
      </figcaption>
      {note && <p className="mt-0.5 text-sm text-ink-muted">{note}</p>}
      <div className="relative mt-4 flex gap-2">
        <div className="flex flex-col justify-between pb-6 text-right text-xs text-ink-muted tabular-nums" style={{ height }} aria-hidden>
          {ticks.map((t) => <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-0">{fmt(t, format)}</span>)}
        </div>
        <div className="relative min-w-0 flex-1">
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col justify-between" style={{ height: height - 24 }} aria-hidden>
            {ticks.map((t) => <div key={t} className="h-px bg-line" />)}
          </div>
          <div className="relative flex items-end gap-[2px]" style={{ height: height - 24 }} onPointerLeave={() => setHover(null)}>
            {data.map((d, i) => (
              <button key={d.label + i} type="button" aria-label={`${d.label}: ${fmt(d.value, format)}`}
                onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                className="group flex h-full min-w-0 flex-1 cursor-default items-end justify-center outline-none">
                <span className={cx("block w-full max-w-6 rounded-t-[4px] bg-primary transition-opacity", hover !== null && hover !== i && "opacity-45", d.value > 0 && "min-h-[2px]", "group-focus-visible:ring-2 group-focus-visible:ring-ink")}
                  style={{ height: `${(d.value / max) * 100}%` }} />
              </button>
            ))}
            {hover !== null && data[hover] && (
              <div className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border-2 border-line bg-surface px-2.5 py-1.5 shadow-lg"
                style={{ left: `${((hover + 0.5) / data.length) * 100}%` }}>
                <p className="font-bold tabular-nums">{fmt(data[hover].value, format)}</p>
                <p className="text-xs text-ink-muted">{data[hover].label}</p>
              </div>
            )}
          </div>
          <div className="flex h-6 items-end text-xs text-ink-muted" aria-hidden>
            {data.map((d, i) => <span key={d.label + i} className="min-w-0 flex-1 overflow-visible whitespace-nowrap text-center">{show(i) ? d.label : ""}</span>)}
          </div>
        </div>
      </div>
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer text-ink-muted hover:text-ink">Table</summary>
        <table className="mt-2 w-full tabular-nums">
          <tbody>{data.map((d, i) => <tr key={d.label + i} className="border-b border-line last:border-0"><td className="py-1">{d.label}</td><td className="py-1 text-right">{fmt(d.value, format)}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** A headline number with its change against the previous period of the same length. */
export function Kpi({ label, value, prev, format = "int", hint, invert = false, text }: { label: string; value: number | null; prev?: number | null; format?: Fmt; hint?: string; invert?: boolean; text?: string }) {
  let change: { text: string; good: boolean | null } | null = null;
  if (prev !== undefined && value !== null && prev !== null) {
    if (prev === 0) change = value === 0 ? { text: "No change", good: null } : { text: "New this period", good: null };
    else {
      const pct = ((value - prev) / Math.abs(prev)) * 100;
      const up = pct > 0;
      change = Math.abs(pct) < 0.5 ? { text: "No change", good: null } : { text: `${up ? "▲ Up" : "▼ Down"} ${Math.abs(Math.round(pct))}% vs previous`, good: invert ? !up : up };
    }
  }
  return (
    <div className="rounded-2xl border-2 border-line bg-surface p-4">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 font-display text-3xl tabular-nums">{text ?? fmt(value, format)}</p>
      {change && <p className={cx("mt-1 text-sm", change.good === true ? "text-success" : change.good === false ? "text-warning" : "text-ink-muted")}>{change.text}</p>}
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </div>
  );
}
