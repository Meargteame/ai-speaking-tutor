"use client";

import { Button } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { cx } from "@/lib/cx";
import { profile } from "@/lib/mock/course";
import { setPrefs, useCourse } from "@/lib/progressStore";
import { speak } from "@/lib/speak";
import { Buddy } from "@/components/buddy/Buddy";
import { AppPage, Chip, panel } from "./ui";

export function ProgressScreen() {
  const { progress, today, units } = useCourse();
  const streakOn = today.showStreak;
  const setStreakOn = (v: boolean) => setPrefs({ showStreak: v });
  const p = progress;
  const max = Math.max(...p.minutesByDay.map((d) => d.m));
  const done = units.filter((u) => u.status === "done");
  return (
    <AppPage current="progress" wide>
      <section className="relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[28px] border-2 border-line px-6 py-5 shadow-[0_4px_0_var(--color-line)]" style={{ background: "linear-gradient(120deg, var(--tint-blue), var(--tint-peach))" }}>
        <Buddy kind="maya" mood="grin" pose="cheer" className="w-28 shrink-0 sm:w-36" />
        <div className="min-w-[14rem] flex-1">
          <h1 className="font-display text-4xl leading-[1.05] text-balance sm:text-5xl">{p.streak} days in a row!</h1>
          <p className="mt-2 text-lg">You can now do {done.length} things in Spanish. Keep going, every minute counts.</p>
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "mic" as const, n: `${p.minutesSpoken} min`, l: "spoken so far" },
          { icon: "book" as const, n: `${p.phrasesMastered}`, l: "phrases mastered" },
          { icon: "target" as const, n: `${p.checkpointsPassed} of ${p.checkpointsTotal}`, l: "checkpoints passed" },
          ...(streakOn ? [{ icon: "flame" as const, n: `${p.streak} days`, l: `streak · best ${p.longest}` }] : [{ icon: "check" as const, n: `${today.minutes}/${today.goal} min`, l: "today’s goal" }]),
        ].map((s, n) => (
          <section key={s.l} className={cx(panel, "flex items-center gap-4 p-5")} style={{ background: ["var(--tint-pink)", "var(--tint-green)", "var(--tint-peach)", "var(--tint-peach)"][n] }}>
            <ClayIcon name={s.icon} size={52} />
            <div><p className="font-display text-3xl leading-none">{s.n}</p><p className="mt-1 text-ink-muted">{s.l}</p></div>
          </section>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className={cx(panel, "lg:col-span-7")} aria-labelledby="min-title">
          <h2 id="min-title" className="font-display text-2xl">Speaking minutes this week</h2>
          <p className="text-ink-muted">Daily goal {today.goal} minutes. The skip day keeps your streak safe.</p>
          <ul className="mt-6 flex h-44 items-end gap-3">
            {p.minutesByDay.map((d) => (
              <li key={d.d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-sm">{"skip" in d && d.skip ? "skip" : d.m}</span>
                <span className={cx("w-full rounded-t-lg", "skip" in d && d.skip ? "bg-surface-2" : d.m >= today.goal ? "bg-primary" : "bg-[#b9a4ff]")} style={{ height: Math.max(6, (d.m / max) * 110) }} />
                <span className="text-sm text-ink-muted">{d.d}</span>
              </li>
            ))}
          </ul>
          <label className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
            <span>
              <span className="block">Show my streak</span>
              <span className="block text-sm text-ink-muted">Turn it off if streaks add pressure. Your daily goal stays.</span>
            </span>
            <button type="button" role="switch" aria-checked={streakOn} onClick={() => setStreakOn(!streakOn)} className={cx("relative shrink-0 rounded-full transition-colors", streakOn ? "bg-primary" : "bg-control")} style={{ width: 56, height: 32 }}>
              <span className="absolute top-1 size-6 rounded-full bg-surface transition-[left]" style={{ left: streakOn ? 32 : 4 }} />
            </button>
          </label>
        </section>

        <section className={cx(panel, "lg:col-span-5")} aria-labelledby="pron-title">
          <h2 id="pron-title" className="font-display text-2xl">Pronunciation over time</h2>
          <p className="text-ink-muted">From {p.pronunciation[0]} to {p.pronunciation[p.pronunciation.length - 1]} out of 100.</p>
          <svg viewBox="0 0 300 140" role="img" aria-label={`Pronunciation score rising from ${p.pronunciation[0]} to ${p.pronunciation[p.pronunciation.length - 1]} over six weeks`} className="mt-4 h-auto w-full">
            {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2="300" y1={20 + g * 35} y2={20 + g * 35} stroke="var(--color-line)" />)}
            <polyline fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" stroke="var(--color-primary)" points={p.pronunciation.map((v, k) => `${10 + k * 56},${130 - ((v - 40) / 40) * 110}`).join(" ")} />
            {p.pronunciation.map((v, k) => <circle key={k} cx={10 + k * 56} cy={130 - ((v - 40) / 40) * 110} r="5" fill="var(--color-surface)" stroke="var(--color-primary)" strokeWidth="2.5" />)}
          </svg>
          <div className="mt-1 flex justify-between text-sm text-ink-muted"><span>Week 1</span><span>Week 6</span></div>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className={cx(panel, "lg:col-span-6")} aria-labelledby="cando">
          <h2 id="cando" className="font-display text-2xl">Things I can now do</h2>
          <ul className="mt-4 grid gap-2">
            {done.map((u) => (
              <li key={u.id} className="flex items-center gap-3 rounded-xl bg-success-soft px-4 py-3 text-success"><Icon name="check" size={18} strokeWidth={2.75} />“{u.canDo}”</li>
            ))}
            {units.filter((u) => u.status !== "done").map((u) => (
              <li key={u.id} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3 text-ink-muted"><Icon name="lock" size={16} />“{u.canDo}”</li>
            ))}
          </ul>
        </section>

        <section className={cx(panel, "lg:col-span-6")} aria-labelledby="ba">
          <h2 id="ba" className="font-display text-2xl">Then and now</h2>
          <p className="text-ink-muted">Replay your first and latest attempt at the same phrase.</p>
          <p lang="es" className="mt-3 font-display text-2xl text-accent-ink">Un café, por favor</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[{ l: "First attempt", d: "Dec 2", s: 41 }, { l: "Latest", d: "Dec 9", s: 86 }].map((a) => (
              <div key={a.l} className="rounded-2xl bg-surface-2 p-4">
                <p className="text-sm text-ink-muted">{a.l} · {a.d}</p>
                <p className="mt-1 font-display text-3xl">{a.s}<span className="text-base text-ink-muted"> /100</span></p>
                <button type="button" onClick={() => speak("Un café, por favor", a.s < 50)} className="mt-2 inline-flex h-9 items-center gap-1.5 rounded-full bg-surface px-3 ring-1 ring-line hover:bg-primary-soft"><Icon name="play" size={16} />Play</button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className={cx(panel, "lg:col-span-7")} aria-labelledby="mem">
          <h2 id="mem" className="font-display text-2xl">What Maya remembers about you</h2>
          <p className="text-ink-muted">Updated after every lesson, drill and checkpoint. Maya uses it to bring a weak phrase into a conversation.</p>
          <ul className="mt-4 grid gap-3 sm:hidden">
            {profile.map((r) => (
              <li key={r.field} className="rounded-xl bg-surface-2 p-4">
                <p className="text-lg">{r.field}</p>
                <p className="mt-1 text-ink-muted">{r.example}</p>
                <p className="mt-2 text-sm text-ink-muted">Used for: {r.use}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[520px] border-collapse text-left">
              <thead><tr className="border-b border-line text-sm text-ink-muted"><th className="py-2 pr-3 font-normal">Field</th><th className="py-2 pr-3 font-normal">Example</th><th className="py-2 font-normal">Used for</th></tr></thead>
              <tbody>
                {profile.map((r) => (
                  <tr key={r.field} className="border-b border-rule align-top"><td className="py-3 pr-3">{r.field}</td><td className="py-3 pr-3 text-ink-muted">{r.example}</td><td className="py-3 text-ink-muted">{r.use}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={cx(panel, "flex flex-col items-center text-center lg:col-span-5")} aria-labelledby="cert">
          <Ring value={p.checkpointsPassed / p.checkpointsTotal} size={120} stroke={12} fill="#5230d2"><span className="font-display text-2xl">{p.checkpointsPassed}/{p.checkpointsTotal}</span></Ring>
          <h2 id="cert" className="mt-4 font-display text-2xl">A1 level certificate</h2>
          <p className="mt-1 text-ink-muted">Pass all five checkpoints to earn a shareable summary of the things you can do.</p>
          <Chip>{p.checkpointsTotal - p.checkpointsPassed} checkpoints to go</Chip>
          <div className="mt-5"><Button variant="secondary" size="xl" disabled>Share certificate</Button></div>
        </section>
      </div>
    </AppPage>
  );
}
