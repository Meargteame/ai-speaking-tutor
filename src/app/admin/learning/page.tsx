import type { Metadata } from "next";
import { Suspense } from "react";
import { Downloads } from "@/components/admin/Downloads";
import { CoursePicker, RangePicker } from "@/components/admin/AdminNav";
import { courseOf, rangeOf, requireAdmin } from "@/lib/admin/access";
import { COURSES, getCourse } from "@/lib/course";
import { getLearning } from "@/lib/admin/learning";
import type { Step } from "@/lib/admin/learningStats";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Learning quality" };

type Props = { searchParams: Promise<{ range?: string | string[]; course?: string | string[] }> };

export default function LearningPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Learning searchParams={searchParams} />
    </Suspense>
  );
}

const panel = "rounded-2xl border-2 border-line bg-surface p-5";
const th = "px-3 py-2 text-left text-sm font-bold text-ink-muted whitespace-nowrap";
const td = "px-3 py-2 tabular-nums whitespace-nowrap";
const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "—");
const num = (v: number | null, digits = 0) => (v === null ? "—" : v.toFixed(digits));
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}`;

/** Horizontal bars, one per step, each labelled with its count and share of the first step. */
function Steps({ steps, of, label }: { steps: Step[]; of: number; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-2.5">
      {steps.map((s, i) => (
        <li key={s.label + i} className="grid grid-cols-[minmax(120px,190px)_1fr_auto] items-center gap-3">
          <span className="truncate text-sm" title={s.label}>{s.label}</span>
          <div className="h-5 overflow-hidden rounded-r-[4px] bg-surface-2" aria-hidden>
            <div className="h-full rounded-r-[4px] bg-primary" style={{ width: `${of ? (s.count / of) * 100 : 0}%`, minWidth: s.count ? 2 : 0 }} />
          </div>
          <span className="w-24 text-right text-sm tabular-nums"><strong>{s.count}</strong> <span className="text-ink-muted">· {pct(s.count, of)}</span></span>
        </li>
      ))}
    </ol>
  );
}

async function Learning({ searchParams }: Props) {
  await requireAdmin();
  const sp = await searchParams;
  const range = await rangeOf(sp.range);
  const course = courseOf(sp.course);
  const { htmlLang: lang, language } = getCourse(course).meta;
  let data;
  try {
    data = await getLearning(range, course);
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Couldn’t load learning data ({(e as Error).message}).</p>;
  }
  const { stats, retention, cohorts } = data;
  const signups = stats.funnel[0].count;
  const hardestSounds = [...stats.sounds].filter((s) => s.tries > 0).sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100));

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Learning quality</h1>
          <p className="mt-1 text-ink-muted">Is Voquilo working? Built from {stats.learners.toLocaleString("en-US")} signed-in learners’ synced progress{COURSES.length > 1 ? ` in ${language}` : ""}. Retention and cohorts count practice in any course. Cohorts cover sign-ups from the last {range} days, and retention the last {range + 60} (so a return after 30–59 days can be measured). Everything else is all-time.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Downloads items={[{ kind: "checkpoints", label: "Checkpoints CSV", days: range, extra: { course } }, { kind: "cohorts", label: "Cohorts CSV", days: range }]} />
          <CoursePicker value={course} courses={COURSES.map((c) => ({ id: c.meta.id, language: c.meta.language }))} />
          <RangePicker value={range} />
        </div>
      </header>

      <section aria-label="Retention" className="mt-6 grid gap-4 md:grid-cols-3">
        {retention.map((r) => (
          <div key={r.label} className="rounded-2xl border-2 border-line bg-surface p-4">
            <p className="text-sm text-ink-muted">Came back · {r.label}</p>
            <p className="mt-1 font-display text-3xl tabular-nums">{pct(r.returned, r.eligible)}</p>
            <p className="mt-1 text-sm text-ink-muted">{r.eligible ? `${r.returned} of ${r.eligible} learners who joined long enough ago` : "No one has joined long enough ago yet"}</p>
          </div>
        ))}
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className={panel}>
          <h2 className="font-display text-xl">From sign-up to A1</h2>
          <p className="mb-4 text-sm text-ink-muted">Share of everyone who signed up.</p>
          <Steps steps={stats.funnel} of={signups} label="Funnel" />
        </div>
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Weekly cohorts</h2>
          <p className="text-sm text-ink-muted">Of the learners who joined each week, the share who practised in each week after.</p>
          {cohorts.length === 0 ? <p className="mt-4 text-ink-muted">No sign-ups in this period.</p> : (
            <table className="mt-3 w-full text-sm">
              <thead><tr><th className={th}>Joined</th><th className={th}>People</th>{Array.from({ length: 9 }, (_, i) => <th key={i} className={cx(th, "text-center")}>W{i}</th>)}</tr></thead>
              <tbody>
                {cohorts.map((c) => (
                  <tr key={c.week}>
                    <td className={td}>{dayLabel(c.week)}</td><td className={td}>{c.size}</td>
                    {c.weeks.map((v, i) => {
                      const share = v === null ? null : c.size ? v / c.size : 0;
                      return (
                        <td key={i} className="p-0.5 text-center">
                          {share === null ? <span className="block py-1.5 text-faint">·</span> : (
                            <span className={cx("block rounded-md py-1.5 tabular-nums", share >= 0.5 && "text-on-primary")}
                              style={{ background: `color-mix(in srgb, var(--color-primary) ${Math.round(8 + share * 92)}%, var(--color-surface))` }}
                              title={`${v} of ${c.size}`}>{Math.round(share * 100)}%</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className={cx(panel, "mt-4")}>
        <h2 className="font-display text-xl">Where learners stop</h2>
        <p className="mb-4 text-sm text-ink-muted">How many learners finished each lesson, as a share of sign-ups. A big drop between two lessons points at the harder one.</p>
        <div className="grid gap-6 xl:grid-cols-3">
          {stats.lessons.map((u) => (
            <div key={u.unit}>
              <h3 className="mb-2 font-bold">Unit {u.unit} · {u.title}</h3>
              <Steps steps={u.steps} of={signups} label={`Unit ${u.unit} lessons`} />
            </div>
          ))}
        </div>
      </section>

      <section className={cx(panel, "mt-4 overflow-x-auto")}>
        <h2 className="font-display text-xl">Checkpoints</h2>
        <p className="text-sm text-ink-muted">Pass mark 60. Hints and corrections are per try; a high number means the unit isn’t preparing learners well enough.</p>
        <table className="mt-3 w-full">
          <thead><tr className="border-b-2 border-line"><th className={th}>Unit</th><th className={th}>Tried</th><th className={th}>Passed</th><th className={th}>Pass rate</th><th className={th}>Tries</th><th className={th}>Avg score</th><th className={th}>Tries to pass</th><th className={th}>Hints</th><th className={th}>Corrections</th><th className={th}>With AI</th></tr></thead>
          <tbody>
            {stats.checkpoints.map((c) => (
              <tr key={c.unit} className="border-b border-line last:border-0">
                <td className="px-3 py-2"><strong>Unit {c.unit}</strong> <span className="text-sm text-ink-muted">{c.title}</span></td>
                <td className={td}>{c.tried}</td><td className={td}>{c.passed}</td><td className={td}>{pct(c.passed, c.tried)}</td><td className={td}>{c.attempts}</td>
                <td className={td}>{num(c.avgScore)}</td><td className={td}>{num(c.triesToPass, 1)}</td><td className={td}>{num(c.avgHints, 1)}</td><td className={td}>{num(c.avgFixes, 1)}</td>
                <td className={td}>{c.aiShare === null ? "—" : `${Math.round(c.aiShare)}%`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Stories</h2>
          <p className="text-sm text-ink-muted">“Understood” means a best quiz score of 67% or more.</p>
          <table className="mt-3 w-full">
            <thead><tr className="border-b-2 border-line"><th className={th}>Story</th><th className={th}>Readers</th><th className={th}>Avg best</th><th className={th}>Understood</th><th className={th}>Read aloud</th></tr></thead>
            <tbody>
              {stats.stories.map((s) => (
                <tr key={s.id} className="border-b border-line last:border-0">
                  <td className="px-3 py-2">{s.title} <span className="text-sm text-ink-muted">Unit {s.unit}</span></td>
                  <td className={td}>{s.readers}</td><td className={td}>{s.avgBest === null ? "—" : `${Math.round(s.avgBest)}%`}</td>
                  <td className={td}>{s.readers ? `${s.understood} (${pct(s.understood, s.readers)})` : "—"}</td><td className={td}>{s.readAloud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Sounds, hardest first</h2>
          <p className="text-sm text-ink-muted">“Struggling” means 3+ tries and under 60% right on that sound’s words.</p>
          {hardestSounds.length === 0 ? <p className="mt-3 text-ink-muted">No sound clinic practice synced yet.</p> : (
            <table className="mt-3 w-full">
              <thead><tr className="border-b-2 border-line"><th className={th}>Sound</th><th className={th}>Learners</th><th className={th}>Tries</th><th className={th}>Right</th><th className={th}>Struggling</th></tr></thead>
              <tbody>
                {hardestSounds.map((s) => (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className="px-3 py-2">{s.title}</td><td className={td}>{s.learners}</td><td className={td}>{s.tries}</td>
                    <td className={td}>{s.accuracy === null ? "—" : `${Math.round(s.accuracy)}%`}</td><td className={td}>{s.struggling ? `${s.struggling} (${pct(s.struggling, s.learners)})` : "0"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Most-corrected in free talk</h2>
          <p className="text-sm text-ink-muted">What the AI corrected most, by how many learners needed it. Candidates for a lesson or a tip.</p>
          {stats.fixes.length === 0 ? <p className="mt-3 text-ink-muted">No corrections synced yet.</p> : (
            <table className="mt-3 w-full">
              <thead><tr className="border-b-2 border-line"><th className={th}>Correct form</th><th className={th}>Learners</th><th className={th}>Times</th><th className={th}>Typical mistake</th></tr></thead>
              <tbody>
                {stats.fixes.map((f) => (
                  <tr key={f.phrase} className="border-b border-line last:border-0">
                    <td className="px-3 py-2"><span lang={lang} className="font-bold">{f.phrase}</span> <span className="text-sm text-ink-muted">{f.en}</span></td>
                    <td className={td}>{f.learners}</td><td className={td}>{f.times}</td><td lang={lang} className="px-3 py-2 text-ink-muted">“{f.example}”</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Most-missed in review</h2>
          <p className="text-sm text-ink-muted">Phrases learners keep getting wrong in daily review.</p>
          {stats.missed.length === 0 ? <p className="mt-3 text-ink-muted">No missed review phrases yet.</p> : (
            <table className="mt-3 w-full">
              <thead><tr className="border-b-2 border-line"><th className={th}>Phrase</th><th className={th}>Learners</th><th className={th}>Misses</th></tr></thead>
              <tbody>
                {stats.missed.map((m) => (
                  <tr key={m.phrase} className="border-b border-line last:border-0">
                    <td className="px-3 py-2"><span lang={lang} className="font-bold">{m.phrase}</span> <span className="text-sm text-ink-muted">{m.en}</span></td>
                    <td className={td}>{m.learners}</td><td className={td}>{m.misses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </>
  );
}
