import { pool } from "@/lib/db";
import { fingerprint, logError, stripQuery } from "@/lib/errorLog";
import { clientAddress, rateLimiter } from "@/lib/rateLimit";

/*
 * Browser error reports (from src/instrumentation-client.ts). Anyone can call
 * this, so it is tightly bounded: small bodies, a per-address limit, and at most
 * 500 NEW distinct errors a day (repeats of known ones just add to their count).
 */
const allowed = rateLimiter(30);
const MAX_NEW_PER_DAY = 500;

export async function POST(request: Request) {
  if (!allowed(clientAddress(request))) return new Response(null, { status: 204 });
  const text = await request.text();
  if (text.length > 4000) return new Response(null, { status: 204 });
  let b: { message?: unknown; stack?: unknown; path?: unknown } = {};
  try { b = JSON.parse(text); } catch { return new Response(null, { status: 204 }); }
  const message = typeof b.message === "string" ? b.message.slice(0, 300) : "";
  const path = typeof b.path === "string" && b.path.startsWith("/") ? stripQuery(b.path) : "/";
  if (!message) return new Response(null, { status: 204 });

  const where = path.replace(/\/[^/]*\d[^/]*/g, "/[id]"); // group /guide/3 and /guide/4 together
  try {
    const known = await pool.query(`select 1 from "appError" where "fingerprint" = $1`, [fingerprint({ kind: "client", where, message })]);
    if (!known.rowCount) {
      const { rows } = await pool.query<{ n: number }>(`select count(*)::int n from "appError" where "kind" = 'client' and "firstAt" > now() - interval '1 day'`);
      if (rows[0].n >= MAX_NEW_PER_DAY) return new Response(null, { status: 204 });
    }
  } catch { /* table missing: logError warns once */ }
  await logError({ kind: "client", message, where, stack: typeof b.stack === "string" ? b.stack : undefined, path });
  return new Response(null, { status: 204 });
}
