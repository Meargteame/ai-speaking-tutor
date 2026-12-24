"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { setPrefs, useCourse, useSaved, wholeMinutes } from "@/lib/progressStore";
import { speak } from "@/lib/speak";
import { levelOf } from "@/lib/level";
import { ShareCard } from "./ShareCard";
import { AppPage, Chip, CoachTitle, panel, Tick } from "./ui";

/** A list inside a card: a thin line between the rows. */
const rows = "mt-2 divide-y-2 divide-rule";

/** Something you can't do yet. */
function Ahead({ id, canDo }: { id: number; canDo: string }) {
  return <li className="flex items-center gap-3 py-3 text-ink-muted"><Tick /><span><span className="block">{canDo}</span><span className="block text-sm">Unit {id}</span></span></li>;
}

export function ProgressScreen() {
  const { progress, today, units, lessonsFinished } = useCourse();
  const { meta } = useActiveCourse();
  const streakOn = today.showStreak;
  const setStreakOn = (v: boolean) => setPrefs({ showStreak: v });
  const p = progress;
  const saved = useSaved();
  const max = Math.max(today.goal, ...p.minutesByDay.map((d) => d.m));
  const done = units.filter((u) => u.status === "done");
  const ahead = units.filter((u) => u.status !== "done");
  const sp = p.speaking.slice(-10);
  const x = (k: number) => (sp.length > 1 ? 10 + (k * 280) / (sp.length - 1) : 150);
  const y = (v: number) => 130 - (v / 100) * 110;
  const level = levelOf(lessonsFinished, units.reduce((n, u) => n + u.lessons.length, 0), p.checkpointsPassed, p.checkpointsTotal);
  const weekMinutes = wholeMinutes(p.minutesByDay.reduce((n, d) => n + d.m, 0));
  const activeDays = p.minutesByDay.filter((d) => d.m > 0).length;
  const bestSaid = sp.length ? Math.max(...sp) : null;
  const weak = Object.values(saved.cards).filter((c) => c.misses > 0).sort((a, b) => b.misses - a.misses || a.stage - b.stage).slice(0, 5);
  const left = p.checkpointsTotal - p.checkpointsPassed;
  const soFar: { icon: ClayIconName; n: string; l: string }[] = [
    streakOn ? { icon: "flame", n: `${p.streak} day streak`, l: `Best: ${p.longest}` } : { icon: "flame", n: `${today.minutes}/${today.goal} minutes`, l: "Today’s goal" },
    { icon: "mic", n: `${p.minutesSpoken} minutes`, l: "Practiced so far" },
    { icon: "book", n: `${p.phrasesLearned} phrases`, l: `${p.phrasesMastered} well known` },
    { icon: "target", n: `${p.checkpointsPassed} of ${p.checkpointsTotal} checkpoints`, l: left === 0 ? "All passed" : `${left} to go` },
  ];
  return (
    <AppPage current="progress" wide>
      <CoachTitle
        art={p.streak > 0 ? "sunny-cheer" : "sunny-progress"}
        title={streakOn && p.streak > 1 ? `${p.streak} days in a row!` : p.streak >= 1 && today.practisedToday ? "You practiced today!" : "Your progress"}
        note={done.length ? `You can now do ${done.length} thing${done.length > 1 ? "s" : ""} in ${meta.language}. Keep going, every minute counts.` : `${p.phrasesLearned} phrases learned so far. Every minute counts.`}
      />

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
        <div className="grid min-w-0 gap-5">
          <section className={panel} aria-labelledby="week">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="week" className="font-display text-2xl">{weekMinutes} minute{weekMinutes === 1 ? "" : "s"} this week</h2>
              <p className="text-ink-muted">Goal: {today.goal} a day</p>
            </div>
            <p className="text-ink-muted">{activeDays === 0 ? "No practice yet this week. One lesson is a good start." : `Practiced on ${activeDays} day${activeDays === 1 ? "" : "s"}${bestSaid !== null ? `. Best speaking result: ${bestSaid}%.` : "."}`}</p>
            <ul className="mt-4 flex h-44 items-end gap-2 sm:gap-3">
              {p.minutesByDay.map((d) => (
                <li key={d.d} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-sm font-bold">{wholeMinutes(d.m)}</span>
                  <span className={cx("w-full rounded-lg", d.m === 0 ? "bg-line" : wholeMinutes(d.m) >= today.goal ? "bg-primary" : "bg-[#b9a4ff]")} style={{ height: Math.max(6, (d.m / max) * 110) }} />
                  <span className="text-sm text-ink-muted">{d.d}</span>
                </li>
              ))}
            </ul>
            <label className="mt-5 flex items-center justify-between gap-4 border-t-2 border-rule pt-4">
              <span>
                <span className="block font-bold">Show my streak</span>
                <span className="block text-sm text-ink-muted">Turn it off if streaks add pressure. Your daily goal stays.</span>
              </span>
              <button type="button" role="switch" aria-checked={streakOn} onClick={() => setStreakOn(!streakOn)} className={cx("relative shrink-0 rounded-full transition-colors", streakOn ? "bg-primary" : "bg-control")} style={{ width: 56, height: 32 }}>
                <span className="absolute top-1 size-6 rounded-full bg-surface transition-[left]" style={{ left: streakOn ? 28 : 4 }} />
              </button>
            </label>
            {weekMinutes > 0 && (
              <div className="mt-4">
                <ShareCard data={{
                  eyebrow: "My week",
                  title: `${weekMinutes} minutes practicing ${meta.language}`,
                  lines: [`${activeDays} day${activeDays === 1 ? "" : "s"} practiced`, `${p.phrasesLearned} phrases learned`, level.label],
                }} />
              </div>
            )}
          </section>

          <section className={panel} aria-labelledby="weak">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="weak" className="font-display text-2xl">Phrases to work on</h2>
              {weak.length > 0 && <Link href="/review" className={buttonClasses("primary", "lg")}>Practice in review</Link>}
            </div>
            {weak.length === 0 ? (
              <p className="mt-2 text-ink-muted">Phrases you miss in lessons or reviews show up here.</p>
            ) : (
              <ul className={rows}>
                {weak.map((c) => (
                  <li key={c.es} className="flex items-center justify-between gap-3 py-3">
                    <span><span lang={meta.htmlLang} className="block font-bold">{c.es}</span><span className="block text-sm text-ink-muted">{c.en} · missed {c.misses === 1 ? "once" : `${c.misses} times`}</span></span>
                    <button type="button" onClick={() => speak(c.es)} aria-label={`Hear ${c.es}`} className="grid size-11 shrink-0 place-items-center rounded-lg border-2 border-line bg-surface text-accent-ink hover:bg-primary-soft"><Icon name="play" size={18} /></button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className={panel} aria-labelledby="cando">
            <h2 id="cando" className="font-display text-2xl">Things I can now do</h2>
            <ul className={rows}>
              {done.map((u) => (
                <li key={u.id} className="grid gap-3 py-3">
                  <span className="flex items-center gap-3"><Tick ok /><span><span className="block font-bold">{u.canDo}</span><span className="block text-sm text-ink-muted">Unit {u.id} · {u.title}</span></span></span>
                  <details>
                    <summary className="w-fit cursor-pointer text-sm font-bold text-accent-ink">Share this</summary>
                    <div className="mt-3"><ShareCard data={{ eyebrow: `Unit ${u.id} complete`, title: u.canDo, lines: [u.title, `${u.lessons.length} lessons`, level.label] }} /></div>
                  </details>
                </li>
              ))}
              {ahead.slice(0, 3).map((u) => <Ahead key={u.id} id={u.id} canDo={u.canDo} />)}
            </ul>
            {ahead.length > 3 && (
              <details className="border-t-2 border-rule pt-3">
                <summary className="w-fit cursor-pointer font-bold text-accent-ink">{ahead.length - 3} more to come</summary>
                <ul className={rows}>{ahead.slice(3).map((u) => <Ahead key={u.id} id={u.id} canDo={u.canDo} />)}</ul>
              </details>
            )}
          </section>
        </div>

        <div className="grid min-w-0 gap-5">
          <section className={panel} aria-labelledby="sofar">
            <h2 id="sofar" className="font-display text-2xl">So far</h2>
            <ul className={rows}>
              {soFar.map((x) => (
                <li key={x.icon} className="flex items-center gap-3 py-3"><ClayIcon name={x.icon} size={40} /><span><span className="block font-bold">{x.n}</span><span className="block text-sm text-ink-muted">{x.l}</span></span></li>
              ))}
            </ul>
          </section>

          <section className={panel} aria-labelledby="pron-title">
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

          <section className={cx(panel, "flex flex-col items-center text-center")} aria-labelledby="level">
            <Ring value={level.fraction} size={112} stroke={12} fill="#6a3fd8"><span className="font-display text-2xl">{Math.round(level.fraction * 100)}%</span></Ring>
            <h2 id="level" className="mt-3 font-display text-2xl">Your level: {level.label}</h2>
            <p className="mt-1 mb-3 text-ink-muted">{level.note}</p>
            <Chip>{left === 0 ? "All checkpoints passed" : `${left} checkpoint${left === 1 ? "" : "s"} to go`}</Chip>
          </section>
        </div>
      </div>
    </AppPage>
  );
}
