import { loadSettings } from "@/lib/settings";
import { aiPlan } from "@/lib/ai";
import { pool } from "@/lib/db";

/*
 * AI cost, speed and reliability for the admin console, from "aiCall" (one row
 * per provider attempt) and "aiUsage" (calls per learner per day).
 */

export const FEATURES: Record<string, string> = {
  checkpoint_grade: "Checkpoint grading",
  checkpoint_reply: "Checkpoint partner",
  free_talk: "Free talk",
  translation: "Translator",
  speak_check: "Speaking check",
  transcribe: "Speech to text",
  speak: "Text to speech",
  pronounce: "Pronunciation scores",
  content_draft: "Content drafting",
};
export const featureName = (f: string) => FEATURES[f] ?? f;
export const ERROR_KINDS = ["not-configured", "busy", "refused", "failed"] as const;

/** The provider tried first; calls answered by any other one are fallbacks. */
const primary = () => aiPlan().order[0] ?? "claude";

export type AiFilters = { feature: string | null; provider: string | null; kind: string | null };
type Num = number | null;

export type AiReport = {
  kpi: { spend: [number, number]; calls: [number, number]; failRate: [Num, Num]; backupShare: [Num, Num]; avgMs: [Num, Num]; p90Ms: [Num, Num]; tokensOut: number };
  days: { day: string; spend: number; calls: number; failed: number; p90: number }[];
  features: { feature: string; calls: number; failed: number; avg_ms: Num; p90_ms: Num; tokens_in: number; tokens_out: number; cost: number; unpriced: number }[];
  providers: { provider: string; model: string; calls: number; failed: number; avg_ms: Num; cost: number }[];
  heavy: { subject: string; calls: number; name: string | null; email: string | null; userId: string | null }[];
  guests: { subjects: number; calls: number };
  errors: { rows: { at: Date; feature: string; provider: string; model: string; error: string | null; ms: number }[]; total: number };
  options: { features: string[]; providers: string[] };
};

export async function getAiReport(days: number, f: AiFilters, errPage: number): Promise<AiReport> {
  await loadSettings();
  const n = Math.floor(days);
  const cur = `"at" >= current_date - ${n - 1}`;
  const prev = `"at" >= current_date - ${2 * n - 1} and "at" < current_date - ${n - 1}`;
  // Feature filter applies to the charts and KPIs; error filters only to the error log.
  const args: unknown[] = [];
  const feat = f.feature ? (args.push(f.feature), `and "feature" = $${args.length}`) : "";
  // Our own speech server answers so often, for free, that it would drown the AI figures: only counted in them when its feature is chosen.
  const totals = feat || `and "provider" <> 'speech'`;
  const q = <T extends Record<string, unknown>>(sql: string, a: unknown[] = args) => pool.query<T>(sql, a).then((r) => r.rows);

  const errArgs: unknown[] = [];
  const errWhere = ["not \"ok\"", `"at" >= current_date - ${n - 1}`];
  if (f.feature) { errArgs.push(f.feature); errWhere.push(`"feature" = $${errArgs.length}`); }
  if (f.provider) { errArgs.push(f.provider); errWhere.push(`"provider" = $${errArgs.length}`); }
  if (f.kind) { errArgs.push(`${f.kind}:%`); errWhere.push(`"error" like $${errArgs.length}`); }

  const [k, d, feats, provs, heavy, guests, errs, errCount, opts] = await Promise.all([
    q<{ s0: number; s1: number; c0: number; c1: number; f0: number; f1: number; b0: number; b1: number; ok0: number; ok1: number; a0: Num; a1: Num; p0: Num; p1: Num; t0: number }>(`select
        coalesce(sum("costUsd") filter (where ${cur}), 0)::float s0, coalesce(sum("costUsd") filter (where ${prev}), 0)::float s1,
        count(*) filter (where ${cur})::int c0, count(*) filter (where ${prev})::int c1,
        count(*) filter (where ${cur} and not "ok")::int f0, count(*) filter (where ${prev} and not "ok")::int f1,
        count(*) filter (where ${cur} and "ok" and "provider" <> '${primary()}')::int b0, count(*) filter (where ${prev} and "ok" and "provider" <> '${primary()}')::int b1,
        count(*) filter (where ${cur} and "ok")::int ok0, count(*) filter (where ${prev} and "ok")::int ok1,
        (avg("ms") filter (where ${cur} and "ok"))::float a0, (avg("ms") filter (where ${prev} and "ok"))::float a1,
        (percentile_cont(0.9) within group (order by "ms") filter (where ${cur} and "ok"))::float p0,
        (percentile_cont(0.9) within group (order by "ms") filter (where ${prev} and "ok"))::float p1,
        coalesce(sum("outputTokens") filter (where ${cur}), 0)::int t0
      from "aiCall" where true ${totals}`),
    q<AiReport["days"][number]>(`with s as (select d::date as day from generate_series(current_date - ${n - 1}, current_date, interval '1 day') d)
      select to_char(s.day, 'YYYY-MM-DD') as day, coalesce(sum(c."costUsd"), 0)::float spend, count(c."id")::int calls,
        (count(c."id") filter (where not c."ok"))::int failed,
        coalesce(percentile_cont(0.9) within group (order by c."ms") filter (where c."ok"), 0)::float p90
      from s left join "aiCall" c on c."at"::date = s.day ${totals.replace("and ", "and c.")}
      group by s.day order by s.day`),
    q<AiReport["features"][number]>(`select "feature", count(*)::int calls, (count(*) filter (where not "ok"))::int failed,
        (avg("ms") filter (where "ok"))::float avg_ms, (percentile_cont(0.9) within group (order by "ms") filter (where "ok"))::float p90_ms,
        coalesce(sum("inputTokens"), 0)::int tokens_in, coalesce(sum("outputTokens"), 0)::int tokens_out,
        coalesce(sum("costUsd"), 0)::float cost, (count(*) filter (where "costUsd" is null and "ok"))::int unpriced
      from "aiCall" where ${cur} group by 1 order by cost desc, calls desc`, []),
    q<AiReport["providers"][number]>(`select "provider", "model", count(*)::int calls, (count(*) filter (where not "ok"))::int failed,
        (avg("ms") filter (where "ok"))::float avg_ms, coalesce(sum("costUsd"), 0)::float cost
      from "aiCall" where ${cur} ${feat} group by 1, 2 order by calls desc`),
    q<AiReport["heavy"][number]>(`select a."subject", sum(a."calls")::int calls, u."name", u."email", u."id" as "userId"
      from "aiUsage" a left join "user" u on a."subject" = 'u:' || u."id"
      where a."day" > current_date - ${n} and a."subject" like 'u:%' group by 1, 3, 4, 5 order by calls desc limit 10`, []),
    q<{ subjects: number; calls: number }>(`select count(distinct "subject")::int subjects, coalesce(sum("calls"), 0)::int calls
      from "aiUsage" where "day" > current_date - ${n} and "subject" like 'g:%' and "subject" not like '%|speech'`, []),
    q<AiReport["errors"]["rows"][number]>(`select "at", "feature", "provider", "model", "error", "ms" from "aiCall" where ${errWhere.join(" and ")}
      order by "at" desc limit 50 offset ${Math.max(0, errPage - 1) * 50}`, errArgs),
    q<{ n: number }>(`select count(*)::int n from "aiCall" where ${errWhere.join(" and ")}`, errArgs),
    q<{ features: string[]; providers: string[] }>(`select coalesce(array_agg(distinct "feature"), '{}') features, coalesce(array_agg(distinct "provider"), '{}') providers from "aiCall"`, []),
  ]);
  const x = k[0];
  return {
    kpi: {
      spend: [x.s0, x.s1], calls: [x.c0, x.c1],
      failRate: [x.c0 ? (x.f0 / x.c0) * 100 : null, x.c1 ? (x.f1 / x.c1) * 100 : null],
      backupShare: [x.ok0 ? (x.b0 / x.ok0) * 100 : null, x.ok1 ? (x.b1 / x.ok1) * 100 : null],
      avgMs: [x.a0, x.a1], p90Ms: [x.p0, x.p1], tokensOut: x.t0,
    },
    days: d,
    features: feats,
    providers: provs,
    heavy,
    guests: guests[0] ?? { subjects: 0, calls: 0 },
    errors: { rows: errs, total: errCount[0]?.n ?? 0 },
    options: { features: [...new Set([...Object.keys(FEATURES), ...opts[0].features])], providers: [...new Set(["claude", "gemini", ...opts[0].providers])] },
  };
}
