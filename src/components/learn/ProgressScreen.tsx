"use client";

import { useState } from "react";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { cx } from "@/lib/cx";
import { setPrefs, useCourse, useSaved } from "@/lib/progressStore";
import { speak } from "@/lib/speak";
import { Buddy } from "@/components/buddy/Buddy";
import { AppPage, Chip, panel } from "./ui";

export function ProgressScreen() {
  const { progress, today, units } = useCourse();
  const streakOn = today.showStreak;
  const setStreakOn = (v: boolean) => setPrefs({ showStreak: v });
  const p = progress;
  const saved = useSaved();
  const max = Math.max(today.goal, ...p.minutesByDay.map((d) => d.m));
  const done = units.filter((u) => u.status === "done");
  const sp = p.speaking.slice(-10);
  const x = (k: number) => (sp.length > 1 ? 10 + (k * 280) / (sp.length - 1) : 150);
  const y = (v: number) => 130 - (v / 100) * 110;
  const weak = Object.values(saved.cards).filter((c) => c.misses > 0).sort((a, b) => b.misses - a.misses || a.stage - b.stage).slice(0, 5);
  return (
    <AppPage current="progress" wide>
      <section className="relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[28px] border-2 border-line px-6 py-5 shadow-[0_4px_0_var(--color-line)]" style={{ background: "linear-gradient(120deg, var(--tint-blue), var(--tint-peach))" }}>
        <Buddy kind="maya" mood="grin" pose="cheer" className="w-28 shrink-0 sm:w-36" />
        <div className="min-w-[14rem] flex-1">
          <h1 className="font-display text-4xl leading-[1.05] text-balance sm:text-5xl">{p.streak > 1 ? `${p.streak} days in a row!` : p.streak === 1 ? "You practised today!" : "Your progress"}</h1>
          <p className="mt-2 text-lg">{done.length ? `You can now do ${done.length} thing${done.length > 1 ? "s" : ""} in Spanish. Keep going, every minute counts.` : `${p.phrasesLearned} phrases learned so far. Every minute counts.`}</p>
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: "mic" as const, n: `${p.minutesSpoken} min`, l: "practised so far" },
          { icon: "book" as const, n: `${p.phrasesLearned}`, l: `phrases learned · ${p.phrasesMastered} well known` },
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
          <h2 id="min-title" className="font-display text-2xl">Minutes this week</h2>
          <p className="text-ink-muted">Daily goal {today.goal} minutes.</p>
          <ul className="mt-6 flex h-44 items-end gap-3">
            {p.minutesByDay.map((d) => (
              <li key={d.d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="text-sm">{d.m}</span>
                <span className={cx("w-full rounded-t-lg", d.m === 0 ? "bg-surface-2" : d.m >= today.goal ? "bg-primary" : "bg-[#b9a4ff]")} style={{ height: Math.max(6, (d.m / max) * 110) }} />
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
          <h2 id="pron-title" className="font-display text-2xl">Speaking results</h2>
          {sp.length === 0 ? (
            <p className="mt-2 text-ink-muted">After each lesson you say a phrase out loud. Your results show up here.</p>
          ) : (
            <>
              <p className="text-ink-muted">Share of the words heard clearly, your last {sp.length} tr{sp.length === 1 ? "y" : "ies"}. Latest: {sp[sp.length - 1]}%.</p>
              <svg viewBox="0 0 300 140" role="img" aria-label={`Speaking results, latest ${sp[sp.length - 1]} out of 100`} className="mt-4 h-auto w-full">
                {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2="300" y1={20 + g * 35} y2={20 + g * 35} stroke="var(--color-line)" />)}
                {sp.length > 1 && <polyline fill="none" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" stroke="var(--color-primary)" points={sp.map((v, k) => `${x(k)},${y(v)}`).join(" ")} />}
                {sp.map((v, k) => <circle key={k} cx={x(k)} cy={y(v)} r="5" fill="var(--color-surface)" stroke="var(--color-primary)" strokeWidth="2.5" />)}
              </svg>
            </>
          )}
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

        <section className={cx(panel, "lg:col-span-6")} aria-labelledby="weak">
          <h2 id="weak" className="font-display text-2xl">Phrases to work on</h2>
          {weak.length === 0 ? (
            <p className="mt-2 text-ink-muted">Phrases you miss in lessons or reviews show up here.</p>
          ) : (
            <ul className="mt-4 grid gap-2">
              {weak.map((c) => (
                <li key={c.es} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                  <span><span lang="es" className="block text-accent-ink">{c.es}</span><span className="block text-sm text-ink-muted">{c.en}</span></span>
                  <button type="button" onClick={() => speak(c.es)} aria-label={`Hear ${c.es}`} className="grid size-10 shrink-0 place-items-center rounded-full bg-surface ring-1 ring-line hover:bg-primary-soft"><Icon name="play" size={16} /></button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="mt-4 grid gap-4">
        <section className={cx(panel, "flex flex-col items-center text-center ")} aria-labelledby="cert">
          <Ring value={p.checkpointsPassed / p.checkpointsTotal} size={120} stroke={12} fill="#5230d2"><span className="font-display text-2xl">{p.checkpointsPassed}/{p.checkpointsTotal}</span></Ring>
          <h2 id="cert" className="mt-4 font-display text-2xl">A1 level certificate</h2>
          <p className="mt-1 text-ink-muted">Pass all {p.checkpointsTotal} checkpoints to finish level A1.</p>
          <Chip>{p.checkpointsTotal - p.checkpointsPassed === 0 ? "Level complete!" : `${p.checkpointsTotal - p.checkpointsPassed} checkpoints to go`}</Chip>
        </section>
      </div>
    </AppPage>
  );
}
