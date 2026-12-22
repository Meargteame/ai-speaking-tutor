import { pool } from "@/lib/db";
import { listLearners, sortOf } from "@/lib/admin/learners";
import { featureName } from "@/lib/admin/ai";
import { getLearning } from "@/lib/admin/learning";
import type { Attempt } from "@/lib/checkpointStore";
import { courseOf } from "@/lib/admin/access";
import { areaFor } from "@/lib/learnerAreas";

/*
 * The tables behind the admin CSV downloads (/admin/export/<kind>). Each takes
 * the range in days, plus the request URL for extra filters (learners: q, sort;
 * learners and checkpoints: course).
 */

const MAX_ROWS = 50_000;
export type Csv = { header: string[]; rows: (string | number | boolean | Date | null)[][] };

export const EXPORTS: Record<string, (days: number, url: URL) => Promise<Csv>> = {
  async learners(days, url) {
    const { rows } = await listLearners({ q: url.searchParams.get("q") ?? "", sort: sortOf(url.searchParams.get("sort")), page: 1, days, pageSize: MAX_ROWS, course: courseOf(url.searchParams.get("course") ?? undefined) });
    return {
      header: ["id", "name", "email", "joined", "last_active", "longest_streak", "minutes_spoken", "lessons", "units", "premium", `ai_calls_${days}d`],
      rows: rows.map((r) => [r.id, r.name, r.email, r.joined, r.lastActive, r.streak, Math.round(r.minutes * 10) / 10, r.lessons, r.units, r.premium, r.aiCalls]),
    };
  },
  async "ai-calls"(days) {
    const { rows } = await pool.query(`select "at","feature","provider","model","inputTokens","outputTokens","ms","ok","error","costUsd"
      from "aiCall" where "at" > now() - make_interval(days => $1::int) order by "at" desc limit ${MAX_ROWS}`, [days]);
    return {
      header: ["at", "feature", "provider", "model", "input_tokens", "output_tokens", "ms", "ok", "error", "cost_usd"],
      rows: rows.map((r) => [r.at, featureName(r.feature), r.provider, r.model, r.inputTokens, r.outputTokens, r.ms, r.ok, r.error, r.costUsd]),
    };
  },
  async checkpoints(days, url) {
    const area = areaFor("checkpoints", courseOf(url.searchParams.get("course") ?? undefined));
    const { rows } = await pool.query<{ userId: string; email: string; data: Record<string, Attempt[]> }>(`select d."userId", u."email", d."data"
      from "learnerData" d join "user" u on u."id" = d."userId" where d."namespace" = $1`, [area]);
    const since = Date.now() - days * 86_400_000;
    const out: Csv["rows"] = [];
    for (const r of rows) {
      if (!r.data || typeof r.data !== "object") continue;
      for (const [unit, list] of Object.entries(r.data)) {
        if (!Array.isArray(list)) continue;
        for (const a of list) if (Date.parse(a.at) >= since) out.push([a.at, r.userId, r.email, unit, a.mode, a.score, a.tasks, a.total, a.hints, a.skips, a.fixes, a.turns, a.minutes, a.ai]);
      }
    }
    out.sort((a, b) => String(b[0]).localeCompare(String(a[0])));
    return { header: ["at", "user_id", "email", "unit", "mode", "score", "tasks_done", "tasks_total", "hints", "skips", "fixes", "turns", "minutes", "ai_graded"], rows: out.slice(0, MAX_ROWS) };
  },
  async cohorts(days) {
    const { cohorts } = await getLearning(days);
    return {
      header: ["week_joined", "size", ...Array.from({ length: 9 }, (_, i) => `week_${i}_active`)],
      rows: cohorts.map((c) => [c.week, c.size, ...c.weeks]),
    };
  },
};

