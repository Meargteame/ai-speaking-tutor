"use server";

import { COURSES, DEFAULT_COURSE } from "@/lib/course";
import { areaFor, COURSE_AREAS, progressArea } from "@/lib/learnerAreas";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { pool } from "@/lib/db";
import { RANGE_COOKIE, ownerEmails, requireAdmin } from "@/lib/admin/access";
import { loadSettings, settingsReport } from "@/lib/settings";
import { SETTINGS, SETTING_LABELS, parseSetting, type SettingKey } from "@/lib/settingsRules";
import { runAlertChecks } from "@/lib/admin/alerts";
import { deleteAccountData } from "@/lib/accountData";

/*
 * Things an admin can do to a learner. Every action checks the admin again on
 * the server, runs in one transaction, and writes a row to "adminAction".
 */

export type ActionState = { ok: boolean; message: string } | null;

/** Empty values for each synced area, so a reset wins over older copies on the learner's devices. */
const EMPTY_COURSE_AREA: Record<(typeof COURSE_AREAS)[number], unknown> = {
  sounds: { words: {}, sessions: 0, ear: {}, passed: {}, daily: {}, diagnosed: false },
  stories: {},
  checkpoints: {},
  talk: [],
  translations: [],
};
/** Every course's areas (and another course's progress, which "{}" empties), plus what the tutor remembers. */
const EMPTY_AREAS: Record<string, unknown> = {
  ...Object.fromEntries(COURSES.flatMap(({ meta: { id } }) => [
    ...COURSE_AREAS.map((a) => [areaFor(a, id), EMPTY_COURSE_AREA[a]] as const),
    ...(id === DEFAULT_COURSE ? [] : [[progressArea(id), {}] as const]),
  ])),
  memory: [],
};

async function target(id: string) {
  const { rows } = await pool.query<{ id: string; email: string }>('select "id", "email" from "user" where "id" = $1', [id]);
  return rows[0] ?? null;
}

async function withLog(admin: string, action: string, who: { id: string; email: string }, detail: Record<string, unknown>, work: (q: (sql: string, args?: unknown[]) => Promise<unknown>) => Promise<void>) {
  const c = await pool.connect();
  try {
    await c.query("begin");
    await work((sql, args) => c.query(sql, args));
    await c.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)', [admin, action, who.id, who.email, JSON.stringify(detail)]);
    await c.query("commit");
  } catch (e) {
    await c.query("rollback").catch(() => {});
    throw e;
  } finally {
    c.release();
  }
}

const field = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function grantPremium(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const who = await target(field(f, "userId"));
  if (!who) return { ok: false, message: "That learner no longer exists." };
  const plan = field(f, "plan") || "manual";
  if (!/^[a-z0-9_-]{1,30}$/i.test(plan)) return { ok: false, message: "Plan names use letters, numbers, - and _ only." };
  const days = field(f, "days");
  const forever = days === "forever";
  const n = Number(days);
  if (!forever && !(Number.isInteger(n) && n >= 1 && n <= 3650)) return { ok: false, message: "Choose how long Premium should last." };
  try {
    await withLog(me.email, "premium.grant", who, { plan, days: forever ? "forever" : n }, async (q) => {
      // Extending stacks on top of time already left; "forever" clears the end date.
      await q(`insert into "entitlement" ("userId","plan","until") values ($1, $2, ${forever ? "null" : `now() + make_interval(days => $3)`})
        on conflict ("userId") do update set "plan" = excluded."plan",
          "until" = ${forever ? "null" : `case when "entitlement"."until" is null then null else greatest("entitlement"."until", now()) + make_interval(days => $3) end`}`,
        forever ? [who.id, plan] : [who.id, plan, n]);
    });
  } catch (e) {
    return { ok: false, message: `Couldn’t save: ${(e as Error).message}` };
  }
  revalidatePath(`/admin/learners/${who.id}`);
  return { ok: true, message: forever ? "Premium granted with no end date." : `Premium extended by ${n} days.` };
}

export async function removePremium(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const who = await target(field(f, "userId"));
  if (!who) return { ok: false, message: "That learner no longer exists." };
  try {
    await withLog(me.email, "premium.remove", who, {}, async (q) => { await q('delete from "entitlement" where "userId" = $1', [who.id]); });
  } catch (e) {
    return { ok: false, message: `Couldn’t remove: ${(e as Error).message}` };
  }
  revalidatePath(`/admin/learners/${who.id}`);
  return { ok: true, message: "Premium removed." };
}

export async function resetProgress(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const who = await target(field(f, "userId"));
  if (!who) return { ok: false, message: "That learner no longer exists." };
  if (field(f, "confirm").toLowerCase() !== who.email.toLowerCase()) return { ok: false, message: "Type the learner’s email to confirm." };
  const now = Date.now();
  try {
    await withLog(me.email, "progress.reset", who, {}, async (q) => {
      // Fresh, newer copies rather than deleted rows: the learner's devices see a newer server copy and take it.
      await q(`insert into "progress" ("userId","data","updatedAt") values ($1, $2, now())
        on conflict ("userId") do update set "data" = excluded."data", "updatedAt" = now()`, [who.id, JSON.stringify({ updatedAt: now, onboarded: true })]);
      for (const [ns, data] of Object.entries(EMPTY_AREAS)) {
        await q(`insert into "learnerData" ("userId","namespace","data","updatedAt") values ($1,$2,$3,$4)
          on conflict ("userId","namespace") do update set "data" = excluded."data", "updatedAt" = excluded."updatedAt"`, [who.id, ns, JSON.stringify(data), now]);
      }
    });
  } catch (e) {
    return { ok: false, message: `Couldn’t reset: ${(e as Error).message}` };
  }
  revalidatePath(`/admin/learners/${who.id}`);
  return { ok: true, message: "Progress reset. Their devices pick it up the next time the app opens." };
}

export async function deleteAccount(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const who = await target(field(f, "userId"));
  if (!who) return { ok: false, message: "That learner no longer exists." };
  if (who.email.toLowerCase() === me.email.toLowerCase()) return { ok: false, message: "You can’t delete your own account from here." };
  if (field(f, "confirm").toLowerCase() !== who.email.toLowerCase()) return { ok: false, message: "Type the learner’s email to confirm." };
  try {
    await withLog(me.email, "account.delete", who, {}, async (q) => {
      await deleteAccountData(q as Parameters<typeof deleteAccountData>[0], who); // progress, learner data, sessions, friends, premium… all go
    });
  } catch (e) {
    return { ok: false, message: `Couldn’t delete: ${(e as Error).message}` };
  }
  revalidatePath("/admin/learners");
  redirect("/admin/learners?deleted=1");
}

/** Save the default time range for the console (a cookie on this browser). */
export async function setDefaultRange(_: ActionState, f: FormData): Promise<ActionState> {
  await requireAdmin();
  const n = Number(f.get("range"));
  if (![7, 30, 90].includes(n)) return { ok: false, message: "Pick 7, 30 or 90 days." };
  (await cookies()).set(RANGE_COOKIE, String(n), { path: "/admin", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", httpOnly: true, secure: process.env.NODE_ENV === "production" });
  revalidatePath("/admin", "layout");
  return { ok: true, message: `Pages now open on the last ${n} days.` };
}

/** Run the alert checks right now (instead of waiting for the next scheduled run). */
export async function checkAlertsNow(): Promise<ActionState> {
  await requireAdmin();
  try {
    const r = await runAlertChecks({ force: true });
    revalidatePath("/admin", "layout");
    return { ok: true, message: `Checked. ${r.open} open${r.opened ? `, ${r.opened} new` : ""}${r.resolved ? `, ${r.resolved} resolved` : ""}${r.emailed ? ", email sent" : ""}.` };
  } catch (e) {
    return { ok: false, message: `Couldn’t check: ${(e as Error).message}` };
  }
}

/**
 * Save the console settings. A blank field removes the console value, so .env
 * (or the default) applies again. Only changed settings are written, each one
 * logged with its old and new value.
 */
export async function saveSettings(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const { values, source } = await settingsReport();
  const changes: { key: SettingKey; from: unknown; to: unknown }[] = [];
  const errors: string[] = [];
  for (const key of Object.keys(SETTINGS) as SettingKey[]) {
    if (!f.has(key)) continue;
    const parsed = parseSetting(key, f.get(key));
    if (parsed.error) { errors.push(`${SETTING_LABELS[key]}: ${parsed.error}`); continue; }
    let to = parsed.value;
    if (key === "extraAdmins" && Array.isArray(to)) {
      const owners = ownerEmails();
      to = to.filter((e: string) => !owners.includes(e));
      if (!(to as string[]).length) to = undefined;
    }
    const was = source[key] === "console" ? values[key] : undefined;
    if (JSON.stringify(to) !== JSON.stringify(was)) changes.push({ key, from: was ?? null, to: to ?? null });
  }
  if (errors.length) return { ok: false, message: errors.join(" ") };
  if (!changes.length) return { ok: true, message: "Nothing changed." };

  const c = await pool.connect();
  try {
    await c.query("begin");
    for (const ch of changes) {
      if (ch.to === null) await c.query(`delete from "appSetting" where "key" = $1`, [ch.key]);
      else await c.query(`insert into "appSetting" ("key","value","updatedBy") values ($1,$2,$3)
        on conflict ("key") do update set "value" = excluded."value", "updatedAt" = now(), "updatedBy" = excluded."updatedBy"`, [ch.key, JSON.stringify(ch.to), me.email]);
    }
    await c.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)', [me.email, "settings.update", null, null, JSON.stringify({ changes })]);
    await c.query("commit");
  } catch (e) {
    await c.query("rollback").catch(() => {});
    const missing = (e as { code?: string }).code === "42P01";
    return { ok: false, message: missing ? "The settings table is missing; run db/settings.sql." : `Couldn’t save: ${(e as Error).message}` };
  } finally {
    c.release();
  }
  await loadSettings(true);
  revalidatePath("/admin", "layout");
  return { ok: true, message: `Saved ${changes.map((ch) => SETTING_LABELS[ch.key]).join(", ")}. Other servers pick it up within 15 seconds.` };
}

/** Mark an error as fixed. It re-opens by itself if it happens again. */
export async function resolveError(_: ActionState, f: FormData): Promise<ActionState> {
  const me = await requireAdmin();
  const id = field(f, "fingerprint");
  const { rowCount } = await pool.query(`update "appError" set "resolvedAt" = now() where "fingerprint" = $1 and "resolvedAt" is null`, [id]);
  if (!rowCount) return { ok: false, message: "Already marked fixed." };
  await pool.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)', [me.email, "error.resolve", null, null, JSON.stringify({ fingerprint: id })]).catch(() => {});
  revalidatePath("/admin/errors");
  return { ok: true, message: "Marked fixed. It comes back here if it happens again." };
}
