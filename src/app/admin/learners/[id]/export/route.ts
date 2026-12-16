import { pool } from "@/lib/db";
import { currentAdmin } from "@/lib/admin/access";

/*
 * Everything Talkly stores about one learner, as a JSON download (for a data
 * request, or support). Login secrets (password hashes, tokens) are left out.
 */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await currentAdmin();
  if (!me) return new Response("Not found", { status: 404 });
  const id = decodeURIComponent((await params).id);
  const one = async (sql: string) => (await pool.query(sql, [id])).rows;
  const [user] = await one(`select "id","name","email","emailVerified","image","createdAt","updatedAt" from "user" where "id" = $1`);
  if (!user) return new Response("Not found", { status: 404 });
  const [progress, learnerData, entitlement, friends, aiUsage, reminders, logins, sessions] = await Promise.all([
    one(`select "data","updatedAt" from "progress" where "userId" = $1`),
    one(`select "namespace","data","updatedAt" from "learnerData" where "userId" = $1`),
    one(`select "plan","until","createdAt" from "entitlement" where "userId" = $1`),
    one(`select "friendId","createdAt" from "friendship" where "userId" = $1`),
    one(`select "day","calls" from "aiUsage" where "subject" = 'u:' || $1 order by "day"`),
    one(`select "hour","timeZone","createdAt" from "reminder" where "userId" = $1`),
    one(`select "providerId","createdAt" from "account" where "userId" = $1`),
    one(`select "createdAt","expiresAt","userAgent" from "session" where "userId" = $1 order by "createdAt" desc`),
  ]);
  await pool.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)',
    [me.email, "data.export", id, user.email, "{}"]).catch(() => {});
  const body = JSON.stringify({ exportedAt: new Date().toISOString(), user, progress: progress[0] ?? null, learnerData, entitlement: entitlement[0] ?? null, friends, aiUsage, reminders, logins, sessions }, null, 2);
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="talkly-learner-${String(user.id).replace(/[^a-zA-Z0-9_-]/g, "")}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
