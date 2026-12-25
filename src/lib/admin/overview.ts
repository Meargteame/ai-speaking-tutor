import { pool } from "@/lib/db";

/*
 * Numbers for the admin Overview. "Active" means the learner practised that day
 * (a day in their synced progress), so it counts signed-in learners only.
 * Every figure is for the last `days` days, plus the same-length period before it.
 */

/** Each learner's practice days with minutes, from synced progress. */
const PRACTICE = `
  select p."userId", e.key::date as day, e.value::numeric as minutes
  from "progress" p, jsonb_each_text(coalesce(p."data"->'days', '{}'::jsonb)) as e
  where e.key ~ '^\\d{4}-\\d{2}-\\d{2}$' and e.value ~ '^[0-9.]+$'`;

const SERIES = (days: number) => `select d::date as day from generate_series(current_date - ${days - 1}, current_date, interval '1 day') d`;

export type DayPoint = { day: string; value: number };
export type Overview = {
  kpi: {
    signups: [number, number];
    active: [number, number];
    minutes: [number, number];
    premium: number;
    newPremium: [number, number];
    spend: [number, number];
    failRate: [number | null, number | null];
    accounts: number;
  };
  charts: { signups: DayPoint[]; active: DayPoint[]; minutes: DayPoint[]; spend: DayPoint[] };
};

export async function getOverview(days: number): Promise<Overview> {
  const n = Math.floor(days);
  const q = <T extends Record<string, unknown>>(sql: string) => pool.query<T>(sql).then((r) => r.rows);
  const [signups, activity, ai, premium, sCh, aCh, spCh] = await Promise.all([
    q<{ cur: number; prev: number; total: number }>(`select
        count(*) filter (where "createdAt" >= current_date - ${n - 1})::int cur,
        count(*) filter (where "createdAt" >= current_date - ${2 * n - 1} and "createdAt" < current_date - ${n - 1})::int prev,
        count(*)::int total from "user"`),
    q<{ cur: number; prev: number; min_cur: number; min_prev: number }>(`with a as (${PRACTICE}) select
        count(distinct "userId") filter (where day >= current_date - ${n - 1})::int cur,
        count(distinct "userId") filter (where day >= current_date - ${2 * n - 1} and day < current_date - ${n - 1})::int prev,
        coalesce(sum(minutes) filter (where day >= current_date - ${n - 1}), 0)::float min_cur,
        coalesce(sum(minutes) filter (where day >= current_date - ${2 * n - 1} and day < current_date - ${n - 1}), 0)::float min_prev
      from a`),
    q<{ cur: number; prev: number; calls_cur: number; fail_cur: number; calls_prev: number; fail_prev: number }>(`select
        coalesce(sum("costUsd") filter (where "at" >= current_date - ${n - 1}), 0)::float cur,
        coalesce(sum("costUsd") filter (where "at" >= current_date - ${2 * n - 1} and "at" < current_date - ${n - 1}), 0)::float prev,
        count(*) filter (where "at" >= current_date - ${n - 1})::int calls_cur,
        count(*) filter (where "at" >= current_date - ${n - 1} and not "ok")::int fail_cur,
        count(*) filter (where "at" >= current_date - ${2 * n - 1} and "at" < current_date - ${n - 1})::int calls_prev,
        count(*) filter (where "at" >= current_date - ${2 * n - 1} and "at" < current_date - ${n - 1} and not "ok")::int fail_prev
      from "aiCall" where "provider" <> 'speech'`), // our own speech server isn't AI spend, and has its own alert
    q<{ active: number; cur: number; prev: number }>(`select
        count(*) filter (where "until" is null or "until" > now())::int active,
        count(*) filter (where "createdAt" >= current_date - ${n - 1})::int cur,
        count(*) filter (where "createdAt" >= current_date - ${2 * n - 1} and "createdAt" < current_date - ${n - 1})::int prev
      from "entitlement"`),
    q<DayPoint>(`with s as (${SERIES(n)}) select to_char(s.day, 'YYYY-MM-DD') as day, count(u."id")::int value
      from s left join "user" u on u."createdAt"::date = s.day group by s.day order by s.day`),
    q<{ day: string; active: number; minutes: number }>(`with s as (${SERIES(n)}), a as (${PRACTICE})
      select to_char(s.day, 'YYYY-MM-DD') as day, count(distinct a."userId")::int active, coalesce(sum(a.minutes), 0)::float minutes
      from s left join a on a.day = s.day group by s.day order by s.day`),
    q<DayPoint>(`with s as (${SERIES(n)}) select to_char(s.day, 'YYYY-MM-DD') as day, coalesce(sum(c."costUsd"), 0)::float value
      from s left join "aiCall" c on c."at"::date = s.day group by s.day order by s.day`),
  ]);
  const s = signups[0], a = activity[0], c = ai[0], p = premium[0];
  return {
    kpi: {
      signups: [s.cur, s.prev],
      active: [a.cur, a.prev],
      minutes: [a.min_cur, a.min_prev],
      premium: p.active,
      newPremium: [p.cur, p.prev],
      spend: [c.cur, c.prev],
      failRate: [c.calls_cur ? (c.fail_cur / c.calls_cur) * 100 : null, c.calls_prev ? (c.fail_prev / c.calls_prev) * 100 : null],
      accounts: s.total,
    },
    charts: {
      signups: sCh,
      active: aCh.map((x) => ({ day: x.day, value: x.active })),
      minutes: aCh.map((x) => ({ day: x.day, value: x.minutes })),
      spend: spCh,
    },
  };
}
