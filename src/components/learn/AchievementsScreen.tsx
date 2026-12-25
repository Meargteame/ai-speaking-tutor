"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { COURSES } from "@/lib/course";
import { cx } from "@/lib/cx";
import { badgeLabel, computeTrophies, GROUPS, howToEarn, newlyEarned, TIER_NAMES, type Frame, type Group, type Inputs, type Result } from "@/lib/achievements";
import { allAttempts, useAttempts } from "@/lib/checkpointStore";
import { allCourseSaved, addDays, recordEarned, setPrefs, useCourse, useSaved, useToday, wholeMinutes } from "@/lib/progressStore";
import { allPassedScores, useSounds } from "@/lib/soundStore";
import { allSessions, useSessions } from "@/lib/talkStore";
import { allStories, useStories } from "@/lib/storyStore";
import { AppPage, Banner, panel } from "./ui";

const EMPTY: Inputs = { days: {}, longest: 0, courses: [], attempts: [], sessions: [], stories: [], soundScores: [] };

/** Everything the trophies are worked out from, across every course. */
function gather(days: Record<string, number>, longest: number): Inputs {
  return {
    days,
    longest,
    courses: allCourseSaved().map(({ saved: s }) => ({ unitsDone: s.unitsDone, lessonsDone: s.lessonsDone, speaking: s.speaking, cards: Object.values(s.cards) })),
    attempts: allAttempts(),
    sessions: allSessions(),
    stories: allStories(),
    soundScores: allPassedScores(),
  };
}

/* ---------- the badge ---------- */

const FILL: Record<Group, string> = {
  brave: "var(--color-pastel-peach)",
  ability: "var(--color-pastel-mint)",
  going: "var(--color-pastel-butter)",
  explorer: "var(--color-pastel-lilac)",
};
/** Ring colours for bronze, silver, gold. The ring is also thicker with each tier, and pips and a word say it too. */
const RING = ["", "#a8582c", "#6f7a8e", "#a87800"];
const RING_WIDTH = [3, 4, 5, 6];

const scallop = Array.from({ length: 24 }, (_, k) => {
  const a = (k / 24) * Math.PI * 2 - Math.PI / 2;
  const r = k % 2 ? 38 : 45;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

function Shape({ frame, ...p }: { frame: Frame } & React.SVGProps<SVGElement>) {
  const props = p as React.SVGProps<SVGPathElement>;
  if (frame === "round") return <circle cx="50" cy="50" r="44" {...(p as React.SVGProps<SVGCircleElement>)} />;
  if (frame === "star") return <polygon points={scallop} strokeLinejoin="round" {...(p as React.SVGProps<SVGPolygonElement>)} />;
  const d = frame === "shield"
    ? "M50 5 L88 17 V50 C88 74 70 90 50 96 C30 90 12 74 12 50 V17 Z"
    : "M50 5 C82 12 94 40 88 64 C83 84 62 94 50 94 C38 94 17 84 12 64 C6 40 18 12 50 5 Z";
  return <path d={d} strokeLinejoin="round" {...props} />;
}

/** The mascot inside the group's frame. Locked: flat grey, dashed edge. Tiers: ring colour and thickness, plus pips. */
export function Badge({ r, size = 96 }: { r: Result; size?: number }) {
  const frame = GROUPS.find((g) => g.id === r.trophy.group)!.frame;
  const locked = r.tier === 0;
  const multi = r.maxTier > 1;
  return (
    <svg role="img" aria-label={badgeLabel(r)} viewBox="0 0 100 112" width={size} height={(size * 112) / 100} className="shrink-0">
      <Shape
        frame={frame}
        fill={locked ? "var(--color-surface-2)" : FILL[r.trophy.group]}
        stroke={locked ? "var(--color-ink-muted)" : RING[r.tier]}
        strokeWidth={locked ? 3 : RING_WIDTH[r.tier]}
        strokeDasharray={locked ? "5 4" : undefined}
      />
      <image href={`/cast/${r.trophy.art}.webp`} x="22" y="20" width="56" height="56" preserveAspectRatio="xMidYMid meet" style={locked ? { filter: "grayscale(1)", opacity: 0.45 } : undefined} />
      {multi && [1, 2, 3].map((k) => (
        <circle key={k} cx={30 + (k - 1) * 20} cy="104" r="5" fill={k <= r.tier ? RING[r.tier] : "var(--color-surface)"} stroke={locked ? "var(--color-ink-muted)" : RING[Math.max(r.tier, 1)]} strokeWidth="2" />
      ))}
    </svg>
  );
}

/* ---------- the page ---------- */

const PRACTISE: Record<string, string> = {
  "first-words": "/course", "first-talk": "/free-talk", "long-turn": "/free-talk", "no-net": "/course", "clear-voice": "/course",
  stuck: "/review", "sound-sharp": "/sound-clinic", "good-ear": "/story", milestones: "/course", days: "/course", steady: "/course", "new-tongue": "/languages",
};

const day = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
const link = "inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4";

export function AchievementsScreen() {
  const saved = useSaved();
  const today = useToday();
  const { days, progress } = useCourse();
  // Re-render when the stores that trophies read from change.
  useSounds(); useSessions(); useStories(); useAttempts();
  const [open, setOpen] = useState<string | null>(null);

  // `today` is null until the browser has taken over, so the first render matches the server.
  const inputs = today ? gather(saved.days, saved.longest) : EMPTY;
  const results = computeTrophies(inputs, saved.earned);
  const fresh = today ? newlyEarned(results, saved.earned ?? {}, today) : {};
  const freshKeys = Object.keys(fresh).join(",");
  useEffect(() => { if (freshKeys) recordEarned(fresh); }, [freshKeys]); // eslint-disable-line react-hooks/exhaustive-deps

  const earnedCount = results.filter((r) => r.tier > 0).length;
  const totalDays = Object.values(saved.days).filter((m) => m > 0).length;
  const kept = inputs.courses.reduce((n, c) => n + c.cards.filter((k) => k.stage >= 3).length, 0);
  const minutes = wholeMinutes(saved.minutesSpoken);
  const note = minutes > 0 || kept > 0
    ? `You have spoken for ${minutes} minute${minutes === 1 ? "" : "s"} and kept ${kept} phrase${kept === 1 ? "" : "s"} for 3 weeks or longer.`
    : "Every minute you practice shows up here. Your first trophy is one answer away.";
  const showStreak = saved.showStreak;
  const justNow = (r: Result) => !!today && !!r.earnedOn && r.earnedOn >= addDays(today, -2);

  return (
    <AppPage current="progress">
      <style>{`@keyframes trophy-in{from{transform:scale(.9);opacity:.5}to{transform:none;opacity:1}}@media (prefers-reduced-motion:no-preference){.trophy-new{animation:trophy-in .5s ease-out both}}`}</style>
      <div className="grid gap-9">
        <div>
          <Link href="/progress" className={link}>Back to progress</Link>
          <Banner title="Your speaking so far" note={note} art="/cast/momo-trophy.webp" />
        </div>

        <section aria-labelledby="days-title" className={panel}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 id="days-title" className="font-display text-2xl">Your days</h2>
            <button type="button" onClick={() => setPrefs({ showStreak: !showStreak })} className="min-h-11 font-bold text-accent-ink underline underline-offset-4">{showStreak ? "Hide my streak" : "Show my streak"}</button>
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-4">
            <div className="flex flex-col-reverse justify-end"><dt className="leading-tight text-ink-muted">days practiced in all</dt><dd className="font-display text-4xl leading-tight">{totalDays}</dd></div>
            {showStreak && <div className="flex flex-col-reverse justify-end"><dt className="leading-tight text-ink-muted">days in a row</dt><dd className="font-display text-4xl leading-tight">{progress.streak}</dd></div>}
            {showStreak && <div className="flex flex-col-reverse justify-end"><dt className="leading-tight text-ink-muted">longest streak</dt><dd className="font-display text-4xl leading-tight">{progress.longest}</dd></div>}
          </dl>
          {showStreak ? (
            <>
              <ul aria-label="The last 7 days" className="mt-4 flex justify-between gap-1">
                {days.map((d, k) => (
                  <li key={k} className="flex flex-col items-center gap-1 text-sm" aria-label={`${d.today ? "Today" : "Day"} ${d.letter}: ${d.ok ? "practiced" : "no practice"}`}>
                    <span aria-hidden="true" className={cx("grid size-9 place-items-center rounded-full border-2", d.ok ? "border-line bg-primary text-on-primary" : "border-dashed border-line bg-surface")}>{d.ok ? "✓" : ""}</span>
                    <span aria-hidden="true" className={d.today ? "font-bold" : "text-ink-muted"}>{d.letter}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-ink-muted">{progress.streak === 0 && totalDays > 0 ? `Welcome back. Your ${totalDays} day${totalDays === 1 ? "" : "s"} are kept in your total.` : "A day you miss is just a blank. Nothing you have earned is ever taken away."}</p>
            </>
          ) : (
            <p className="mt-3 text-ink-muted">Your streak is hidden. Your total days and trophies are still yours.</p>
          )}
        </section>

        <section aria-labelledby="ladder-title">
          <h2 id="ladder-title" className="font-display text-2xl lg:text-3xl">What you can do now</h2>
          <div className="mt-2 grid gap-5">
            {COURSES.map((c) => {
              const s = today ? allCourseSaved().find((x) => x.id === c.meta.id)?.saved : undefined;
              const done = c.units.filter((u) => s?.unitsDone.includes(u.id));
              const nextUnit = c.units.find((u) => !s?.unitsDone.includes(u.id));
              if (!done.length && c.meta.id !== COURSES[0].meta.id && !Object.values(s?.lessonsDone ?? {}).some((n) => n > 0)) return null;
              const lessonsIn = nextUnit ? Math.min(nextUnit.lessons.length, s?.lessonsDone[nextUnit.id] ?? 0) : 0;
              return (
                <div key={c.meta.id}>
                  <h3 className="font-bold">{c.meta.language}</h3>
                  <ul className="mt-1 divide-y-2 divide-line">
                    {done.slice(-4).map((u) => <li key={u.id} className="flex items-center gap-3 py-2.5"><span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-success text-xs text-on-primary">✓</span><span><span className="sr-only">Done: </span>{u.canDo}</span></li>)}
                    {nextUnit && <li className="py-2.5 text-ink-muted"><span className="block">Next: {nextUnit.canDo}</span><span className="block text-sm">{lessonsIn} of {nextUnit.lessons.length} lessons in this unit</span></li>}
                  </ul>
                  {done.length > 4 && <p className="text-sm text-ink-muted">and {done.length - 4} more before these</p>}
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="shelf-title">
          <h2 id="shelf-title" className="font-display text-2xl lg:text-3xl">Trophies</h2>
          <p className="text-ink-muted">{earnedCount} of {results.length} earned. They only ever grow. Tap one to see what it is for.</p>
          <div className="mt-5 grid gap-8">
            {GROUPS.map((g) => {
              const list = results.filter((r) => r.trophy.group === g.id);
              const sel = list.find((r) => r.trophy.id === open);
              return (
                <div key={g.id}>
                  <h3 className="font-display text-xl">{g.title}</h3>
                  <p className="text-sm text-ink-muted">{g.note}</p>
                  <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {list.map((r) => (
                      <li key={r.trophy.id}>
                        <button type="button" aria-expanded={open === r.trophy.id} onClick={() => setOpen(open === r.trophy.id ? null : r.trophy.id)}
                          className={cx("flex h-full min-h-11 w-full flex-col items-center gap-1 rounded-[20px] border-2 border-line bg-surface p-3 text-center hover:bg-surface-2", justNow(r) && "trophy-new", open === r.trophy.id && "shadow-[3px_3px_0_var(--color-line)]")}>
                          <Badge r={r} />
                          <span className="font-bold leading-tight">{r.trophy.name}</span>
                          <span className="text-sm text-ink-muted">{r.tier === 0 ? "Locked" : r.maxTier > 1 ? TIER_NAMES[r.tier] : "Earned"}{justNow(r) && " · New"}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {sel && (
                    <div role="region" aria-label={`About ${sel.trophy.name}`} className={cx(panel, "mt-3 flex items-start gap-4")}>
                      <Image src={`/cast/${sel.trophy.art}.webp`} alt="" width={64} height={64} unoptimized className={cx("size-16 shrink-0 object-contain", sel.tier === 0 && "opacity-50 grayscale")} />
                      <div>
                        <p className="font-display text-xl">{sel.trophy.name}</p>
                        <p>{howToEarn(sel)}</p>
                        {sel.tier > 0 && sel.earnedOn && <p className="text-sm text-ink-muted">Earned {day(sel.earnedOn)}.</p>}
                        {sel.tier === 0 && <Link href={PRACTISE[sel.trophy.id] ?? "/course"} className={link}>Practice this</Link>}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppPage>
  );
}
