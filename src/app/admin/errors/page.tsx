import type { Metadata } from "next";
import { Suspense } from "react";
import { ResolveError } from "@/components/admin/ResolveError";
import { requireAdmin } from "@/lib/admin/access";
import { pool } from "@/lib/db";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Errors" };

export default function ErrorsPage() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Errors />
    </Suspense>
  );
}

type Row = { fingerprint: string; kind: "server" | "client"; message: string; where: string; routeType: string | null; digest: string | null; stack: string | null; lastPath: string | null; count: number; firstAt: Date; lastAt: Date; resolvedAt: Date | null };
const when = (d: Date) => d.toISOString().slice(0, 16).replace("T", " ");
const TYPE: Record<string, string> = { render: "page", route: "API", action: "server action", proxy: "proxy" };

function Item({ e }: { e: Row }) {
  return (
    <li className={cx("rounded-2xl border-2 bg-surface p-4", e.resolvedAt ? "border-line opacity-70" : e.kind === "server" ? "border-warning" : "border-line")}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-bold">
            <span className={cx("mr-2 rounded-full px-2 py-0.5 text-xs font-bold uppercase", e.kind === "server" ? "bg-warning-soft text-ink" : "bg-surface-2 text-ink-muted")}>
              {e.kind === "server" ? `Server · ${TYPE[e.routeType ?? ""] ?? "server"}` : "Browser"}
            </span>
            <span className="break-words">{e.message}</span>
          </p>
          <p className="mt-1 text-sm text-ink-muted"><code>{e.where}</code>{e.lastPath && e.lastPath !== e.where ? <> · last at <code>{e.lastPath}</code></> : null}{e.digest ? <> · digest <code>{e.digest}</code></> : null}</p>
          {e.stack && (
            <details className="mt-2">
              <summary className="cursor-pointer text-sm text-ink-muted">Stack trace</summary>
              <pre className="mt-2 max-h-64 overflow-auto rounded-xl bg-surface-2 p-3 text-xs">{e.stack}</pre>
            </details>
          )}
        </div>
        <div className="grid justify-items-end gap-2 text-right text-sm text-ink-muted tabular-nums">
          <p><strong className="text-ink">{e.count.toLocaleString("en-US")}×</strong><br />first {when(e.firstAt)}<br />last {when(e.lastAt)} UTC</p>
          {!e.resolvedAt && <ResolveError fingerprint={e.fingerprint} />}
        </div>
      </div>
    </li>
  );
}

async function Errors() {
  await requireAdmin();
  let rows: Row[];
  try {
    rows = (await pool.query<Row>(`select * from "appError" where "resolvedAt" is null or "lastAt" > now() - interval '14 days' order by ("resolvedAt" is null) desc, "lastAt" desc limit 200`)).rows;
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">The error log isn’t set up yet ({(e as Error).message}). Run <code>npm run db:migrate</code>.</p>;
  }
  const open = rows.filter((r) => !r.resolvedAt);
  const fixed = rows.filter((r) => r.resolvedAt);
  const server = open.filter((r) => r.kind === "server");

  return (
    <>
      <header>
        <h1 className="font-display text-3xl">Errors</h1>
        <p className="mt-1 text-ink-muted">Crashes on the server and in learners’ browsers, grouped so each bug shows once with a count. Marked fixed ones come back if they happen again. AI provider failures are under AI &amp; costs.</p>
      </header>

      <section className="mt-6">
        <h2 className="font-display text-xl">Open ({open.length}{server.length ? `, ${server.length} on the server` : ""})</h2>
        {open.length === 0 ? (
          <p className="mt-3 rounded-2xl border-2 border-line bg-surface p-4"><span className="font-bold text-success">✓ No open errors.</span></p>
        ) : <ul className="mt-3 grid gap-3">{open.map((e) => <Item key={e.fingerprint} e={e} />)}</ul>}
      </section>

      {fixed.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl">Marked fixed (last 14 days)</h2>
          <ul className="mt-3 grid gap-3">{fixed.map((e) => <Item key={e.fingerprint} e={e} />)}</ul>
        </section>
      )}
    </>
  );
}
