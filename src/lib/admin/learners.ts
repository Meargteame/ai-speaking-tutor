import { pool } from "@/lib/db";
import type { Saved } from "@/lib/progressStore";
import { buildLearnerModel, lessonsFinished, type LearnerModel } from "@/lib/engine/learner";
import { DEFAULT_COURSE, getCourse, isOpenCourse, type CourseId } from "@/lib/course";
import { areaFor, COURSE_AREAS, progressArea } from "@/lib/learnerAreas";
import type { Attempt } from "@/lib/checkpointStore";
import type { Session } from "@/lib/talkStore";
import type { StoryStat } from "@/lib/storyStore";
import type { WordStat } from "@/lib/soundStore";

/** Defaults for a progress record (progressStore is client-only, so its own copy can't be imported here). */
const BLANK = { unitsDone: [], lessonsDone: {}, days: {}, streak: 0, longest: 0, lastDay: null, minutesSpoken: 0, cards: {}, reviewedOn: null, checkpointsOn: {}, speaking: [], goal: "", dailyGoal: 10, freezes: 0 } as unknown as Saved;
const toSaved = (d: Partial<Saved> | null | undefined): Saved => ({ ...BLANK, ...(d ?? {}) });
const isObj = (v: unknown): v is Partial<Saved> => !!v && typeof v === "object" && !Array.isArray(v);
/** A learner's progress in one course: the account-wide fields, with that course's lessons, cards and units. */
const courseSaved = (main: unknown, part: unknown, course: CourseId): Saved =>
  course === DEFAULT_COURSE ? toSaved(isObj(main) ? main : null) : toSaved({ ...(isObj(main) ? main : {}), unitsDone: [], lessonsDone: {}, cards: {}, ...(isObj(part) ? part : {}) });

/*
 * Learner data for the admin console. Progress lives in "progress" (jsonb, the
 * same shape as the app's Saved), the rest in "learnerData" per area. Each
 * course keeps its own lessons, cards and areas (see learnerAreas); the
 * default course's progress is the "progress" table itself, another course's
 * is the area "progress:<id>" laid over the account-wide fields. Learners
 * who never signed in exist only on their own device and aren't here.
 */

export const SORTS = { joined: "Newest", active: "Last active", minutes: "Most minutes", streak: "Longest streak" } as const;
export type Sort = keyof typeof SORTS;
export const sortOf = (v: unknown): Sort => (typeof v === "string" && v in SORTS ? (v as Sort) : "active");
export const PAGE_SIZE = 50;

export type LearnerRow = {
  id: string; name: string; email: string; joined: Date;
  lastActive: string | null; streak: number; minutes: number; lessons: number; units: number;
  premium: boolean; aiCalls: number;
  /** The course the learner has chosen in the app. */
  studying: CourseId;
};

const ORDER: Record<Sort, string> = {
  joined: `u."createdAt" desc`,
  active: `last_active desc nulls last, u."createdAt" desc`,
  minutes: `minutes desc, u."createdAt" desc`,
  streak: `streak desc, u."createdAt" desc`,
};

/** Learners matching `q` (name or email), sorted, one page at a time. */
/** Learners matching `q` (name or email), sorted, one page at a time. Lessons and units are for `course`. */
export async function listLearners(opts: { q: string; sort: Sort; page: number; days: number; pageSize?: number; course?: CourseId }): Promise<{ rows: LearnerRow[]; total: number }> {
  const courseId = opts.course ?? DEFAULT_COURSE;
  const course = getCourse(courseId);
  const size = Math.floor(opts.pageSize ?? PAGE_SIZE);
  const q = opts.q.trim().slice(0, 100);
  const where = q ? `where u."name" ilike $1 or u."email" ilike $1` : "";
  const args: unknown[] = q ? [`%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`] : [];
  args.push(progressArea(courseId));
  const partArg = `$${args.length}`;
  const n = Math.floor(opts.days);
  const { rows } = await pool.query<Omit<LearnerRow, "studying"> & { total: number; data: Partial<Saved> | null; part: Partial<Saved> | null; studying: string | null }>(
    `select u."id", u."name", u."email", u."createdAt" as joined,
        (select max(k) from jsonb_object_keys(case when jsonb_typeof(p."data"->'days') = 'object' then p."data"->'days' else '{}'::jsonb end) k) as last_active,
        coalesce((p."data"->>'longest')::int, 0) as streak,
        coalesce((p."data"->>'minutesSpoken')::float, 0) as minutes,
        p."data",
        (select ld."data" from "learnerData" ld where ld."userId" = u."id" and ld."namespace" = ${partArg}) as part,
        (select ld."data"->>'id' from "learnerData" ld where ld."userId" = u."id" and ld."namespace" = 'course') as studying,
        exists (select 1 from "entitlement" e where e."userId" = u."id" and (e."until" is null or e."until" > now())) as premium,
        coalesce((select sum(a."calls") from "aiUsage" a where a."subject" = 'u:' || u."id" and a."day" > current_date - ${n}), 0)::int as "aiCalls",
        count(*) over ()::int as total
      from "user" u left join "progress" p on p."userId" = u."id"
      ${where}
      order by ${ORDER[opts.sort]}
      limit ${size} offset ${Math.max(0, opts.page - 1) * size}`,
    args,
  );
  return {
    total: rows[0]?.total ?? 0,
    rows: rows.map((r) => {
      const s = courseSaved(r.data, r.part, courseId);
      return { id: r.id, name: r.name, email: r.email, joined: r.joined, lastActive: (r as unknown as { last_active: string | null }).last_active, streak: r.streak, minutes: r.minutes, lessons: lessonsFinished(s, course.units), units: s.unitsDone.length, premium: r.premium, aiCalls: r.aiCalls, studying: isOpenCourse(r.studying) ? r.studying : DEFAULT_COURSE };
    }),
  };
}

export type LearnerDetail = {
  course: CourseId;
  user: { id: string; name: string; email: string; joined: Date; verified: boolean };
  saved: Saved;
  premium: { plan: string; until: Date | null; since: Date } | null;
  model: LearnerModel;
  checkpoints: { unit: string; attempts: Attempt[] }[];
  talk: Session[];
  stories: Record<string, StoryStat>;
  translations: number;
  facts: number;
  friends: number;
  aiByDay: { day: string; calls: number }[];
  lastSeen: Date | null;
  history: { at: Date; adminEmail: string; action: string; detail: Record<string, unknown> | null }[];
};

export async function getLearner(id: string, days: number, courseId: CourseId = DEFAULT_COURSE): Promise<LearnerDetail | null> {
  const course = getCourse(courseId);
  const n = Math.floor(days);
  const [u, p, ld, ent, fr, ai, seen] = await Promise.all([
    pool.query<{ id: string; name: string; email: string; createdAt: Date; emailVerified: boolean }>(`select "id","name","email","createdAt","emailVerified" from "user" where "id" = $1`, [id]),
    pool.query<{ data: Partial<Saved> }>(`select "data" from "progress" where "userId" = $1`, [id]),
    pool.query<{ namespace: string; data: unknown }>(`select "namespace","data" from "learnerData" where "userId" = $1`, [id]),
    pool.query<{ plan: string; until: Date | null; createdAt: Date }>(`select "plan","until","createdAt" from "entitlement" where "userId" = $1 and ("until" is null or "until" > now()) order by "createdAt" desc limit 1`, [id]),
    pool.query<{ n: number }>(`select count(*)::int n from "friendship" where "userId" = $1`, [id]),
    pool.query<{ day: string; calls: number }>(`select to_char(s.d, 'YYYY-MM-DD') as day, coalesce(a."calls", 0)::int as calls
        from generate_series(current_date - ${n - 1}, current_date, interval '1 day') s(d)
        left join "aiUsage" a on a."day" = s.d::date and a."subject" = 'u:' || $1 order by s.d`, [id]),
    pool.query<{ at: Date | null }>(`select max("updatedAt") as at from "session" where "userId" = $1`, [id]),
  ]);
  const history = await pool.query<LearnerDetail["history"][number]>(`select "at","adminEmail","action","detail" from "adminAction" where "targetUserId" = $1 order by "at" desc limit 20`, [id])
    .then((r) => r.rows).catch(() => []); // table not created yet
  const user = u.rows[0];
  if (!user) return null;
  const all = Object.fromEntries(ld.rows.map((r) => [r.namespace, r.data]));
  const saved = courseSaved(p.rows[0]?.data, all[progressArea(courseId)], courseId);
  // This course's areas by their plain names; "memory" is about the learner, so it's shared.
  const area: Record<string, unknown> = { ...Object.fromEntries(COURSE_AREAS.map((b) => [b, all[areaFor(b, courseId)]])), memory: all.memory };
  const arr = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
  const obj = <T,>(v: unknown): T => (v && typeof v === "object" && !Array.isArray(v) ? (v as T) : ({} as T));
  const sounds = obj<{ words?: Record<string, WordStat>; ear?: Record<string, { tries: number; right: number }>; passed?: Record<string, number> }>(area.sounds);
  const stories = obj<Record<string, StoryStat>>(area.stories);
  const cps = obj<Record<string, Attempt[]>>(area.checkpoints);
  const talk = arr<Session>(area.talk);
  const memory = area.memory;
  const model = buildLearnerModel({
    course,
    saved,
    sounds: { words: sounds.words ?? {}, ear: sounds.ear ?? {}, passed: sounds.passed ?? {} },
    stories, checkpoints: cps, talk,
  }, new Date().toISOString().slice(0, 10));
  const e = ent.rows[0];
  return {
    course: courseId,
    user: { id: user.id, name: user.name, email: user.email, joined: user.createdAt, verified: user.emailVerified },
    saved,
    premium: e ? { plan: e.plan, until: e.until, since: e.createdAt } : null,
    model,
    checkpoints: Object.entries(cps).map(([unit, attempts]) => ({ unit, attempts: arr<Attempt>(attempts) })).sort((a, b) => Number(a.unit) - Number(b.unit)),
    talk,
    stories,
    translations: arr(area.translations).length,
    facts: Array.isArray(memory) ? memory.length : memory && typeof memory === "object" ? Object.keys(memory).length : 0,
    friends: fr.rows[0]?.n ?? 0,
    aiByDay: ai.rows,
    lastSeen: seen.rows[0]?.at ?? null,
    history,
  };
}
