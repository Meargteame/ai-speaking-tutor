/*
 * Database migrations: runs each .sql file once, in order, and records it in
 * "schemaMigration". Order: better-auth_migrations/*.sql, then db/*.sql (by name).
 * New changes go in a NEW file in db/ (e.g. db/2027-01-10-add-x.sql); never edit
 * one that has been applied (the checksum check will flag it).
 *
 *   npm run db:migrate -- --status     list applied / pending (changes nothing)
 *   npm run db:migrate                 apply pending files, each in its own transaction
 *   npm run db:migrate -- --baseline   record every file as applied WITHOUT running it
 *                                      (once, for a database set up by hand before this)
 *
 * Reads DATABASE_URL (npm script loads .env.local).
 */
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const mode = args.has("--status") ? "status" : args.has("--baseline") ? "baseline" : "apply";

const dirs = ["better-auth_migrations", "db"];
const files = dirs.flatMap((d) => {
  const dir = join(root, d);
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".sql")).sort().map((f) => ({ name: `${d}/${f}`, path: join(dir, f) })) : [];
});

if (!process.env.DATABASE_URL) { console.error("DATABASE_URL is not set."); process.exit(1); }
const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  const tracked = (await client.query(`select to_regclass('"schemaMigration"') is not null as ok`)).rows[0].ok;
  if (!tracked && mode !== "status") await client.query(`create table "schemaMigration" ("name" text primary key, "checksum" text not null, "appliedAt" timestamptz not null default now(), "baseline" boolean not null default false)`);
  const done = new Map(tracked ? (await client.query(`select "name", "checksum" from "schemaMigration"`)).rows.map((r) => [r.name, r.checksum]) : []);
  let pending = 0, changed = 0;
  for (const f of files) {
    const sql = readFileSync(f.path, "utf8");
    const sum = createHash("sha256").update(sql.replace(/\r\n/g, "\n")).digest("hex").slice(0, 16);
    const was = done.get(f.name);
    if (was) {
      if (was !== sum) { changed++; console.log(`  ! ${f.name}  edited after it was applied (add a new file instead)`); }
      else if (mode === "status") console.log(`  ✓ ${f.name}`);
      continue;
    }
    pending++;
    if (mode === "status") { console.log(`  · ${f.name}  pending`); continue; }
    if (mode === "baseline") {
      // Only files whose tables all exist already were applied by hand; anything else stays pending.
      const tables = [...sql.matchAll(/create table (?:if not exists )?"?([A-Za-z_][A-Za-z0-9_]*)"?/gi)].map((m) => m[1]);
      const have = tables.length > 0 && (await client.query(`select count(*)::int n from information_schema.tables where table_schema = 'public' and table_name = any($1)`, [tables])).rows[0].n === new Set(tables).size;
      if (!have) { console.log(`  · ${f.name}  still pending (its tables don’t all exist yet)`); continue; }
      await client.query(`insert into "schemaMigration" ("name","checksum","baseline") values ($1,$2,true)`, [f.name, sum]);
      console.log(`  ✓ ${f.name}  recorded as already applied (not run)`);
      continue;
    }
    try {
      await client.query("begin");
      await client.query(sql);
      await client.query(`insert into "schemaMigration" ("name","checksum") values ($1,$2)`, [f.name, sum]);
      await client.query("commit");
      console.log(`  ✓ ${f.name}  applied`);
    } catch (e) {
      await client.query("rollback").catch(() => {});
      console.error(`  ✕ ${f.name}  failed: ${e.message}`);
      process.exitCode = 1;
      break;
    }
  }
  console.log(`\n${mode === "status" ? `${pending} pending` : mode === "baseline" ? `${pending} recorded` : `${pending ? "done" : "nothing to apply"}`}${changed ? `, ${changed} edited after applying` : ""}.`);
} finally {
  await client.end();
}
