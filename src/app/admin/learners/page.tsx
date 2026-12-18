import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Downloads } from "@/components/admin/Downloads";
import { CoursePicker, RangePicker } from "@/components/admin/AdminNav";
import { courseOf, rangeOf, requireAdmin } from "@/lib/admin/access";
import { COURSES, DEFAULT_COURSE, getCourse } from "@/lib/course";
import { PAGE_SIZE, SORTS, listLearners, sortOf, type Sort } from "@/lib/admin/learners";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Learners" };

type Search = { range?: string | string[]; course?: string | string[]; q?: string | string[]; sort?: string | string[]; page?: string | string[]; deleted?: string | string[] };
type Props = { searchParams: Promise<Search> };

export default function LearnersPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Learners searchParams={searchParams} />
    </Suspense>
  );
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const date = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (day: string | null) => {
  if (!day) return "Never";
  const diff = Math.round((Date.parse(new Date().toISOString().slice(0, 10)) - Date.parse(day)) / 86_400_000);
  return diff <= 0 ? "Today" : diff === 1 ? "Yesterday" : `${diff} days ago`;
};
const th = "px-3 py-2.5 text-left text-sm font-bold text-ink-muted whitespace-nowrap";
const td = "px-3 py-2.5 tabular-nums whitespace-nowrap";

async function Learners({ searchParams }: Props) {
  await requireAdmin();
  const sp = await searchParams;
  const range = await rangeOf(sp.range);
  const course = courseOf(sp.course);
  const { language } = getCourse(course).meta;
  const several = COURSES.length > 1;
  const q = one(sp.q);
  const sort = sortOf(one(sp.sort));
  const page = Math.max(1, Number(one(sp.page)) || 1);
  const link = (over: Partial<{ q: string; sort: Sort; page: number }>) => {
    const p = new URLSearchParams({ range: String(range) });
    if (course !== DEFAULT_COURSE) p.set("course", course);
    const nq = over.q ?? q, ns = over.sort ?? sort, np = over.page ?? 1;
    if (nq) p.set("q", nq);
    if (ns !== "active") p.set("sort", ns);
    if (np > 1) p.set("page", String(np));
    return `/admin/learners?${p}`;
  };

  let data;
  try {
    data = await listLearners({ q, sort, page, days: range, course });
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Couldn’t load learners ({(e as Error).message}).</p>;
  }
  const { rows, total } = data;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Learners</h1>
          <p className="mt-1 text-ink-muted">{total.toLocaleString("en-US")} {q ? "matching" : "signed-up"} learners. Guests who never signed in aren’t listed. AI calls are for the last {range} days.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Downloads items={[{ kind: "learners", label: q ? "CSV (these results)" : "CSV", days: range, extra: { ...(q ? { q } : {}), sort, course } }]} />
          <CoursePicker value={course} courses={COURSES.map((c) => ({ id: c.meta.id, language: c.meta.language }))} />
          <RangePicker value={range} />
        </div>
      </header>

      {one(sp.deleted) === "1" && <p role="status" className="mt-4 rounded-xl bg-primary-soft px-4 py-2.5 font-bold text-accent-ink">✓ Account deleted.</p>}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <form action="/admin/learners" className="flex min-w-[260px] flex-1 gap-2">
          <input type="hidden" name="range" value={range} />
          {sort !== "active" && <input type="hidden" name="sort" value={sort} />}
          <input name="q" defaultValue={q} placeholder="Search name or email" aria-label="Search learners"
            className="min-w-0 flex-1 rounded-xl border-2 border-line bg-surface px-4 py-2.5 outline-none focus:border-primary" />
          <button className="rounded-xl bg-primary px-4 py-2.5 font-bold text-on-primary">Search</button>
          {q && <Link href={link({ q: "" })} className="self-center text-sm text-ink-muted underline">Clear</Link>}
        </form>
        <div role="group" aria-label="Sort" className="flex flex-wrap gap-1">
          {(Object.keys(SORTS) as Sort[]).map((k) => (
            <Link key={k} href={link({ sort: k })} aria-current={k === sort ? "true" : undefined}
              className={cx("rounded-lg px-3 py-1.5 text-sm font-bold", k === sort ? "bg-primary-soft text-accent-ink" : "text-ink-muted hover:text-ink")}>{SORTS[k]}</Link>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border-2 border-line bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-line">
              <th className={th}>Learner</th><th className={th}>Joined</th><th className={th}>Last practised</th>{several && <th className={th}>Studying</th>}<th className={th}>{several ? `${language} lessons` : "Lessons"}</th><th className={th}>Units passed</th>
              <th className={th}>Minutes</th><th className={th}>Best streak</th><th className={th}>AI calls</th><th className={th}>Plan</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && <tr><td className={td} colSpan={several ? 10 : 9}>{q ? `No learners match “${q}”.` : "No learners yet."}</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0 hover:bg-surface-2">
                <td className="px-3 py-2.5">
                  <Link href={`/admin/learners/${encodeURIComponent(r.id)}?range=${range}${course !== DEFAULT_COURSE ? `&course=${course}` : ""}`} className="font-bold hover:underline">{r.name || "(no name)"}</Link>
                  <p className="text-sm text-ink-muted">{r.email}</p>
                </td>
                <td className={td}>{date(r.joined)}</td>
                <td className={td}>{daysAgo(r.lastActive)}</td>
                {several && <td className={td}>{getCourse(r.studying).meta.language}</td>}
                <td className={td}>{r.lessons}</td>
                <td className={td}>{r.units}</td>
                <td className={td}>{Math.round(r.minutes).toLocaleString("en-US")}</td>
                <td className={td}>{r.streak}</td>
                <td className={td}>{r.aiCalls.toLocaleString("en-US")}</td>
                <td className={td}>{r.premium ? <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-sm font-bold text-accent-ink">★ Premium</span> : <span className="text-ink-muted">Free</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-4 flex items-center justify-between text-sm">
          {page > 1 ? <Link href={link({ page: page - 1 })} className="font-bold underline">← Previous</Link> : <span />}
          <span className="text-ink-muted">Page {page} of {pages}</span>
          {page < pages ? <Link href={link({ page: page + 1 })} className="font-bold underline">Next →</Link> : <span />}
        </nav>
      )}
    </>
  );
}
