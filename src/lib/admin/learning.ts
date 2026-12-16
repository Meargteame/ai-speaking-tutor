import { pool } from "@/lib/db";
import { summarizeLearning, type LearnerData, type LearningStats } from "./learningStats";

/*
 * Loads every signed-in learner's synced data and summarises it, plus retention
 * (do people come back?) from sign-up dates and practice days.
 * Practice days are the learner's local dates and sign-ups are UTC, so a day
 * either side can shift for learners far from UTC.
 */

const PRACTICE = `
  select p."userId", e.key::date as day
  from "progress" p, jsonb_each_text(coalesce(p."data"->'days', '{}'::jsonb)) as e
  where e.key ~ '^\\d{4}-\\d{2}-\\d{2}$' and e.value ~ '^[0-9.]+$' and e.value::numeric > 0`;

export type Retention = { label: string; eligible: number; returned: number }[];
export type Cohort = { week: string; size: number; weeks: (number | null)[] };

export async function getLearning(days: number): Promise<{ stats: LearningStats; retention: Retention; cohorts: Cohort[] }> {
  const n = Math.floor(days);
  const [users, areas, ret, coh] = await Promise.all([
    pool.query<{ id: string; data: LearnerData["saved"]; premium: boolean }>(`select u."id", p."data",
        exists (select 1 from "entitlement" e where e."userId" = u."id" and (e."until" is null or e."until" > now())) as premium
      from "user" u left join "progress" p on p."userId" = u."id"`),
    pool.query<{ userId: string; namespace: string; data: unknown }>(`select "userId", "namespace", "data" from "learnerData" where "namespace" in ('checkpoints', 'stories', 'sounds', 'talk')`),
    pool.query<{ d1e: number; d1r: number; d7e: number; d7r: number; d30e: number; d30r: number }>(`with a as (${PRACTICE}),
      u as (select "id", "createdAt"::date as joined from "user" where "createdAt" >= current_date - ${n} - 60)
      select
        count(*) filter (where joined <= current_date - 1)::int d1e,
        count(*) filter (where joined <= current_date - 1 and exists (select 1 from a where a."userId" = u."id" and a.day = u.joined + 1))::int d1r,
        count(*) filter (where joined <= current_date - 7)::int d7e,
        count(*) filter (where joined <= current_date - 7 and exists (select 1 from a where a."userId" = u."id" and a.day between u.joined + 7 and u.joined + 13))::int d7r,
        count(*) filter (where joined <= current_date - 30)::int d30e,
        count(*) filter (where joined <= current_date - 30 and exists (select 1 from a where a."userId" = u."id" and a.day between u.joined + 30 and u.joined + 59))::int d30r
      from u`),
    pool.query<{ week: string; size: number; wk: number | null; active: number }>(`with a as (${PRACTICE}),
      u as (select "id", date_trunc('week', "createdAt")::date as week, "createdAt"::date as joined from "user" where "createdAt" >= current_date - ${n}),
      sizes as (select week, count(*)::int size from u group by week),
      act as (select u.week, ((a.day - u.joined) / 7)::int as wk, count(distinct u."id")::int active from u join a on a."userId" = u."id" and a.day >= u.joined group by 1, 2)
      select to_char(s.week, 'YYYY-MM-DD') as week, s.size, act.wk, coalesce(act.active, 0)::int active
      from sizes s left join act on act.week = s.week order by s.week desc, act.wk`),
  ]);

  const byUser = new Map<string, Record<string, unknown>>();
  for (const r of areas.rows) byUser.set(r.userId, { ...(byUser.get(r.userId) ?? {}), [r.namespace]: r.data });
  const obj = <T,>(v: unknown): T | undefined => (v && typeof v === "object" && !Array.isArray(v) ? (v as T) : undefined);
  const learners: LearnerData[] = users.rows.map((u) => {
    const a = byUser.get(u.id) ?? {};
    return {
      saved: obj(u.data) ?? null,
      premium: u.premium,
      checkpoints: obj(a.checkpoints),
      stories: obj(a.stories),
      sounds: obj(a.sounds),
      talk: Array.isArray(a.talk) ? (a.talk as LearnerData["talk"]) : undefined,
    };
  });

  const r = ret.rows[0];
  const retention: Retention = [
    { label: "Day 1", eligible: r.d1e, returned: r.d1r },
    { label: "Week 2 (days 7–13)", eligible: r.d7e, returned: r.d7r },
    { label: "Month 2 (days 30–59)", eligible: r.d30e, returned: r.d30r },
  ];

  const today = Date.parse(new Date().toISOString().slice(0, 10));
  const cohorts = new Map<string, Cohort>();
  for (const row of coh.rows) {
    const age = Math.floor((today - Date.parse(row.week)) / (7 * 86_400_000)); // whole weeks since the cohort began
    const c = cohorts.get(row.week) ?? { week: row.week, size: row.size, weeks: Array.from({ length: 9 }, (_, i) => (i <= age ? 0 : null)) };
    if (row.wk !== null && row.wk >= 0 && row.wk < 9 && c.weeks[row.wk] !== null) c.weeks[row.wk] = row.active;
    cohorts.set(row.week, c);
  }

  return { stats: summarizeLearning(learners), retention, cohorts: [...cohorts.values()] };
}
