import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { deleteAccountData, exportAccount, exportFilename } from "@/lib/accountData";

/*
 * The signed-in learner's own account.
 *   GET    -> everything Voquilo stores about them, as a JSON download
 *   DELETE { confirm: "<their email>" } -> deletes the account and all its data
 * The deletion is logged without the email, and the email is removed from any
 * older admin log entries about them.
 */

async function me() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? { id: session.user.id, email: session.user.email } : null;
}

export async function GET() {
  const who = await me();
  if (!who) return Response.json({ error: "Not signed in" }, { status: 401 });
  const data = await exportAccount(who.id);
  if (!data) return Response.json({ error: "Not found" }, { status: 404 });
  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": `attachment; filename="${exportFilename(who.id)}"`, "Cache-Control": "no-store" },
  });
}

export async function DELETE(request: Request) {
  const who = await me();
  if (!who) return Response.json({ error: "Not signed in" }, { status: 401 });
  let confirm = "";
  try { const b = (await request.json()) as { confirm?: unknown }; confirm = typeof b.confirm === "string" ? b.confirm.trim().toLowerCase() : ""; } catch { /* below */ }
  if (confirm !== who.email.toLowerCase()) return Response.json({ error: "Type your email to confirm." }, { status: 400 });

  const c = await pool.connect();
  try {
    await c.query("begin");
    await deleteAccountData((sql, args) => c.query(sql, args), who);
    await c.query(`update "adminAction" set "targetEmail" = null where "targetUserId" = $1`, [who.id]);
    await c.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)', ["(the learner)", "account.self_delete", who.id, null, "{}"]);
    await c.query("commit");
  } catch (e) {
    await c.query("rollback").catch(() => {});
    console.error("account delete:", e instanceof Error ? e.message : e);
    return Response.json({ error: "Couldn’t delete your account. Try again, or contact us." }, { status: 500 });
  } finally {
    c.release();
  }
  return Response.json({ ok: true });
}
