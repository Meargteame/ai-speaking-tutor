import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Downloads } from "@/components/admin/Downloads";
import { RangePicker } from "@/components/admin/AdminNav";
import { BarChart, Kpi } from "@/components/admin/Charts";
import { fmt } from "@/lib/admin/format";
import { rangeOf, requireAdmin } from "@/lib/admin/access";
import { ERROR_KINDS, featureName, getAiReport } from "@/lib/admin/ai";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "AI & costs" };

type Search = { range?: string | string[]; feature?: string | string[]; provider?: string | string[]; kind?: string | string[]; epage?: string | string[] };
type Props = { searchParams: Promise<Search> };

export default function AiPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Ai searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => ((Array.isArray(v) ? v[0] : v) ?? "").slice(0, 60) || null;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}`;
const panel = "rounded-2xl border-2 border-line bg-surface";
const th = "px-3 py-2.5 text-left text-sm font-bold text-ink-muted whitespace-nowrap";
const td = "px-3 py-2.5 tabular-nums whitespace-nowrap";
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "—");

async function Ai({ searchParams }: Props) {
  await requireAdmin();
  const sp = await searchParams;
  const range = await rangeOf(sp.range);
  const filters = { feature: one(sp.feature), provider: one(sp.provider), kind: one(sp.kind) };
  if (filters.kind && !(ERROR_KINDS as readonly string[]).includes(filters.kind)) filters.kind = null;
  const epage = Math.max(1, Number(one(sp.epage)) || 1);
  const href = (over: Partial<typeof filters & { epage: number }>) => {
    const p = new URLSearchParams({ range: String(range) });
    const m = { ...filters, epage: 1, ...over };
    if (m.feature) p.set("feature", m.feature);
    if (m.provider) p.set("provider", m.provider);
    if (m.kind) p.set("kind", m.kind);
    if (m.epage > 1) p.set("epage", String(m.epage));
    return `/admin/ai?${p}`;
  };

  let r;
  try {
    r = await getAiReport(range, filters, epage);
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Couldn’t load the AI log ({(e as Error).message}).</p>;
  }
  const { kpi, days, features, providers, heavy, guests, errors, options } = r;
  const unpriced = features.reduce((n, f) => n + f.unpriced, 0);
  const totalCalls = providers.reduce((n, p) => n + p.calls, 0);
  const pts = (pick: (d: (typeof days)[number]) => number) => days.map((d) => ({ label: dayLabel(d.day), value: pick(d) }));
  const errPages = Math.max(1, Math.ceil(errors.total / 50));
  const scope = filters.feature ? featureName(filters.feature) : "All features";

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">AI & costs</h1>
          <p className="mt-1 text-ink-muted">Last {range} days vs the previous {range}. Every provider attempt is a call, so a Claude failure answered by Gemini counts twice.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Downloads items={[{ kind: "ai-calls", label: "Calls CSV", days: range }]} />
          <RangePicker value={range} />
        </div>
      </header>

      <nav aria-label="Feature" className="mt-6 flex flex-wrap gap-2">
        {[null, ...options.features].map((f) => (
          <Link key={f ?? "all"} href={href({ feature: f })} aria-current={f === filters.feature ? "true" : undefined}
            className={cx("rounded-full border-2 px-3.5 py-1.5 text-sm font-bold", f === filters.feature ? "border-primary bg-primary-soft text-accent-ink" : "border-line text-ink-muted hover:text-ink")}>
            {f ? featureName(f) : "All features"}
          </Link>
        ))}
      </nav>

      <section aria-label={`Key numbers: ${scope}`} className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Kpi label="Spend" value={kpi.spend[0]} prev={kpi.spend[1]} format="usd" invert hint={`About ${fmt((kpi.spend[0] / range) * 30, "usd")} a month at this rate`} />
        <Kpi label="AI calls" value={kpi.calls[0]} prev={kpi.calls[1]} />
        <Kpi label="Calls that failed" value={kpi.failRate[0]} prev={kpi.failRate[1]} format="pct" invert />
        <Kpi label="Answered by the backup" value={kpi.backupShare[0]} prev={kpi.backupShare[1]} format="pct" invert hint="Share of answers that came from the second provider" />
        <Kpi label="Average reply time" value={kpi.avgMs[0]} prev={kpi.avgMs[1]} format="sec" invert />
        <Kpi label="Slowest 10% take over" value={kpi.p90Ms[0]} prev={kpi.p90Ms[1]} format="sec" invert />
        <Kpi label="Cost per call" value={kpi.calls[0] ? kpi.spend[0] / kpi.calls[0] : null} prev={kpi.calls[1] ? kpi.spend[1] / kpi.calls[1] : null} format="usd" invert />
        <Kpi label="Tokens written" value={kpi.tokensOut} />
      </section>
      {unpriced > 0 && <p className="mt-3 text-sm text-ink-muted">{unpriced.toLocaleString("en-US")} successful calls have no price yet (Gemini). Set GEMINI_PRICE_IN and GEMINI_PRICE_OUT, in dollars per million tokens, to count them.</p>}

      <section aria-label={`Trends: ${scope}`} className="mt-4 grid gap-4 xl:grid-cols-2">
        <BarChart title={`Spend per day · ${scope}`} data={pts((d) => d.spend)} format="usd" />
        <BarChart title={`Calls per day · ${scope}`} data={pts((d) => d.calls)} />
        <BarChart title={`Failed calls per day · ${scope}`} data={pts((d) => d.failed)} />
        <BarChart title={`Slowest 10% reply time per day · ${scope}`} data={pts((d) => d.p90)} format="sec" />
      </section>

      <h2 className="mt-10 font-display text-2xl">By feature</h2>
      <div className={cx(panel, "mt-3 overflow-x-auto")}>
        <table className="w-full">
          <thead><tr className="border-b-2 border-line"><th className={th}>Feature</th><th className={th}>Calls</th><th className={th}>Failed</th><th className={th}>Avg time</th><th className={th}>Slowest 10%</th><th className={th}>Tokens in / out</th><th className={th}>Cost</th><th className={th}>Per call</th><th className={th}>Share of spend</th></tr></thead>
          <tbody>
            {features.length === 0 && <tr><td className={td} colSpan={9}>No AI calls in this period.</td></tr>}
            {features.map((f) => {
              const all = features.reduce((n, x) => n + x.cost, 0);
              return (
                <tr key={f.feature} className="border-b border-line last:border-0 hover:bg-surface-2">
                  <td className="px-3 py-2.5"><Link href={href({ feature: f.feature })} className="font-bold hover:underline">{featureName(f.feature)}</Link></td>
                  <td className={td}>{f.calls.toLocaleString("en-US")}</td>
                  <td className={td}>{f.failed ? `${f.failed} (${pct(f.failed, f.calls)})` : "0"}</td>
                  <td className={td}>{fmt(f.avg_ms, "sec")}</td><td className={td}>{fmt(f.p90_ms, "sec")}</td>
                  <td className={td}>{f.tokens_in.toLocaleString("en-US")} / {f.tokens_out.toLocaleString("en-US")}</td>
                  <td className={td}>{fmt(f.cost, "usd")}</td><td className={td}>{fmt(f.calls - f.failed ? f.cost / (f.calls - f.failed) : null, "usd")}</td>
                  <td className={td}>{all ? pct(f.cost, all) : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className={cx(panel, "overflow-x-auto p-5")}>
          <h2 className="font-display text-xl">Providers <span className="text-base font-normal text-ink-muted">· {scope}</span></h2>
          <table className="mt-3 w-full">
            <thead><tr className="border-b-2 border-line"><th className={th}>Provider</th><th className={th}>Calls</th><th className={th}>Share</th><th className={th}>Failed</th><th className={th}>Avg time</th><th className={th}>Cost</th></tr></thead>
            <tbody>
              {providers.length === 0 && <tr><td className={td} colSpan={6}>No calls.</td></tr>}
              {providers.map((p) => (
                <tr key={p.provider + p.model} className="border-b border-line last:border-0">
                  <td className="px-3 py-2.5"><span className="font-bold capitalize">{p.provider}</span> <span className="text-sm text-ink-muted">{p.model}</span></td>
                  <td className={td}>{p.calls.toLocaleString("en-US")}</td><td className={td}>{pct(p.calls, totalCalls)}</td>
                  <td className={td}>{p.failed ? `${p.failed} (${pct(p.failed, p.calls)})` : "0"}</td><td className={td}>{fmt(p.avg_ms, "sec")}</td><td className={td}>{fmt(p.cost, "usd")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={cx(panel, "overflow-x-auto p-5")}>
          <h2 className="font-display text-xl">Heaviest users</h2>
          <p className="text-sm text-ink-muted">AI calls in the last {range} days. Guests: {guests.calls.toLocaleString("en-US")} calls from {guests.subjects.toLocaleString("en-US")} devices.</p>
          <table className="mt-3 w-full">
            <thead><tr className="border-b-2 border-line"><th className={th}>Learner</th><th className={th}>Calls</th><th className={th}>Per day</th></tr></thead>
            <tbody>
              {heavy.length === 0 && <tr><td className={td} colSpan={3}>No signed-in AI use.</td></tr>}
              {heavy.map((h) => (
                <tr key={h.subject} className="border-b border-line last:border-0">
                  <td className="px-3 py-2.5">{h.userId ? <Link href={`/admin/learners/${encodeURIComponent(h.userId)}?range=${range}`} className="font-bold hover:underline">{h.name || h.email}</Link> : <span className="text-ink-muted">Deleted account</span>}{h.email && <p className="text-sm text-ink-muted">{h.email}</p>}</td>
                  <td className={td}>{h.calls.toLocaleString("en-US")}</td><td className={td}>{(h.calls / range).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <h2 className="mt-10 font-display text-2xl">Error log</h2>
      <form action="/admin/ai" className="mt-3 flex flex-wrap items-end gap-3">
        <input type="hidden" name="range" value={range} />
        {([["feature", "Feature", options.features, featureName], ["provider", "Provider", options.providers, (x: string) => x], ["kind", "Error type", [...ERROR_KINDS], (x: string) => x]] as const).map(([name, label, opts, show]) => (
          <label key={name} className="grid gap-1 text-sm text-ink-muted">
            {label}
            <select name={name} defaultValue={filters[name] ?? ""} className="rounded-xl border-2 border-line bg-surface px-3 py-2 text-ink">
              <option value="">All</option>
              {opts.map((o) => <option key={o} value={o}>{show(o)}</option>)}
            </select>
          </label>
        ))}
        <button className="rounded-xl bg-primary px-4 py-2 font-bold text-on-primary">Filter</button>
        {(filters.provider || filters.kind) && <Link href={href({ provider: null, kind: null })} className="self-center text-sm text-ink-muted underline">Clear</Link>}
      </form>
      <div className={cx(panel, "mt-3 overflow-x-auto")}>
        <table className="w-full">
          <thead><tr className="border-b-2 border-line"><th className={th}>When (UTC)</th><th className={th}>Feature</th><th className={th}>Provider</th><th className={th}>Error</th><th className={th}>After</th></tr></thead>
          <tbody>
            {errors.rows.length === 0 && <tr><td className={td} colSpan={5}>No errors in this period.</td></tr>}
            {errors.rows.map((e, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                <td className={td}>{e.at.toISOString().slice(0, 16).replace("T", " ")}</td><td className={td}>{featureName(e.feature)}</td>
                <td className={td}><span className="capitalize">{e.provider}</span> <span className="text-sm text-ink-muted">{e.model}</span></td>
                <td className="px-3 py-2.5">{e.error ?? ""}</td><td className={td}>{fmt(e.ms, "sec")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {errPages > 1 && (
        <nav aria-label="Error pages" className="mt-3 flex items-center justify-between text-sm">
          {epage > 1 ? <Link href={href({ epage: epage - 1 })} className="font-bold underline">← Newer</Link> : <span />}
          <span className="text-ink-muted">{errors.total.toLocaleString("en-US")} errors · page {epage} of {errPages}</span>
          {epage < errPages ? <Link href={href({ epage: epage + 1 })} className="font-bold underline">Older →</Link> : <span />}
        </nav>
      )}
    </>
  );
}
