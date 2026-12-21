import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { clientAddress, rateLimiter } from "@/lib/rateLimit";
import { isPushService, parseActivity, parseEndpoint, parseHour, parseSubscription, pushHost } from "@/lib/reminderInput";

/*
 * Daily reminders for this browser (table: db/reminders.sql; browser side:
 * src/lib/reminders.ts; the hourly job that sends them: ./send).
 *
 * The push endpoint identifies the browser. Only that browser and its push
 * service know it, so a request that names it may change that browser's
 * reminder. Guests can have reminders; a signed-in learner's are also linked
 * to their account.
 *
 *   PUT     turn reminders on, or change the hour
 *   PATCH   report activity: last day practised, phrases due, what's next
 *   POST    the push service replaced the subscription (from the service worker)
 *   DELETE  turn them off
 */

const MAX_BYTES = 16 * 1024;
const allowed = rateLimiter(600);

async function userId() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    return session?.user.id ?? null;
  } catch {
    return null; // no account link this time; the next report adds it
  }
}

async function readBody(request: Request): Promise<Record<string, unknown> | Response> {
  if (!allowed(clientAddress(request))) return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  const text = await request.text();
  if (text.length > MAX_BYTES) return Response.json({ error: "Too large" }, { status: 413 });
  try {
    const v: unknown = JSON.parse(text);
    if (v && typeof v === "object" && !Array.isArray(v)) return v as Record<string, unknown>;
  } catch {
    // not JSON
  }
  return Response.json({ error: "Expected a JSON object" }, { status: 400 });
}

function badEndpoint(raw: unknown) {
  const host = pushHost(raw);
  // If this is a real push service we don't know yet, add it to PUSH_HOSTS in src/lib/reminderInput.ts.
  if (host && !isPushService(host)) console.warn(`reminders: refused a push service that isn't on the list: ${host}`);
  return Response.json({ error: "This browser’s push subscription isn’t one we can use." }, { status: 400 });
}

function badSubscription(raw: unknown) {
  const endpoint = raw && typeof raw === "object" ? (raw as { endpoint?: unknown }).endpoint : undefined;
  if (!parseEndpoint(endpoint)) return badEndpoint(endpoint);
  return Response.json({ error: "This browser’s push keys aren’t valid." }, { status: 400 });
}

/**
 * Records which course the reminder is for. On its own, so that a database
 * without the column yet (db/2026-12-21-reminder-course.sql not run) still
 * saves reminders; their titles then fall back to the default course.
 */
async function saveCourse(endpoint: string, course: string) {
  await pool.query(`update "reminder" set "course" = $2 where "endpoint" = $1`, [endpoint, course]).catch((error: { code?: string }) => {
    if (error.code !== "42703") console.error("reminders: saving the course failed", error); // 42703: column not added yet
  });
}

/** Runs a query, turning a missing table into a clear message. */
async function db<T>(run: () => Promise<T>): Promise<T | Response> {
  try {
    return await run();
  } catch (error) {
    if ((error as { code?: string }).code === "42P01") {
      console.error("reminders: the reminder table is missing. Run db/reminders.sql on the database.");
      return Response.json({ error: "Reminders aren’t set up yet." }, { status: 503 });
    }
    throw error;
  }
}

export async function PUT(request: Request) {
  const body = await readBody(request);
  if (body instanceof Response) return body;
  const sub = parseSubscription(body.subscription);
  if (!sub) return badSubscription(body.subscription);
  const hour = parseHour(body.hour);
  const activity = parseActivity(body);
  if (hour === null || !activity) return Response.json({ error: "Invalid hour or activity" }, { status: 400 });
  const uid = await userId();
  const done = await db(() => pool.query(
    `insert into "reminder" ("endpoint", "keys", "userId", "hour", "timeZone", "practisedOn", "due", "next")
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     on conflict ("endpoint") do update set
       "keys" = excluded."keys", "userId" = coalesce(excluded."userId", "reminder"."userId"), "hour" = excluded."hour",
       "timeZone" = excluded."timeZone", "practisedOn" = excluded."practisedOn", "due" = excluded."due",
       "next" = excluded."next", "updatedAt" = now()`,
    [sub.endpoint, JSON.stringify(sub.keys), uid, hour, activity.timeZone, activity.practisedOn, JSON.stringify(activity.due), activity.next],
  ));
  if (done instanceof Response) return done;
  await saveCourse(sub.endpoint, activity.course);
  return Response.json({ ok: true });
}

export async function PATCH(request: Request) {
  const body = await readBody(request);
  if (body instanceof Response) return body;
  const endpoint = parseEndpoint(body.endpoint);
  if (!endpoint) return badEndpoint(body.endpoint);
  const activity = parseActivity(body);
  if (!activity) return Response.json({ error: "Invalid activity" }, { status: 400 });
  const uid = await userId();
  const done = await db(() => pool.query(
    `update "reminder" set "userId" = coalesce($2, "userId"), "timeZone" = $3, "practisedOn" = $4, "due" = $5, "next" = $6, "updatedAt" = now()
     where "endpoint" = $1`,
    [endpoint, uid, activity.timeZone, activity.practisedOn, JSON.stringify(activity.due), activity.next],
  ));
  if (done instanceof Response) return done;
  // Not found: the server dropped it (the push service said it had expired). The browser subscribes again.
  if (!done.rowCount) return Response.json({ error: "Not found" }, { status: 404 });
  await saveCourse(endpoint, activity.course);
  return Response.json({ ok: true });
}

/** From the service worker: the push service replaced this browser's subscription. Move the reminder over. */
export async function POST(request: Request) {
  const body = await readBody(request);
  if (body instanceof Response) return body;
  const oldEndpoint = parseEndpoint(body.oldEndpoint);
  if (!oldEndpoint) return badEndpoint(body.oldEndpoint);
  const sub = parseSubscription(body.subscription);
  if (!sub) return badSubscription(body.subscription);
  const done = await db(async () => {
    const moved = await pool.query(
      `update "reminder" set "endpoint" = $2, "keys" = $3, "updatedAt" = now()
       where "endpoint" = $1 and ($1 = $2 or not exists (select 1 from "reminder" where "endpoint" = $2))`,
      [oldEndpoint, sub.endpoint, JSON.stringify(sub.keys)],
    );
    // The new one is already registered (the app got there first): the old one is no use.
    if (!moved.rowCount && oldEndpoint !== sub.endpoint) await pool.query(`delete from "reminder" where "endpoint" = $1`, [oldEndpoint]);
    return moved;
  });
  if (done instanceof Response) return done;
  return Response.json({ ok: true });
}

export async function DELETE(request: Request) {
  const body = await readBody(request);
  if (body instanceof Response) return body;
  const endpoint = parseEndpoint(body.endpoint);
  if (!endpoint) return badEndpoint(body.endpoint);
  const done = await db(() => pool.query(`delete from "reminder" where "endpoint" = $1`, [endpoint]));
  if (done instanceof Response) return done;
  return Response.json({ ok: true });
}
