import { pool } from "@/lib/db";

/*
 * Everything Voquilo stores about one account: the data export (for the learner
 * themself, or an admin handling a request) and full deletion. Login secrets
 * (password hashes, tokens) are never exported.
 *
 * Deleting the "user" row removes, by foreign key: logins, sessions, progress,
 * synced practice data (incl. what Maya remembers), Premium, friends, friend
 * code, nudges and reminders. Usage counts and pending sign-in codes have no
 * foreign key, so they are deleted here explicitly.
 */

type Q = (sql: string, args?: unknown[]) => Promise<{ rows: Record<string, unknown>[] }>;

export async function exportAccount(userId: string) {
  const one = async (sql: string) => (await pool.query(sql, [userId])).rows;
  const [user] = await one(`select "id","name","email","emailVerified","image","createdAt","updatedAt" from "user" where "id" = $1`);
  if (!user) return null;
  const [progress, learnerData, entitlement, friends, friendCode, nudges, aiUsage, reminders, logins, sessions] = await Promise.all([
    one(`select "data","updatedAt" from "progress" where "userId" = $1`),
    one(`select "namespace","data","updatedAt" from "learnerData" where "userId" = $1`),
    one(`select "plan","until","createdAt" from "entitlement" where "userId" = $1`),
    one(`select "friendId","createdAt" from "friendship" where "userId" = $1`),
    one(`select * from "friendCode" where "userId" = $1`),
    one(`select * from "nudge" where "fromId" = $1 or "toId" = $1`),
    one(`select "subject","day","calls" from "aiUsage" where "subject" in ('u:' || $1, 'u:' || $1 || '|speech', 'u:' || $1 || '|voice') order by "day"`),
    one(`select "hour","timeZone","createdAt" from "reminder" where "userId" = $1`),
    one(`select "providerId","createdAt" from "account" where "userId" = $1`),
    one(`select "createdAt","expiresAt","userAgent" from "session" where "userId" = $1 order by "createdAt" desc`),
  ]);
  return {
    exportedAt: new Date().toISOString(),
    user, progress: progress[0] ?? null, learnerData, entitlement: entitlement[0] ?? null,
    friends, friendCode: friendCode[0] ?? null, nudges, aiUsage, reminders, logins, sessions,
  };
}

/** Deletes the account and everything tied to it. Run inside a transaction (q). */
export async function deleteAccountData(q: Q, who: { id: string; email: string }) {
  await q(`delete from "aiUsage" where "subject" in ($1, $2, $3)`, [`u:${who.id}`, `u:${who.id}|speech`, `u:${who.id}|voice`]);
  await q(`delete from "verification" where "identifier" = $1`, [who.email]);
  await q(`delete from "user" where "id" = $1`, [who.id]);
}

export const exportFilename = (id: string) => `voquilo-account-${id.replace(/[^a-zA-Z0-9_-]/g, "")}.json`;
