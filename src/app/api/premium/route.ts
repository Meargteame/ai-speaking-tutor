import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

/** Is the signed-in learner on Premium? Only a real entitlement row counts (see db/premium.sql). */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ premium: false });
  try {
    const { rows } = await pool.query('select "plan" from "entitlement" where "userId" = $1 and ("until" is null or "until" > now())', [session.user.id]);
    return Response.json({ premium: rows.length > 0, plan: rows[0]?.plan ?? null });
  } catch {
    return Response.json({ premium: false });
  }
}
