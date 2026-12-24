import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckNow } from "@/components/admin/CheckNow";
import { requireAdmin } from "@/lib/admin/access";
import { listAlerts, thresholds, type Alert } from "@/lib/admin/alerts";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Alerts" };

export default function AlertsPage() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Alerts />
    </Suspense>
  );
}

const when = (d: Date) => d.toISOString().slice(0, 16).replace("T", " ");
/** Length of time between two moments, in plain words. */
const span = (from: Date, to: Date) => {
  const m = Math.max(0, Math.round((to.getTime() - from.getTime()) / 60_000));
  return m < 60 ? `${m} min` : m < 48 * 60 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} days`;
};
const now = () => new Date();

function Item({ a, at }: { a: Alert; at: Date }) {
  const critical = a.level === "critical";
  return (
    <li className={cx("rounded-2xl border-2 bg-surface p-4", a.resolvedAt ? "border-line" : critical ? "border-warning" : "border-line")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-bold">
            <span className={cx("mr-2 rounded-full px-2 py-0.5 text-xs font-bold uppercase", a.resolvedAt ? "bg-surface-2 text-ink-muted" : critical ? "bg-warning text-on-primary" : "bg-warning-soft text-ink")}>
              {a.resolvedAt ? "Resolved" : critical ? "Critical" : "Warning"}
            </span>
            {a.title}
          </p>
          <p className="mt-1 text-ink-muted">{a.detail}</p>
        </div>
        <p className="text-right text-sm text-ink-muted tabular-nums">
          {a.resolvedAt ? <>Lasted {span(a.firstAt, a.resolvedAt)}<br />ended {when(a.resolvedAt)} UTC</> : <>Open for {span(a.firstAt, at)}<br />last seen {when(a.lastAt)} UTC</>}
        </p>
      </div>
    </li>
  );
}

async function Alerts() {
  await requireAdmin();
  let data;
  try {
    data = await listAlerts();
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Alerts aren’t set up yet ({(e as Error).message}). Run db/alerts.sql.</p>;
  }
  const t = thresholds();
  const at = now();
  const email = !!process.env.RESEND_API_KEY;
  const cron = !!process.env.CRON_SECRET;

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Alerts</h1>
          <p className="mt-1 text-ink-muted">Problems are found automatically and close themselves when they go away.</p>
        </div>
        <CheckNow />
      </header>

      <section className="mt-6">
        <h2 className="font-display text-xl">Open now</h2>
        {data.open.length === 0 ? (
          <p className="mt-3 rounded-2xl border-2 border-line bg-surface p-4"><span className="font-bold text-success">✓ All clear.</span> <span className="text-ink-muted">Nothing needs attention.</span></p>
        ) : <ul className="mt-3 grid gap-3">{data.open.map((a) => <Item key={a.id} a={a} at={at} />)}</ul>}
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl">Last 14 days</h2>
        {data.recent.length === 0 ? <p className="mt-3 text-ink-muted">No resolved alerts.</p> : <ul className="mt-3 grid gap-3">{data.recent.map((a) => <Item key={a.id} a={a} at={at} />)}</ul>}
      </section>

      <section className="mt-8 grid gap-4 xl:grid-cols-2">
        <div className="rounded-2xl border-2 border-line bg-surface p-5">
          <h2 className="font-display text-xl">What we watch</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            <li><strong>AI spend</strong>: warning at 80% of the ${t.dailyBudgetUsd.toFixed(2)} daily budget, critical over it (AI_DAILY_BUDGET_USD). AI calls pause for the rest of the day at the stop point set in Settings (200% of the budget unless changed).</li>
            <li><strong>Failing calls</strong>: warning at {t.failRateWarn}%, critical at {t.failRateCritical}% of the last hour’s calls (from {t.minCallsForRate} calls).</li>
            <li><strong>Slow replies</strong>: the slowest 10% take over {t.slowP90Ms / 1000}s in the last hour.</li>
            <li><strong>A provider down</strong>: every one of 3+ calls to Claude, Gemini or our speech server failed in the last 30 minutes.</li>
            <li><strong>Daily AI limit</strong>: {t.atLimitWarn}+ learners or guests used up today’s allowance.</li>
            <li><strong>Server errors</strong>: warning when a new one appears, critical at 10+ different ones in an hour (see Errors).</li>
          </ul>
        </div>
        <div className="rounded-2xl border-2 border-line bg-surface p-5">
          <h2 className="font-display text-xl">How you’re told</h2>
          <ul className="mt-3 grid gap-2 text-sm">
            <li><strong>In this console</strong>: always. The sidebar shows how many are open; checks run when an admin opens the console, at most every 5 minutes.</li>
            <li><strong>Email</strong>: {email ? "on. New and worsened alerts are emailed to ALERT_EMAILS (or the admins)." : "off. Add RESEND_API_KEY (from resend.com) to email new alerts to the admins."}</li>
            <li><strong>Scheduled checks</strong>: {cron ? "ready. Point a scheduler (e.g. Vercel Cron, every 10 minutes) at /api/admin/alerts with the CRON_SECRET." : "add CRON_SECRET, then point a scheduler at /api/admin/alerts."}</li>
          </ul>
        </div>
      </section>
    </>
  );
}
