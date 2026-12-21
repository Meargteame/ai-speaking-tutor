import { timingSafeEqual } from "node:crypto";
import { sendNotification, WebPushError } from "web-push";
import { getCourse } from "@/lib/course";
import { pool } from "@/lib/db";
import { reminderFor, type Reminder, type ReminderRow } from "@/lib/reminderRules";

/*
 * Sends the daily reminders. Vercel calls this every hour: vercel.json has
 * 24 cron jobs, one per hour, because on the Hobby plan each job may run only
 * once a day. Each run sends to every learner whose chosen hour has come in
 * their own time zone and who hasn't practised today (see reminderFor).
 * Vercel signs its calls with "Authorization: Bearer <CRON_SECRET>".
 *
 * A run can come twice, late, or not at all. Each reminder is claimed in the
 * database before it goes out, so nobody gets two in a day, and one that
 * misses its run goes out on a later one (up to LATE_HOURS late).
 */

export const maxDuration = 300;

const PAGE = 1000;
const AT_ONCE = 8;
/** How long a push service holds a reminder for a device that is switched off. */
const TTL_SECONDS = 4 * 3600;

type Row = Omit<ReminderRow, "language"> & { endpoint: string; keys: { p256dh: string; auth: string }; userId: string | null; course: string | null };
type Vapid = { subject: string; publicKey: string; privateKey: string };

function authorized(request: Request, secret: string) {
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

function vapidDetails(): Vapid | null {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  // Who push services can contact about our messages: a mailto: or https: address. On Vercel the site's own address will do.
  const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const subject = process.env.VAPID_SUBJECT || (site ? `https://${site}` : "");
  return publicKey && privateKey && subject ? { subject, publicKey, privateKey } : null;
}

/** Only the push service's host: the full endpoint works like a password. */
const hostOf = (endpoint: string) => { try { return new URL(endpoint).hostname; } catch { return "?"; } };

/**
 * Mark today's reminder as sent, on this browser and the learner's other
 * browsers, unless one of them already has it. False means don't send: an
 * overlapping run or another of the learner's devices got there first.
 */
async function claim(row: Row, date: string) {
  const { rows } = await pool.query<{ endpoint: string }>(
    `update "reminder" set "sentOn" = $2
     where ("endpoint" = $1 or ($3::text is not null and "userId" = $3)) and "sentOn" is distinct from $2
       and not exists (
         select 1 from "reminder" o
         where (o."endpoint" = $1 or ($3::text is not null and o."userId" = $3)) and o."sentOn" = $2
       )
     returning "endpoint"`,
    [row.endpoint, date, row.userId],
  );
  return rows.some((r) => r.endpoint === row.endpoint);
}

/** The push didn't go out: release the claim so a later run can try again. */
async function release(row: Row, date: string) {
  await pool.query(
    `update "reminder" set "sentOn" = null where ("endpoint" = $1 or ($3::text is not null and "userId" = $3)) and "sentOn" = $2`,
    [row.endpoint, date, row.userId],
  );
}

async function deliver(row: Row, reminder: Reminder, vapid: Vapid): Promise<"sent" | "gone" | "failed" | "skipped"> {
  if (!(await claim(row, reminder.date))) return "skipped";
  try {
    await sendNotification(
      { endpoint: row.endpoint, keys: row.keys },
      JSON.stringify({ title: reminder.title, body: reminder.body, url: reminder.url, due: reminder.due }),
      // One topic, so a newer reminder replaces one still waiting for the device.
      { vapidDetails: vapid, TTL: TTL_SECONDS, urgency: "normal", topic: "daily-reminder", timeout: 10_000 },
    );
    return "sent";
  } catch (error) {
    await release(row, reminder.date).catch(() => {});
    const status = error instanceof WebPushError ? error.statusCode : 0;
    if (status === 404 || status === 410) {
      // The browser unsubscribed, or the subscription expired. If the learner opens the app, it subscribes again.
      await pool.query(`delete from "reminder" where "endpoint" = $1`, [row.endpoint]).catch(() => {});
      return "gone";
    }
    console.error(`reminders: sending to ${hostOf(row.endpoint)} failed:`, status || (error as Error).message);
    return "failed";
  }
}

async function inParallel<T>(items: T[], limit: number, run: (item: T) => Promise<void>) {
  let i = 0;
  const worker = async () => {
    while (i < items.length) {
      const item = items[i++];
      await run(item).catch((error) => console.error("reminders:", error));
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

async function run(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("reminders: CRON_SECRET isn't set, so the job won't run.");
    return Response.json({ error: "Not set up" }, { status: 503 });
  }
  if (!authorized(request, secret)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const vapid = vapidDetails();
  if (!vapid) {
    console.error("reminders: set NEXT_PUBLIC_VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY and VAPID_SUBJECT to send reminders.");
    return Response.json({ error: "Not set up" }, { status: 503 });
  }

  const now = new Date();
  const counts = { checked: 0, sent: 0, gone: 0, failed: 0 };
  try {
    let after = "";
    for (;;) {
      const { rows } = await pool.query<Row>(
        `select "endpoint", "keys", "userId", "hour", "timeZone", "practisedOn", "sentOn", "due", "next",
           to_jsonb("reminder")->>'course' as "course" -- null until db/2026-12-21-reminder-course.sql runs
         from "reminder" where "endpoint" > $1 order by "endpoint" limit $2`,
        [after, PAGE],
      );
      counts.checked += rows.length;
      const ready = rows.flatMap((row) => {
        const reminder = reminderFor({ ...row, language: getCourse(row.course).meta.language }, now);
        return reminder ? [{ row, reminder }] : [];
      });
      await inParallel(ready, AT_ONCE, async ({ row, reminder }) => {
        const result = await deliver(row, reminder, vapid);
        if (result !== "skipped") counts[result]++;
      });
      if (rows.length < PAGE) break;
      after = rows[rows.length - 1].endpoint;
    }
  } catch (error) {
    if ((error as { code?: string }).code === "42P01") {
      console.error("reminders: the reminder table is missing. Run db/reminders.sql on the database.");
      return Response.json({ error: "Not set up" }, { status: 503 });
    }
    throw error;
  }
  console.log(`reminders: checked ${counts.checked}, sent ${counts.sent}, expired ${counts.gone}, failed ${counts.failed}`);
  return Response.json(counts);
}

/** Vercel Cron Jobs call with GET. (Vercel Schedules call with POST unless told otherwise.) */
export const GET = run;
export const POST = run;
