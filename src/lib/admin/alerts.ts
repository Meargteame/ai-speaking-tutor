import { pool } from "@/lib/db";
import { LIMITS } from "@/lib/usage";
import { loadSettings, settings } from "@/lib/settings";
import { adminEmails } from "./access";
import { DEFAULT_THRESHOLDS, evaluateAlerts, type Firing, type Metrics, type Thresholds } from "./alertRules";

/*
 * Runs the alert rules against live numbers and keeps "adminAlert" in step:
 * a new problem opens an alert (and emails the admins), a problem that is still
 * there updates it, a problem that has gone resolves it. Runs from the cron
 * endpoint and, at most every 5 minutes, when an admin opens the console.
 */

export type Alert = { id: number; key: string; level: Firing["level"]; title: string; detail: string; firstAt: Date; lastAt: Date; resolvedAt: Date | null };

export const thresholds = (): Thresholds => ({ ...DEFAULT_THRESHOLDS, dailyBudgetUsd: settings().dailyBudgetUsd });

/** Offline jobs (drafting course content) are slow on purpose: left out of the reply-speed alert, still counted in spend. */
const OFFLINE = `'content_draft'`;

async function metrics(): Promise<Metrics> {
  const L = LIMITS();
  const [spend, hour, prov, lim] = await Promise.all([
    pool.query<{ v: number }>(`select coalesce(sum("costUsd"), 0)::float v from "aiCall" where "at" >= current_date`),
    pool.query<{ calls: number; failed: number; p90: number | null }>(`select count(*)::int calls, (count(*) filter (where not "ok"))::int failed,
        (percentile_cont(0.9) within group (order by "ms") filter (where "ok" and "feature" not in (${OFFLINE})))::float p90 from "aiCall"
        where "at" > now() - interval '1 hour' and "provider" <> 'speech'`), // our own speech server has its own alert, from the next query
    pool.query<{ provider: string; calls: number; failed: number; last_error: string | null }>(`select "provider", count(*)::int calls, (count(*) filter (where not "ok"))::int failed,
        (array_agg("error" order by "at" desc) filter (where not "ok"))[1] last_error from "aiCall" where "at" > now() - interval '30 minutes' group by 1`),
    pool.query<{ n: number }>(`select count(*)::int n from "aiUsage" a where a."day" = current_date and a."subject" not like '%|speech' and a."calls" >= case
        when a."subject" like 'g:%' then $1::int
        when exists (select 1 from "entitlement" e where 'u:' || e."userId" = a."subject" and (e."until" is null or e."until" > now())) then $3::int
        else $2::int end`, [L.guest, L.free, L.premium]),
  ]);
  return {
    spendToday: spend.rows[0].v,
    hour: { calls: hour.rows[0].calls, failed: hour.rows[0].failed, p90Ms: hour.rows[0].p90 },
    providers: prov.rows.map((r) => ({ provider: r.provider, calls: r.calls, failed: r.failed, lastError: r.last_error })),
    atLimit: lim.rows[0].n,
    errors: await pool.query<{ fresh: number; active: number; latest: string | null }>(`select (count(*) filter (where "firstAt" > now() - interval '1 hour'))::int fresh,
        count(*)::int active, (array_agg("message" order by "firstAt" desc))[1] latest
      from "appError" where "kind" = 'server' and "lastAt" > now() - interval '1 hour' and "resolvedAt" is null`)
      .then((r) => ({ newLastHour: r.rows[0].fresh, activeLastHour: r.rows[0].active, latest: r.rows[0].latest?.slice(0, 120) ?? null }))
      .catch(() => undefined), // table not created yet
  };
}

/** Email the admins about newly opened (or worsened) alerts. Needs RESEND_API_KEY; otherwise alerts show in the console only. */
async function notify(alerts: Firing[]) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.ALERT_EMAILS ? process.env.ALERT_EMAILS.split(",").map((s) => s.trim()).filter(Boolean) : await adminEmails();
  if (!key || !to.length || !alerts.length) return false;
  const worst = alerts.some((a) => a.level === "critical") ? "🔴" : "🟠";
  const base = process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ALERT_FROM || "Voquilo alerts <onboarding@resend.dev>",
      to,
      subject: `${worst} Voquilo: ${alerts.length === 1 ? alerts[0].title : `${alerts.length} new alerts`}`,
      text: [...alerts.map((a) => `${a.level.toUpperCase()}: ${a.title}\n${a.detail}`), base ? `Open the console: ${base}/admin/alerts` : ""].filter(Boolean).join("\n\n"),
    }),
  }).catch(() => null);
  return !!res?.ok;
}

let lastRun = 0;

/** Check the rules now and update the stored alerts. Returns what is open afterwards. */
export async function runAlertChecks(opts: { force?: boolean } = {}): Promise<{ ran: boolean; open: number; opened: number; resolved: number; emailed: boolean }> {
  if (!opts.force && Date.now() - lastRun < 5 * 60_000) {
    const { rows } = await pool.query<{ n: number }>(`select count(*)::int n from "adminAlert" where "resolvedAt" is null`);
    return { ran: false, open: rows[0].n, opened: 0, resolved: 0, emailed: false };
  }
  lastRun = Date.now();
  await loadSettings();
  const firing = evaluateAlerts(await metrics(), thresholds());
  const c = await pool.connect();
  const fresh: Firing[] = [];
  let opened = 0, resolved = 0;
  try {
    await c.query("begin");
    const open = (await c.query<{ id: number; key: string; level: string; notifiedLevel: string | null }>(`select "id","key","level","notifiedLevel" from "adminAlert" where "resolvedAt" is null for update`)).rows;
    for (const f of firing) {
      const cur = open.find((o) => o.key === f.key);
      if (!cur) {
        await c.query(`insert into "adminAlert" ("key","level","title","detail") values ($1,$2,$3,$4)`, [f.key, f.level, f.title, f.detail]);
        fresh.push(f);
        opened++;
      } else {
        await c.query(`update "adminAlert" set "level" = $2, "title" = $3, "detail" = $4, "lastAt" = now() where "id" = $1`, [cur.id, f.level, f.title, f.detail]);
        if (f.level === "critical" && cur.notifiedLevel !== "critical") fresh.push(f); // got worse: tell them again
      }
    }
    for (const o of open) if (!firing.some((f) => f.key === o.key)) {
      await c.query(`update "adminAlert" set "resolvedAt" = now() where "id" = $1`, [o.id]);
      resolved++;
    }
    await c.query("commit");
  } catch (e) {
    await c.query("rollback").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
  const emailed = await notify(fresh);
  if (emailed) await pool.query(`update "adminAlert" set "notifiedLevel" = "level" where "resolvedAt" is null and "key" = any($1)`, [fresh.map((f) => f.key)]);
  return { ran: true, open: firing.length, opened, resolved, emailed };
}

export async function listAlerts(): Promise<{ open: Alert[]; recent: Alert[] }> {
  const { rows } = await pool.query<Alert>(`select "id","key","level","title","detail","firstAt","lastAt","resolvedAt" from "adminAlert"
    where "resolvedAt" is null or "resolvedAt" > now() - interval '14 days' order by ("resolvedAt" is null) desc, "lastAt" desc limit 100`);
  return { open: rows.filter((r) => !r.resolvedAt), recent: rows.filter((r) => r.resolvedAt) };
}

/** Open alert count for the sidebar; never throws (0 if the table isn't there). Also triggers a throttled check. */
export async function openAlertCount(): Promise<number> {
  try {
    return (await runAlertChecks()).open;
  } catch {
    return 0;
  }
}
