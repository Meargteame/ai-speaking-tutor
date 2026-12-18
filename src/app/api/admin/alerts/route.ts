import { runAlertChecks } from "@/lib/admin/alerts";

/*
 * For a scheduler (e.g. Vercel Cron every 10 minutes): runs the alert checks and
 * emails on new problems. Needs "Authorization: Bearer <CRON_SECRET>".
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Not found", { status: 404 });
  try {
    return Response.json(await runAlertChecks({ force: true }));
  } catch (e) {
    console.error("alerts: check failed", (e as Error).message);
    return Response.json({ error: "check failed" }, { status: 500 });
  }
}
