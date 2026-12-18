import { createHash } from "node:crypto";
import { pool } from "@/lib/db";

/*
 * Error log ("appError", db/2026-12-17-app-errors.sql). Errors are grouped by a
 * fingerprint (kind + where + first line of the message, numbers and ids
 * masked), so one bug happening a thousand times is one row with a count.
 * Never throws, and never blocks for long: logging must not cause new errors.
 * A row marked resolved re-opens if the error comes back.
 */

export type ErrorReport = { kind: "server" | "client"; message: string; where: string; routeType?: string; digest?: string; stack?: string; path?: string };

const clean = (s: string, max: number) => s.replace(/\s+/g, " ").trim().slice(0, max);
/** Drop query strings and fragments (they can hold personal data). */
export const stripQuery = (p: string) => p.split(/[?#]/)[0].slice(0, 200);
/** The message with numbers, hex ids and quoted values masked, so the same bug groups together. */
export const shape = (m: string) => m.split("\n")[0].replace(/"[^"]*"|'[^']*'/g, "…").replace(/\b[0-9a-f]{8,}\b/gi, "#").replace(/\d+/g, "N").slice(0, 200);
export const fingerprint = (r: Pick<ErrorReport, "kind" | "where" | "message">) =>
  createHash("sha256").update(`${r.kind}|${r.where}|${shape(r.message)}`).digest("hex").slice(0, 24);

let warned = false;
export async function logError(r: ErrorReport): Promise<void> {
  try {
    const message = clean(r.message || "Unknown error", 500);
    const where = clean(r.where || "unknown", 200);
    await pool.query(
      `insert into "appError" ("fingerprint","kind","message","where","routeType","digest","stack","lastPath")
       values ($1,$2,$3,$4,$5,$6,$7,$8)
       on conflict ("fingerprint") do update set "count" = "appError"."count" + 1, "lastAt" = now(), "message" = excluded."message",
         "digest" = coalesce(excluded."digest", "appError"."digest"), "stack" = coalesce(excluded."stack", "appError"."stack"),
         "lastPath" = excluded."lastPath", "resolvedAt" = null`,
      [fingerprint({ kind: r.kind, where, message }), r.kind, message, where, r.routeType ?? null, r.digest?.slice(0, 100) ?? null,
        r.stack ? r.stack.slice(0, 4000) : null, r.path ? stripQuery(r.path) : null],
    );
  } catch (e) {
    if (!warned) { warned = true; console.warn("errorLog: couldn’t record an error (is db/2026-12-17-app-errors.sql applied?)", e instanceof Error ? e.message : e); }
  }
}
