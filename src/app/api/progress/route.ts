import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

/*
 * The signed-in learner's progress, stored as one JSON document per account
 * (see db/progress.sql). The browser keeps its own copy and sends it here
 * after each change; on a new device it reads it back.
 */

const MAX_BYTES = 256 * 1024;

async function userId() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user.id ?? null;
}

export async function GET() {
  const id = await userId();
  if (!id) return Response.json({ error: "Not signed in" }, { status: 401 });
  const { rows } = await pool.query<{ data: unknown }>('select "data" from "progress" where "userId" = $1', [id]);
  return Response.json({ data: rows[0]?.data ?? null });
}

export async function PUT(request: Request) {
  const id = await userId();
  if (!id) return Response.json({ error: "Not signed in" }, { status: 401 });
  const text = await request.text();
  if (text.length > MAX_BYTES) return Response.json({ error: "Too large" }, { status: 413 });
  let data: unknown;
  try { data = JSON.parse(text); } catch { return Response.json({ error: "Not JSON" }, { status: 400 }); }
  if (!data || typeof data !== "object" || Array.isArray(data)) return Response.json({ error: "Expected an object" }, { status: 400 });
  await pool.query(
    `insert into "progress" ("userId", "data", "updatedAt") values ($1, $2, now())
     on conflict ("userId") do update set "data" = excluded."data", "updatedAt" = now()`,
    [id, JSON.stringify(data)],
  );
  return Response.json({ ok: true });
}
