import { pool } from "@/lib/db";
import { currentAdmin, rangeOf } from "@/lib/admin/access";
import { toCsv } from "@/lib/admin/csv";
import { EXPORTS } from "@/lib/admin/exports";

/*
 * CSV downloads: /admin/export/learners | ai-calls | checkpoints | cohorts,
 * with ?days=7|30|90 (and ?q=&sort= for learners). Admins only (404 for
 * everyone else); each download is written to the audit log.
 */
export async function GET(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const me = await currentAdmin();
  const { kind } = await params;
  const build = Object.hasOwn(EXPORTS, kind) ? EXPORTS[kind] : null;
  if (!me || !build) return new Response("Not found", { status: 404 });
  const url = new URL(req.url);
  const days = await rangeOf(url.searchParams.get("days") ?? undefined);
  const { header, rows } = await build(days, url);
  await pool.query('insert into "adminAction" ("adminEmail","action","targetUserId","targetEmail","detail") values ($1,$2,$3,$4,$5)',
    [me.email, "data.csv", null, null, JSON.stringify({ kind, days, rows: rows.length })]).catch(() => {});
  return new Response(toCsv(header, rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="voquilo-${kind}-${days}d-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
