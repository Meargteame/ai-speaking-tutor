import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CoursePicker, RangePicker } from "@/components/admin/AdminNav";
import { BarChart, Kpi } from "@/components/admin/Charts";
import { LearnerActions } from "@/components/admin/LearnerActions";
import { courseOf, rangeOf, requireAdmin } from "@/lib/admin/access";
import { getLearner } from "@/lib/admin/learners";
import { lessonsFinished, type SkillId } from "@/lib/engine/learner";
import { COURSES, DEFAULT_COURSE, getCourse } from "@/lib/course";
import { cx } from "@/lib/cx";

export const metadata: Metadata = { title: "Learner" };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ range?: string | string[]; course?: string | string[] }> };

export default function LearnerPage(props: Props) {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <Learner {...props} />
    </Suspense>
  );
}

const SKILL: Record<SkillId, string> = { speaking: "Speaking", pronunciation: "Pronunciation", listening: "Listening", vocabulary: "Vocabulary", conversation: "Conversation", habit: "Habit" };
const TREND = { up: "▲ improving", down: "▼ slipping", flat: "steady" } as const;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dayLabel = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8, 10))}`;
const date = (d: Date | string | null) => (d ? new Date(d).toISOString().slice(0, 10) : "—");
const panel = "rounded-2xl border-2 border-line bg-surface p-5";
const th = "px-3 py-2 text-left text-sm font-bold text-ink-muted whitespace-nowrap";
const td = "px-3 py-2 tabular-nums whitespace-nowrap";
const ACTIONS: Record<string, string> = { "premium.grant": "Gave or extended Premium", "premium.remove": "Removed Premium", "progress.reset": "Reset progress", "data.export": "Exported data", "account.delete": "Deleted account", "account.self_delete": "Learner deleted their own account" };

async function Learner({ params, searchParams }: Props) {
  const me = await requireAdmin();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const range = await rangeOf(sp.range);
  const course = courseOf(sp.course);
  let l;
  try {
    l = await getLearner(decodeURIComponent(id), range, course);
  } catch (e) {
    return <p className="rounded-2xl bg-warning-soft p-4">Couldn’t load this learner ({(e as Error).message}).</p>;
  }
  if (!l) notFound();
  const { user, saved, model, premium } = l;

  const today = new Date();
  const minutes = Array.from({ length: range }, (_, k) => {
    const d = new Date(today.getTime() - (range - 1 - k) * 86_400_000).toISOString().slice(0, 10);
    return { label: dayLabel(d), value: Number(saved.days?.[d] ?? 0) };
  });
  const cards = Object.values(saved.cards ?? {});
  const attempts = l.checkpoints.reduce((n, c) => n + c.attempts.length, 0);
  const talkMinutes = l.talk.reduce((n, s) => n + (s.minutes ?? 0), 0);
  const talkFixes = l.talk.reduce((n, s) => n + (s.fixes?.length ?? 0), 0);
  const storiesRead = Object.values(l.stories).filter((s) => s.tries > 0).length;

  return (
    <>
      <Link href={`/admin/learners?range=${range}${course !== DEFAULT_COURSE ? `&course=${course}` : ""}`} className="text-sm text-ink-muted underline hover:text-ink">← All learners</Link>
      <header className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="flex flex-wrap items-center gap-3 font-display text-3xl">
            {user.name || "(no name)"}
            {premium ? <span className="rounded-full bg-primary-soft px-3 py-1 font-sans text-sm font-bold text-accent-ink">★ Premium · {premium.plan}</span> : <span className="rounded-full bg-surface-2 px-3 py-1 font-sans text-sm font-bold text-ink-muted">Free</span>}
          </h1>
          <p className="mt-1 text-ink-muted">
            {user.email}{user.verified ? "" : " (not verified)"} · Joined {date(user.joined)} · Last signed in {date(l.lastSeen)}
            {premium && ` · Premium since ${date(premium.since)}${premium.until ? `, until ${date(premium.until)}` : ""}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CoursePicker value={course} courses={COURSES.map((c) => ({ id: c.meta.id, language: c.meta.language }))} />
          <RangePicker value={range} />
        </div>
      </header>

      <section aria-label="Progress" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <Kpi label="Level" value={null} text={model.level.label} hint={`${Math.round(model.level.fraction * 100)}% of A1`} />
        <Kpi label="Lessons finished" value={lessonsFinished(saved, getCourse(course).units)} hint={`${saved.unitsDone?.length ?? 0} unit checkpoints passed`} />
        <Kpi label="Minutes practised" value={saved.minutesSpoken ?? 0} format="min" hint={`Goal ${saved.dailyGoal ?? 10} min a day`} />
        <Kpi label="Streak" value={saved.streak ?? 0} hint={`Best ever ${saved.longest ?? 0} days`} />
        <Kpi label="Phrases in review" value={cards.length} hint={`${cards.filter((c) => c.stage >= 2).length} well known`} />
        <Kpi label="Checkpoint tries" value={attempts} />
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <BarChart title="Minutes practised per day" data={minutes} format="min" />
        <BarChart title="AI calls per day" data={l.aiByDay.map((x) => ({ label: dayLabel(x.day), value: x.calls }))} note="Checkpoint, free talk and translator" />
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[3fr_2fr]">
        <div className={panel}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-xl">Skills</h2>
            <span className="text-sm text-ink-muted">{model.nextFocus ? `Focus next: ${SKILL[model.nextFocus]}` : "Not enough practice to judge yet"}</span>
          </div>
          <ul className="mt-4 grid gap-4">
            {(Object.keys(SKILL) as SkillId[]).map((k) => {
              const s = model.skills[k];
              return (
                <li key={k}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-bold">{SKILL[k]}</span>
                    <span className="text-sm text-ink-muted tabular-nums">
                      {s.score === null ? "Not enough data" : `${s.score} / 100`}{s.trend ? ` · ${TREND[s.trend]}` : ""} · {s.evidence} results
                    </span>
                  </div>
                  <div role="meter" aria-label={SKILL[k]} aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.score ?? 0} className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-2">
                    {s.score !== null && <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(2, s.score)}%` }} />}
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{s.note}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className={panel}>
          <h2 className="font-display text-xl">Weak spots</h2>
          {model.weakSpots.length === 0 ? <p className="mt-3 text-ink-muted">None found yet.</p> : (
            <ul className="mt-3 grid gap-2">
              {model.weakSpots.slice(0, 12).map((w) => (
                <li key={w.kind + w.id} className="rounded-xl bg-surface-2 px-3 py-2">
                  <p className="font-bold"><span className="mr-2 text-xs uppercase tracking-wide text-ink-muted">{w.kind}</span>{w.label}</p>
                  <p className="text-sm text-ink-muted">{w.detail}</p>
                </li>
              ))}
            </ul>
          )}
          <h2 className="mt-6 font-display text-xl">Other activity</h2>
          <dl className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
            <dt className="text-ink-muted">Stories read</dt><dd className="tabular-nums">{storiesRead}</dd>
            <dt className="text-ink-muted">Translations saved</dt><dd className="tabular-nums">{l.translations}</dd>
            <dt className="text-ink-muted">Friends</dt><dd className="tabular-nums">{l.friends}</dd>
            <dt className="text-ink-muted">Things the tutor remembers</dt><dd className="tabular-nums">{l.facts}</dd>
          </dl>
        </div>
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className={cx(panel, "overflow-x-auto")}>
          <h2 className="font-display text-xl">Checkpoints</h2>
          {attempts === 0 ? <p className="mt-3 text-ink-muted">No checkpoint tries synced.</p> : (
            <table className="mt-3 w-full">
              <thead><tr className="border-b-2 border-line"><th className={th}>Unit</th><th className={th}>Date</th><th className={th}>Mode</th><th className={th}>Score</th><th className={th}>Tasks</th><th className={th}>Hints</th><th className={th}>Fixes</th></tr></thead>
              <tbody>
                {l.checkpoints.flatMap((c) => c.attempts.slice(-5).reverse().map((a, i) => (
                  <tr key={c.unit + i} className="border-b border-line last:border-0">
                    <td className={td}>{c.unit}</td><td className={td}>{date(a.at)}</td><td className={td}>{a.mode}{a.ai ? "" : " (scripted)"}</td>
                    <td className={td}>{a.score}{saved.unitsDone?.includes(Number(c.unit)) && i === 0 ? " ✓" : ""}</td><td className={td}>{a.tasks}/{a.total}</td><td className={td}>{a.hints}</td><td className={td}>{a.fixes}</td>
                  </tr>
                )))}
              </tbody>
            </table>
          )}
        </div>
        <div className={cx(panel, "overflow-x-auto")}>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-xl">Free talk</h2>
            <span className="text-sm text-ink-muted tabular-nums">{l.talk.length} sessions · {talkMinutes} min · {talkFixes} corrections</span>
          </div>
          {l.talk.length === 0 ? <p className="mt-3 text-ink-muted">No free-talk sessions synced.</p> : (
            <table className="mt-3 w-full">
              <thead><tr className="border-b-2 border-line"><th className={th}>Date</th><th className={th}>Topic</th><th className={th}>Turns</th><th className={th}>Minutes</th><th className={th}>Goals</th><th className={th}>Fixes</th></tr></thead>
              <tbody>
                {l.talk.slice(0, 10).map((s, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className={td}>{date(s.at)}</td><td className="px-3 py-2">{s.title}</td><td className={td}>{s.turns}</td><td className={td}>{s.minutes}</td>
                    <td className={td}>{s.goalsTotal ? `${s.goalsMet}/${s.goalsTotal}` : "—"}</td><td className={td}>{s.fixes?.length ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
      <section className="mt-4 grid gap-4 xl:grid-cols-[3fr_2fr]">
        <LearnerActions userId={user.id} email={user.email} isSelf={user.email.toLowerCase() === me.email.toLowerCase()}
          premium={premium ? { plan: premium.plan, until: premium.until ? new Date(premium.until).toISOString() : null } : null} />
        <div className={panel}>
          <h2 className="font-display text-xl">Admin history</h2>
          {l.history.length === 0 ? <p className="mt-3 text-ink-muted">No admin has changed this account.</p> : (
            <ul className="mt-3 grid gap-2">
              {l.history.map((h, i) => (
                <li key={i} className="rounded-xl bg-surface-2 px-3 py-2">
                  <p className="font-bold">{ACTIONS[h.action] ?? h.action}{h.detail && "days" in h.detail ? ` · ${h.detail.days === "forever" ? "no end date" : `${h.detail.days} days`}` : ""}</p>
                  <p className="text-sm text-ink-muted">{new Date(h.at).toISOString().slice(0, 16).replace("T", " ")} UTC · {h.adminEmail}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
