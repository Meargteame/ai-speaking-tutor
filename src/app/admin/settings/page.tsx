import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { RangeChooser, SignOut /* , ThemeChooser: dark mode switched off */ } from "@/components/admin/SettingsControls";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { defaultRange, ownerEmails, requireAdmin } from "@/lib/admin/access";
import { aiPlan } from "@/lib/ai";
import { settingsReport } from "@/lib/settings";
import { getStatus, type Check } from "@/lib/admin/status";
import { pool } from "@/lib/db";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Settings />
    </Suspense>
  );
}

const panel = "rounded-2xl border-2 border-line bg-surface p-5";
const ACTIONS: Record<string, string> = { "premium.grant": "Gave or extended Premium", "premium.remove": "Removed Premium", "progress.reset": "Reset progress", "data.export": "Exported data", "account.delete": "Deleted account", "account.self_delete": "Learner deleted their own account", "error.resolve": "Marked an error fixed", "data.csv": "Downloaded a CSV", "settings.update": "Changed settings" };

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-4 last:border-0">
      <div><p className="font-bold">{label}</p>{hint && <p className="text-sm text-ink-muted">{hint}</p>}</div>
      {children}
    </div>
  );
}

function Status({ c }: { c: Check }) {
  const mark = c.ok === true ? "✓" : c.ok === false ? "✕" : "–";
  return (
    <li className="flex items-start gap-3 border-b border-line py-2.5 last:border-0">
      <span aria-hidden className={cx("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-sm font-bold", c.ok === true ? "bg-success text-on-primary" : c.ok === false ? "bg-warning text-on-primary" : "bg-surface-2 text-ink-muted")}>{mark}</span>
      <div className="min-w-0">
        <p className="font-bold">{c.label} <span className="sr-only">{c.ok === true ? "(working)" : c.ok === false ? "(problem)" : "(optional)"}</span></p>
        <p className="text-sm text-ink-muted">{c.detail}</p>
      </div>
    </li>
  );
}

async function Settings() {
  const me = await requireAdmin();
  const [range, status, cfg, log] = await Promise.all([
    defaultRange(),
    getStatus(),
    settingsReport(),
    pool.query<{ at: Date; adminEmail: string; action: string; targetUserId: string | null; targetEmail: string | null }>(
      `select "at","adminEmail","action","targetUserId","targetEmail" from "adminAction" order by "at" desc limit 15`).then((r) => r.rows).catch(() => null),
  ]);
  const problems = [...status.database, ...status.services].filter((c) => c.ok === false).length;

  return (
    <>
      <h1 className="font-display text-3xl">Settings</h1>
      <p className="mt-1 text-ink-muted">Your preferences, the app’s limits and AI settings, and a live check of everything the app and this console depend on.</p>

      <section className="mt-6 grid gap-4 xl:grid-cols-2">
        <div className={panel}>
          <h2 className="font-display text-xl">Preferences</h2>
          {/* Dark mode is switched off for now.
          <Row label="Theme" hint="Saved on this browser. “System” follows your device’s light or dark setting. The app uses the same choice.">
            <ThemeChooser />
          </Row>
          */}
          <Row label="Default time range" hint="What every page shows until you pick another range.">
            <RangeChooser value={range} />
          </Row>
        </div>
        <div className={panel}>
          <h2 className="font-display text-xl">Your account</h2>
          <Row label={me.name || "Admin"} hint={me.email}><SignOut /></Row>
          <Row label="Admin access" hint={ownerEmails().includes(me.email.toLowerCase()) ? "Owner (in ADMIN_EMAILS)." : "Added in App settings below."}>
            <span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-bold text-accent-ink">Admin</span>
          </Row>
        </div>
      </section>

      <section className={cx(panel, "mt-4")}>
        <h2 className="font-display text-xl">App settings</h2>
        <p className="mt-1 text-sm text-ink-muted">These apply to the live app for every learner. They override .env; a blank field falls back to it. Every change is in the admin log below.</p>
        <div className="mt-2">
          <SettingsForm values={cfg.values} source={cfg.source} owners={ownerEmails()} tableOk={cfg.tableOk} dev={aiPlan().dev} />
        </div>
      </section>

      <section className="mt-4">
        <h2 className="font-display text-2xl">System status</h2>
        <p className="mt-1 text-ink-muted">{problems === 0 ? "Everything required is connected." : `${problems} thing${problems === 1 ? " needs" : "s need"} attention.`} ✓ working · ✕ problem · – optional</p>
        <div className="mt-3 grid gap-4 xl:grid-cols-2">
          <div className={panel}><h3 className="font-bold">Database</h3><ul className="mt-2">{status.database.map((c) => <Status key={c.label} c={c} />)}</ul></div>
          <div className={panel}>
            <h3 className="font-bold">Services</h3><ul className="mt-2">{status.services.map((c) => <Status key={c.label} c={c} />)}</ul>
          </div>
        </div>
      </section>

      <section className={cx(panel, "mt-4 overflow-x-auto")}>
        <h2 className="font-display text-xl">Recent admin actions</h2>
        {log === null ? <p className="mt-2 text-ink-muted">The audit log table is missing; run db/admin.sql.</p> : log.length === 0 ? <p className="mt-2 text-ink-muted">No admin actions yet.</p> : (
          <table className="mt-3 w-full">
            <tbody>
              {log.map((a, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="whitespace-nowrap px-2 py-2 tabular-nums text-ink-muted">{a.at.toISOString().slice(0, 16).replace("T", " ")}</td>
                  <td className="px-2 py-2">{a.adminEmail}</td>
                  <td className="px-2 py-2 font-bold">{ACTIONS[a.action] ?? a.action}</td>
                  <td className="px-2 py-2">{a.targetUserId && a.action !== "account.delete" ? <Link href={`/admin/learners/${encodeURIComponent(a.targetUserId)}`} className="underline">{a.targetEmail}</Link> : a.targetEmail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
