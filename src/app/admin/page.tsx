import type { Metadata } from "next";
import { Suspense } from "react";
import { RangePicker } from "@/components/admin/AdminNav";
import { BarChart, Kpi } from "@/components/admin/Charts";
import { rangeOf, requireAdmin } from "@/lib/admin/access";
import { getOverview, type DayPoint } from "@/lib/admin/overview";
import { listAlerts } from "@/lib/admin/alerts";
import Link from "next/link";

export const metadata: Metadata = { title: "Overview" };

type Props = { searchParams: Promise<{ range?: string | string[] }> };

export default function OverviewPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Overview searchParams={searchParams} />
    </Suspense>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}`;
const points = (xs: DayPoint[]) => xs.map((x) => ({ label: dayLabel(x.day), value: x.value }));

async function Overview({ searchParams }: Props) {
  await requireAdmin(); // the layout checks too, but pages load in parallel with it
  const range = await rangeOf((await searchParams).range);
  let o;
  try {
    o = await getOverview(range);
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Couldn’t load the numbers ({(e as Error).message}).</p>;
  }
  const { kpi, charts } = o;
  const open = await listAlerts().then((a) => a.open).catch(() => []);
  const per = `previous ${range} days`;
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Overview</h1>
          <p className="mt-1 text-ink-muted">Last {range} days, compared with the {per}. {kpi.accounts.toLocaleString("en-US")} accounts in total.</p>
        </div>
        <RangePicker value={range} />
      </header>

      {open.length > 0 && (
        <Link href="/admin/alerts" className="mt-6 block rounded-2xl border-2 border-warning bg-warning-soft p-4 hover:opacity-90">
          <p className="font-bold">⚠ {open.length} open alert{open.length === 1 ? "" : "s"}: {open.map((a) => a.title).join(" · ")}</p>
          <p className="text-sm text-ink-muted">See Alerts →</p>
        </Link>
      )}
      <section aria-label="Key numbers" className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Kpi label="New sign-ups" value={kpi.signups[0]} prev={kpi.signups[1]} />
        <Kpi label="Active learners" value={kpi.active[0]} prev={kpi.active[1]} hint="Signed-in learners who practised at least once" />
        <Kpi label="Practice minutes" value={kpi.minutes[0]} prev={kpi.minutes[1]} format="min" />
        <Kpi label="Premium learners" value={kpi.premium} hint={`${kpi.newPremium[0]} new in this period`} />
        <Kpi label="AI spend" value={kpi.spend[0]} prev={kpi.spend[1]} format="usd" invert />
        <Kpi label="AI spend per active learner" value={kpi.active[0] ? kpi.spend[0] / kpi.active[0] : null} prev={kpi.active[1] ? kpi.spend[1] / kpi.active[1] : null} format="usd" invert />
        <Kpi label="AI calls that failed" value={kpi.failRate[0]} prev={kpi.failRate[1]} format="pct" invert hint="Includes calls the backup provider then answered" />
        <Kpi label="Minutes per active learner" value={kpi.active[0] ? kpi.minutes[0] / kpi.active[0] : null} prev={kpi.active[1] ? kpi.minutes[1] / kpi.active[1] : null} format="min" />
      </section>

      <section aria-label="Trends" className="mt-6 grid gap-4 xl:grid-cols-2">
        <BarChart title="Active learners per day" data={points(charts.active)} />
        <BarChart title="Practice minutes per day" data={points(charts.minutes)} format="min" />
        <BarChart title="New sign-ups per day" data={points(charts.signups)} />
        <BarChart title="AI spend per day" data={points(charts.spend)} format="usd" note="Claude calls; Gemini counts once its price is set" />
      </section>
    </>
  );
}
