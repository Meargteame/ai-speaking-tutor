import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

/*
 * Per-area learner data for the signed-in account (db/learner.sql).
 * GET returns every area; PUT saves one area. Last write wins by updatedAt.
 */
const NAMESPACES = new Set(["sounds", "stories", "translations", "talk", "checkpoints", "memory"]);
const MAX_BYTES = 256 * 1024;

async function userId() {
  const s = await auth.api.getSession({ headers: await headers() });
  return s?.user.id ?? null;
}

export async function GET() {
  const id = await userId();
  if (!id) return Response.json({ error: "Not signed in" }, { status: 401 });
  try {
    const { rows } = await pool.query<{ namespace: string; data: unknown; updatedAt: string }>('select "namespace", "data", "updatedAt" from "learnerData" where "userId" = $1', [id]);
    return Response.json({ items: Object.fromEntries(rows.map((r) => [r.namespace, { data: r.data, updatedAt: Number(r.updatedAt) }])) });
  } catch { return Response.json({ error: "not-ready" }, { status: 503 }); }
}

export async function PUT(request: Request) {
  const id = await userId();
  if (!id) return Response.json({ error: "Not signed in" }, { status: 401 });
  const text = await request.text();
  if (text.length > MAX_BYTES) return Response.json({ error: "Too large" }, { status: 413 });
  let b: { namespace?: unknown; data?: unknown; updatedAt?: unknown };
  try { b = JSON.parse(text); } catch { return Response.json({ error: "Not JSON" }, { status: 400 }); }
  if (typeof b.namespace !== "string" || !NAMESPACES.has(b.namespace)) return Response.json({ error: "Unknown area" }, { status: 400 });
  if (b.data === null || typeof b.data !== "object") return Response.json({ error: "Expected an object or list" }, { status: 400 });
  const at = typeof b.updatedAt === "number" && Number.isFinite(b.updatedAt) ? Math.round(b.updatedAt) : Date.now();
  try {
    const r = await pool.query(
      `insert into "learnerData" ("userId", "namespace", "data", "updatedAt") values ($1, $2, $3, $4)
       on conflict ("userId", "namespace") do update set "data" = excluded."data", "updatedAt" = excluded."updatedAt"
       where "learnerData"."updatedAt" <= excluded."updatedAt"`, [id, b.namespace, JSON.stringify(b.data), at]);
    return Response.json({ ok: true, saved: !!r.rowCount });
  } catch { return Response.json({ error: "not-ready" }, { status: 503 }); }
}
