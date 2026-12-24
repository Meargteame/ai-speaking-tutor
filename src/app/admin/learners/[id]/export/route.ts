import { pool } from "@/lib/db";
import { currentAdmin } from "@/lib/admin/access";
import { exportAccount, exportFilename } from "@/lib/accountData";

/*
 * Everything Voquilo stores about one learner, as a JSON download (for a data
 * request, or support). Same export the learner gets from their own Settings.
 */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await currentAdmin();
  if (!me) return new Response("Not found", { status: 404 });
  const id = decodeURIComponent((await params).id);
  const data = await exportAccount(id);
  if (!data) return new Response("Not found", { status: 404 });
  await pool.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)',
    [me.email, "data.export", id, data.user.email, "{}"]).catch(() => {});
  return new Response(JSON.stringify(data, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8", "Content-Disposition": `attachment; filename="${exportFilename(id)}"`, "Cache-Control": "no-store" },
  });
}
