import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { units } from "@/lib/mock/course";
import { activityOf, type ProgressLike } from "@/lib/reminderRules";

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
  // Practice on any device counts for the learner's daily reminders, even one without reminders on.
  const activity = activityOf(data as ProgressLike, units);
  await pool.query(
    `update "reminder" set "practisedOn" = greatest("practisedOn", $2), "due" = $3, "next" = $4, "updatedAt" = now() where "userId" = $1`,
    [id, activity.practisedOn, JSON.stringify(activity.due), activity.next],
  ).catch((error: { code?: string }) => {
    if (error.code !== "42P01") console.error("progress: updating reminders failed", error); // 42P01: reminders not set up yet
  });
  return Response.json({ ok: true });
}
