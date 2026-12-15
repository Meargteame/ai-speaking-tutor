import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";

/*
 * Friend streaks (db/friends.sql). A friend sees only your first name, your
 * streak and when you last practised, and nothing at all if you turned off
 * "Show my streak" in Settings. Friends are added by a shared code and are mutual.
 */

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no look-alike characters

async function me() {
  const s = await auth.api.getSession({ headers: await headers() });
  return s?.user ?? null;
}
const newCode = () => Array.from(randomBytes(6), (b) => ALPHABET[b % ALPHABET.length]).join("");

async function myCode(userId: string) {
  const have = await pool.query<{ code: string }>('select "code" from "friendCode" where "userId" = $1', [userId]);
  if (have.rows[0]) return have.rows[0].code;
  for (let i = 0; i < 5; i++) {
    const code = newCode();
    const ins = await pool.query('insert into "friendCode" ("userId", "code") values ($1, $2) on conflict do nothing', [userId, code]);
    if (ins.rowCount) return code;
    const again = await pool.query<{ code: string }>('select "code" from "friendCode" where "userId" = $1', [userId]);
    if (again.rows[0]) return again.rows[0].code;
  }
  throw new Error("no code");
}

export async function GET() {
  const user = await me();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  try {
    const code = await myCode(user.id);
    const { rows } = await pool.query<{ id: string; name: string; data: { streak?: number; longest?: number; lastDay?: string | null; showStreak?: boolean; days?: Record<string, number> } | null }>(
      `select u."id", u."name", p."data" from "friendship" f
         join "user" u on u."id" = f."friendId"
         left join "progress" p on p."userId" = u."id"
        where f."userId" = $1 order by f."createdAt"`, [user.id]);
    const friends = rows.map((r) => {
      const hidden = r.data?.showStreak === false;
      // Only the last 14 days of minutes are shared, and nothing at all when they hide their streak.
      const days = hidden ? {} : Object.fromEntries(Object.entries(r.data?.days ?? {}).sort(([a], [b]) => (a < b ? 1 : -1)).slice(0, 14));
      return { id: r.id, name: (r.name || "Friend").split(" ")[0].slice(0, 24), hidden, streak: hidden ? null : r.data?.streak ?? 0, longest: hidden ? null : r.data?.longest ?? 0, lastDay: hidden ? null : r.data?.lastDay ?? null, days };
    });
    const nudges = (await pool.query<{ id: string; name: string }>(
      `select u."id", u."name" from "nudge" n join "user" u on u."id" = n."fromId"
        where n."toId" = $1 and n."seen" = false and n."sentOn" >= CURRENT_DATE - 1 order by n."sentOn" desc`, [user.id])).rows
      .map((n) => ({ id: n.id, name: (n.name || "A friend").split(" ")[0].slice(0, 24) }));
    return Response.json({ code, friends, nudges });
  } catch (e) {
    console.error("friends:", e instanceof Error ? e.message : e);
    return Response.json({ error: "not-ready" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const user = await me();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  let code = "";
  try { code = String(((await request.json()) as { code?: unknown }).code ?? "").trim().toUpperCase().slice(0, 12); } catch { /* below */ }
  if (!/^[A-Z0-9]{4,12}$/.test(code)) return Response.json({ error: "That code doesn’t look right." }, { status: 400 });
  try {
    const { rows } = await pool.query<{ userId: string }>('select "userId" from "friendCode" where "code" = $1', [code]);
    const other = rows[0]?.userId;
    if (!other) return Response.json({ error: "No one has that code." }, { status: 404 });
    if (other === user.id) return Response.json({ error: "That’s your own code." }, { status: 400 });
    await pool.query(
      'insert into "friendship" ("userId", "friendId") values ($1, $2), ($2, $1) on conflict do nothing', [user.id, other]);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "not-ready" }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  const user = await me();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
  await pool.query('delete from "friendship" where ("userId" = $1 and "friendId" = $2) or ("userId" = $2 and "friendId" = $1)', [user.id, id]);
  return Response.json({ ok: true });
}

/** Nudge a friend (PUT) or mark the nudges you've received as seen (PATCH). */
export async function PUT(request: Request) {
  const user = await me();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
  try {
    const f = await pool.query('select 1 from "friendship" where "userId" = $1 and "friendId" = $2', [user.id, id]);
    if (!f.rowCount) return Response.json({ error: "You’re not friends with that person." }, { status: 403 });
    const ins = await pool.query('insert into "nudge" ("fromId", "toId") values ($1, $2) on conflict do nothing', [user.id, id]);
    return Response.json({ ok: true, already: !ins.rowCount });
  } catch { return Response.json({ error: "not-ready" }, { status: 503 }); }
}

export async function PATCH() {
  const user = await me();
  if (!user) return Response.json({ error: "Not signed in" }, { status: 401 });
  await pool.query('update "nudge" set "seen" = true where "toId" = $1', [user.id]);
  return Response.json({ ok: true });
}
