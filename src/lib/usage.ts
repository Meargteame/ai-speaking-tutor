import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { loadSettings, settings } from "@/lib/settings";

/*
 * Daily AI allowance. Every AI request counts one against a subject: the
 * signed-in account, or a hash of the caller's IP for guests. Limits come from
 * the admin console's Settings (else env AI_LIMIT_GUEST / AI_LIMIT_FREE / AI_LIMIT_PREMIUM). If the database can't
 * be reached the request is allowed (and logged) rather than breaking learning.
 */
/** Calls a day per tier (console Settings, else env, else default). Await loadSettings() first in a request. */
export const LIMITS = () => { const s = settings(); return { guest: s.aiLimitGuest, free: s.aiLimitFree, premium: s.aiLimitPremium }; };

export type Gate = { ok: true; subject: string; tier: "guest" | "free" | "premium"; used: number; limit: number } | { ok: false; response: Response };

/** Speech checks (speech-to-text, pronunciation) are counted separately, at this many times the AI limit, so speaking never eats the AI practice. */
export const SPEECH_FACTOR = 3;

/** Counts one request for the caller and says whether it is within today’s limit. `pool: "speech"` uses the separate speech allowance. */
export async function aiGate(pool_: "ai" | "speech" = "ai"): Promise<Gate> {
  const [h] = await Promise.all([headers(), loadSettings()]);
  const session = await auth.api.getSession({ headers: h });
  let tier: "guest" | "free" | "premium" = "guest";
  let subject: string;
  if (session) {
    subject = `u:${session.user.id}`;
    tier = "free";
    try {
      const { rowCount } = await pool.query('select 1 from "entitlement" where "userId" = $1 and ("until" is null or "until" > now())', [session.user.id]);
      if (rowCount) tier = "premium";
    } catch { /* no entitlement table yet: treat as free */ }
  } else {
    const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "unknown").split(",")[0].trim();
    subject = `g:${createHash("sha256").update(ip).digest("hex").slice(0, 16)}`;
  }
  const limit = LIMITS()[tier] * (pool_ === "speech" ? SPEECH_FACTOR : 1);
  const key = pool_ === "speech" ? `${subject}|speech` : subject; // speech rows don’t match "u:<id>", so admin AI counts stay AI-only
  try {
    const { rows } = await pool.query<{ calls: number }>(
      `insert into "aiUsage" ("subject", "day", "calls") values ($1, CURRENT_DATE, 1)
       on conflict ("subject", "day") do update set "calls" = "aiUsage"."calls" + 1 returning "calls"`, [key]);
    const used = rows[0]?.calls ?? 1;
    if (used > limit) {
      return { ok: false, response: Response.json({ error: "limit", tier, limit, message: pool_ === "speech" ? (tier === "guest" ? "You’ve used today’s speaking checks. Create a free account for more." : "You’ve used today’s speaking checks. They reset tomorrow.") : tier === "guest" ? "You’ve used today’s free tries. Create a free account for more." : tier === "free" ? "You’ve used today’s AI practice. It resets tomorrow, or go Premium for much more." : "You’ve reached today’s limit. It resets tomorrow." }, { status: 429 }) };
    }
    return { ok: true, subject, tier, used, limit };
  } catch (e) {
    console.error("usage:", e instanceof Error ? e.message : e);
    return { ok: true, subject, tier, used: 0, limit };
  }
}
