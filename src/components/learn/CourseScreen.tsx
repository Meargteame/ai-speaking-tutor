"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Cast, castMoods, type CastMood } from "@/components/buddy/Cast";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES, type CourseId, type Unit } from "@/lib/course";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { GUEST_LESSON_LIMIT, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { useDailyPlan } from "@/lib/dailyPlan";
import type { PlanKind } from "@/lib/engine/plan";
import { InstallCard } from "./gates";
import { AppPage, panel } from "./ui";

const WELCOME_KEY = "talkly:welcome-dismissed";

/* Whether the welcome card was dismissed, read from this device (hidden on the server, so it never flashes). */
const welcomeSubs = new Set<() => void>();
let dismissedNow = false; // also hides it when storage is unavailable
function welcomeDismissed() {
  if (dismissedNow) return true;
  try { return localStorage.getItem(WELCOME_KEY) === "1"; } catch { return false; }
}
function dismissWelcome() {
  dismissedNow = true;
  try { localStorage.setItem(WELCOME_KEY, "1"); } catch { /* private mode */ }
  welcomeSubs.forEach((f) => f());
}
const subscribeWelcome = (cb: () => void) => { welcomeSubs.add(cb); return () => { welcomeSubs.delete(cb); }; };
const unitColour = ["#6a3fd8", "#14816e", "#cf4a22", "#7a45e8", "#c93358", "#1d6fc9"];
type Art = { src: string; w: number; h: number };
/**
 * Illustrations for each unit banner, drawn with Gemini and cut out to a
 * transparent background, by course: Units 1 and 2 have Spanish speech
 * bubbles drawn in, so other courses only get the art without words.
 */
const hello: Art = { src: "/illustrations/unit-1-3d-clean.png", w: 604, h: 300 };
const cafe: Art = { src: "/illustrations/unit-2-3d-clean.png", w: 433, h: 300 };
const signpost: Art = { src: "/illustrations/unit-3-3d-clean.png", w: 519, h: 300 };
const unitArtByCourse: Record<CourseId, Record<number, Art>> = { es: { 1: hello, 2: cafe, 3: signpost }, fr: { 3: signpost } };
const unitShadow = ["#4a24a6", "#0c5a4c", "#8f2f10", "#4f27b0", "#8f1f3c", "#124a8a"];
const wiggle = [0, -38, -58, -38, 0, 38, 58, 38];
const glyphs: IconName[] = ["sparkle", "mic", "chat", "hint"];

type NodeState = "done" | "current" | "todo" | "locked";

export function CourseScreen() {
  const { units, onboarded, guestLessons } = useCourse();
  const { signedIn, pending } = useAccount();
  const welcomeHidden = useSyncExternalStore(subscribeWelcome, welcomeDismissed, () => true);
  const guestOut = !pending && !signedIn && guestLessons >= GUEST_LESSON_LIMIT;
  // Start where the learner is: the current unit first, then what comes next, finished units last.
  const ordered = [...units.filter((u) => u.status === "current"), ...units.filter((u) => u.status === "locked")];
  const finished = units.filter((u) => u.status === "done");
  return (
    <AppPage current="learn" rail={<Rail />}>
      {!onboarded && !welcomeHidden && ordered.length > 0 && (
        <section className="relative mb-8 flex flex-wrap items-center gap-4 overflow-hidden rounded-[28px] border-2 bg-primary text-on-primary border-transparent px-6 py-5 pr-36 sm:pr-44">
          <button
            type="button"
            aria-label="Dismiss"
            onClick={dismissWelcome}
            className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
          >
            <Icon name="close" size={18} />
          </button>
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -bottom-7 w-32 sm:w-36"><Cast kind="maya" mood="talk" className="w-full" /></div>
          <div className="min-w-[12rem] flex-1">
            <h2 className="font-display text-2xl leading-tight">Let’s set up your course</h2>
            <p className="mt-1 text-[15px] opacity-90">Tell Maya your goal and time. About 2 minutes.</p>
            <Link href="/onboarding" className={cx(buttonClasses("secondary", "md"), "mt-3")}>Set it up</Link>
          </div>
        </section>
      )}
      {guestOut && (
        <section className="relative mb-8 flex flex-wrap items-center gap-4 overflow-hidden rounded-[28px] border-2 bg-primary text-on-primary border-transparent px-6 py-5 pr-36 sm:pr-44">
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -bottom-7 w-32 sm:w-36"><Cast kind="maya" mood="happy" className="w-full" /></div>
          <div className="min-w-[12rem] flex-1">
            <h2 className="font-display text-3xl leading-tight">Keep your progress</h2>
            <p className="mt-1">You’ve used your {GUEST_LESSON_LIMIT} free lessons. Create a free account to carry on.</p>
          </div>
          <Link href="/sign-up?next=/course" className={buttonClasses("secondary", "xl")}>Create account</Link>
        </section>
      )}
      {ordered.length === 0 && (
        <section className="mb-8 rounded-[28px] border-2 bg-primary text-on-primary border-transparent px-6 py-8 text-center">
          <Cast kind="maya" mood="cheer" className="mx-auto w-40" />
          <h2 className="mt-3 font-display text-4xl text-balance">You finished level A1!</h2>
          <p className="mx-auto mt-2 max-w-[30rem] text-lg">Every unit is done. Look back at everything you can now do, or keep your phrases fresh with a review.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/progress" className={buttonClasses("secondary", "xl")}>See what I can do</Link>
            <Link href="/review" className={buttonClasses("secondary", "xl")}>Review phrases</Link>
          </div>
        </section>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
        {ordered.map((u) => <UnitPath key={u.id} u={u} i={u.id - 1} />)}
        {finished.length > 0 && (
          <section aria-labelledby="completed" className="grid gap-3">
            <h2 id="completed" className="text-center text-[13px] uppercase tracking-[0.1em] text-ink-muted">Completed</h2>
            {finished.map((u) => (
              <Link key={u.id} href="/review" className={cx(panel, "flex items-center gap-4 p-4 transition-colors hover:bg-surface-2")}>
                <span className="grid size-12 shrink-0 place-items-center rounded-full text-[#ffffff]" style={{ background: "#1a8f4c", boxShadow: "0 4px 0 #0f5f31" }}><Icon name="check" size={24} strokeWidth={3} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-ink-muted">Unit {u.id} · {u.title}</span>
                  <span className="block text-success">“{u.canDo}”</span>
                </span>
                <span className="text-[13px] uppercase tracking-[0.06em] text-accent-ink">Practise</span>
              </Link>
            ))}
          </section>
        )}
      </div>
    </AppPage>
  );
}

function UnitPath({ u, i }: { u: Unit; i: number }) {
  const { meta: course } = useActiveCourse();
  const unitArt = unitArtByCourse[course.id];
  const locked = u.status === "locked";
  const nodes = [...u.lessons.map((l, k) => ({ label: l, kind: "lesson" as const, k })), { label: `Checkpoint: ${u.title}`, kind: "check" as const, k: u.lessons.length }];
  const state = (k: number): NodeState => (locked ? "locked" : k === u.lessonsDone ? "current" : k < u.lessonsDone ? "done" : "todo");
  return (
    <section aria-labelledby={`u${u.id}`}>
      {/* Unit banner: label and title on the left. On wider screens the guidebook sits top right, and the unit's
          illustration peeks up from the bottom edge below it, cut off at about half height. */}
      <header
        className={cx("sticky top-3 z-10 overflow-hidden rounded-2xl px-5 pt-4 pb-5 text-[#ffffff]", unitArt[u.id] && "sm:min-h-[176px] sm:pr-[var(--art-pr)]")}
        style={{ background: unitColour[i % unitColour.length], boxShadow: `4px 4px 0 ${unitShadow[i % unitShadow.length]}`, ...(unitArt[u.id] && { "--art-pr": `${Math.round((unitArt[u.id].w * 184) / unitArt[u.id].h) + 32}px` }) } as CSSProperties}
      >
        <p className="flex items-center gap-2 font-display text-[15px] font-extrabold uppercase tracking-[0.05em] opacity-90"><Icon name="back" size={16} strokeWidth={2.75} /> {course.level} · Unit {u.id}</p>
        <h2 id={`u${u.id}`} className="mt-0.5 font-display text-2xl leading-tight text-balance">{u.title}</h2>
        {/* Outlined pressable button: the header's own colour inside a darker outline in the unit's shade, with thicker bottom and right edges as the ledge. Pressing collapses the ledge and moves the button down and right by the same amount. */}
        <Link href={`/guide/${u.id}`} aria-label={`Unit ${u.id} guidebook`} className={cx("mt-3 inline-flex h-11 items-center gap-2 rounded-2xl border-2 border-r-[5px] border-b-[5px] px-3 font-display text-[16px] font-extrabold uppercase tracking-[0.04em] transition-[translate,border-width] duration-100 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:border-r-[3.5px] hover:border-b-[3.5px] active:translate-x-[3px] active:translate-y-[3px] active:border-r-2 active:border-b-2 sm:px-4", unitArt[u.id] && "sm:absolute sm:top-4 sm:right-5 sm:z-[1] sm:mt-0")} style={{ borderColor: unitShadow[i % unitShadow.length] }}>
          <Icon name="book" size={22} strokeWidth={2.75} /> <span className="pt-0.5">Guidebook</span>
        </Link>
        {unitArt[u.id] && (
          <Image src={unitArt[u.id].src} alt="" width={unitArt[u.id].w} height={unitArt[u.id].h} priority={i === 0} className="pointer-events-none absolute right-5 -bottom-[78px] hidden h-[184px] w-auto select-none sm:block" />
        )}
      </header>

      {locked && (
        <p className="mx-auto mt-8 max-w-[30ch] text-center text-ink-muted">{u.goal}</p>
      )}

      <ol className="mt-20 flex flex-col items-center gap-3 pb-4">
        {nodes.map((n, k) => {
          const st = state(k);
          return (
            <li key={n.label} className="relative" style={{ transform: `translateX(${wiggle[k % wiggle.length]}px)` }}>
              <PathNode state={st} check={n.kind === "check"} label={n.label} index={k + 1} glyph={glyphs[k % glyphs.length]} preview={!locked && n.kind === "check"} colour={unitColour[i % unitColour.length]} shade={unitShadow[i % unitShadow.length]} />
              {k % 4 === 2 && (
                <div className="absolute top-1/2 hidden -translate-y-1/2 sm:block" style={{ [k % 8 < 4 ? "left" : "right"]: "calc(100% + 56px)", width: 144 }}>
                  <span aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: -18, width: 124, height: 62, transform: "translateX(-50%)", borderRadius: "50%", background: "var(--color-surface-2)" }} />
                  <MayaSpot locked={locked} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Lessons not opened yet (later in this unit, or in a locked unit) share this warm grey. */
const lockedLook = { bg: "#e7e3da", sh: "#cfc9bb", fg: "#8a8479" };

function PathNode({ state, check, label, index, glyph, preview, colour, shade }: { state: NodeState; check: boolean; label: string; index: number; glyph: IconName; preview: boolean; colour: string; shade: string }) {
  const look = {
    done: { bg: "#1a8f4c", sh: "#0f5f31", fg: "#ffffff" },
    current: { bg: colour, sh: shade, fg: "#ffffff" },
    todo: lockedLook, // not reached yet: same grey as a locked unit's lessons
    locked: lockedLook,
  }[state];
  const current = state === "current";
  const sr = `${check ? "" : `Lesson ${index}: `}${label}, ${state === "done" ? "completed" : current ? "start here" : preview ? "preview" : "locked"}`;
  const href = check ? "/checkpoint" : "/lesson";

  const disc = check ? (
    <span className="grid place-items-center transition-transform duration-150 group-hover:translate-y-[2px] group-active:translate-y-1" style={{ width: 92, height: 92, filter: current || preview ? "none" : state === "done" ? "grayscale(0.4) opacity(0.9)" : "grayscale(1) opacity(0.55)" }}>
      <ClayIcon name="target" size={84} />
    </span>
  ) : (
    // A tilted coin: an oval face (wider than tall) on a darker base 8px lower. The base stays put;
    // only the face sinks onto it (halfway on hover, fully on click).
    <span className="relative block" style={{ width: 78, height: 72 }}>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 rounded-[50%]" style={{ height: 64, background: look.sh }} />
      <span className="absolute inset-x-0 top-0 grid place-items-center rounded-[50%] transition-transform duration-150 group-hover:translate-y-[4px] group-active:translate-y-[8px]" style={{ height: 64, background: look.bg, color: look.fg }}>
        <Icon name={state === "done" ? "check" : glyph} size={34} strokeWidth={state === "done" ? 3 : 2} />
      </span>
    </span>
  );
  const ring = current ? (
    <span className="relative grid place-items-center" style={{ width: 104, height: 104 }}>
      <svg width="104" height="104" viewBox="0 0 104 104" className="absolute inset-0" aria-hidden="true" focusable="false">
        <circle cx="52" cy="52" r="48" fill="none" stroke="var(--color-line)" strokeWidth="6" />
      </svg>
      {disc}
    </span>
  ) : disc;

  return (
    <div className="relative">
      {current && (
        <span className="absolute left-1/2 z-10 -translate-x-1/2 animate-bob whitespace-nowrap rounded-xl border border-line bg-surface px-5 py-2 text-[15px] uppercase tracking-[0.08em] text-accent-ink" style={{ top: -52 }}>
          Start
          <span aria-hidden="true" className="absolute left-1/2 size-3 -translate-x-1/2 rotate-45 border-r border-b border-line bg-surface" style={{ bottom: -7 }} />
        </span>
      )}
      {current || preview ? <Link href={href} aria-label={sr} title={preview ? "Preview the checkpoint" : undefined} className="group">{ring}</Link> : <span role="img" aria-label={sr}>{ring}</span>}
    </div>
  );
}

function Rail() {
  const { today, current, next, lessonsFinished } = useCourse();
  const quests = [
    { tag: "Time spent speaking today", t: `Practise for ${today.goal} minutes`, v: Math.min(today.minutes, today.goal), max: today.goal },
    { tag: "Keeps older phrases fresh", t: "Do your daily review", v: today.reviewed > 0 ? 1 : 0, max: 1 },
    { tag: "Opens the next unit when you pass", t: "Pass a checkpoint", v: today.checkpointsToday, max: 1 },
  ];
  return (
    <div className="grid gap-4">
      <StatsBar />

      {lessonsFinished >= 1 && <InstallCard />}

      {current && next && (
        <section className={cx(panel, "p-5")} aria-labelledby="unlock">
          <h2 id="unlock" className="font-display text-xl">Unlock Unit {next.id}!</h2>
          <p className={cx(tagText, "mt-3")}>One checkpoint left in this unit</p>
          <p className="mt-0.5 text-ink">Pass the “{current.title}” checkpoint to open {next.title}.</p>
        </section>
      )}

      <TodayPlan />

      <section className={cx(panel, "p-5")} aria-labelledby="quests">
        <div className="flex items-center justify-between">
          <h2 id="quests" className="font-display text-xl">Daily goals</h2>
          <Link href="/progress" className="text-[14px] uppercase tracking-[0.06em] text-accent-ink">View all</Link>
        </div>
        <ul className="mt-4 grid gap-5">
          {quests.map((q) => (
            <li key={q.t}>
              <div className="min-w-0">
                <p className={tagText}>{q.tag}</p>
                <p className="mt-0.5">{q.t}</p>
                <div className="mt-1.5 flex items-center gap-3">
                  <div role="progressbar" aria-label={q.t} aria-valuemin={0} aria-valuemax={q.max} aria-valuenow={q.v} className="h-3.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(q.v ? 6 : 0, (q.v / q.max) * 100)}%` }} />
                  </div>
                  <span className="text-sm text-ink-muted">{q.v}/{q.max}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 text-[13px] uppercase tracking-[0.06em] text-faint">
        {["About", "Help", "Privacy", "Terms"].map((l) => <span key={l}>{l}</span>)}
      </nav>
    </div>
  );
}

/** The small faded label that stands in for an icon on the right rail. */
const tagText = "text-[13px] font-normal leading-snug text-faint";

const PLAN_TAG: Record<PlanKind, string> = { review: "Go over phrases you’ve learned", lesson: "Learn new phrases", checkpoint: "Test what you know from this unit", sound: "Practice sounds that are tricky for you", story: "Read and listen to a short story", talk: "Have a free conversation" };

/** Today's plan: a few steps picked for this learner that fill their daily minutes. */
function TodayPlan() {
  const plan = useDailyPlan();
  if (!plan) return null;
  const { items, goal, minutesToday } = plan;
  const planned = items.reduce((n, i) => n + i.minutes, 0);
  const doneCount = items.filter((i) => i.done).length;
  const next = items.find((i) => !i.done);
  return (
    <section className={cx(panel, "p-5")} aria-labelledby="plan">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="plan" className="font-display text-xl">Today’s plan</h2>
        <span className="text-sm text-ink-muted">{doneCount}/{items.length} · about {planned} min</span>
      </div>
      {items.length === 0 ? (
        <p className="mt-3 text-ink-muted">Nothing planned. Start a lesson to begin.</p>
      ) : (
        <ol className="mt-4 grid gap-2">
          {items.map((it) => (
            <li key={it.kind}>
              <Link href={it.href} className={cx("flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-surface-2", it === next && "bg-primary-soft hover:bg-primary-soft")}>
                <div className="min-w-0 flex-1">
                  <p className={tagText}>{PLAN_TAG[it.kind]}</p>
                  <p className={cx("font-bold", it.done && "text-ink-muted line-through")}>{it.title}</p>
                </div>
                {it.done ? <Icon name="check" size={20} className="text-success" /> : <Icon name="chevron" size={18} className="text-ink-muted" />}
              </Link>
            </li>
          ))}
        </ol>
      )}
      {next ? (
        <Link href={next.href} className={cx(buttonClasses("primary", "lg", true), "mt-4")}>{doneCount ? "Keep going" : "Start"}</Link>
      ) : items.length > 0 ? (
        <p className="mt-4 text-success">All done for today. {minutesToday >= goal ? "Daily goal met!" : ""}</p>
      ) : null}
    </section>
  );
}

/**
 * A small drawn flag tile for a course's language, glossy and rounded like the
 * clay icons: flat stripes (Spain gets a simple emblem), a darker lip along the
 * bottom, and a thick outline.
 */
function FlagTile({ course, w = 48 }: { course: CourseId; w?: number }) {
  const id = useId();
  return (
    <svg width={w} height={w * 0.75} viewBox="0 0 48 36" aria-hidden="true" focusable="false" className="shrink-0">
      <defs>
        <clipPath id={`${id}f`}><rect x="1.5" y="1.5" width="45" height="33" rx="8" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}f)`}>
        {course === "fr" ? (
          <>
            <rect width="16" height="36" fill="#2E5BD8" />
            <rect x="16" width="16" height="36" fill="#FFFFFF" />
            <rect x="32" width="16" height="36" fill="#EA3D3D" />
          </>
        ) : (
          <>
            <rect width="48" height="36" fill="#EA3D3D" />
            <rect y="10" width="48" height="16" fill="#FFC83D" />
            {/* emblem: a small shield with a crown */}
            <rect x="11" y="13.5" width="6.5" height="9" rx="2" fill="#C62A2A" />
            <rect x="11.75" y="11.5" width="5" height="2.4" rx="1" fill="#E89B1E" />
            <rect x="12.6" y="15.5" width="3.3" height="2" rx="0.6" fill="#FFC83D" />
          </>
        )}
        {/* darker lip along the bottom */}
        <rect y="30" width="48" height="6" fill="#000" opacity="0.14" />
        <rect x="5" y="5" width="9" height="2.6" rx="1.3" fill="#fff" opacity="0.45" />
      </g>
      <rect x="1.5" y="1.5" width="45" height="33" rx="8" fill="none" style={{ stroke: "var(--color-line)" }} strokeWidth="3" />
    </svg>
  );
}

type Key = "lang" | "streak" | "min" | "book";

function Stat({ k, open, setOpen, label, children }: { k: Key; open: Key | null; setOpen: (k: Key | null) => void; label: string; children: React.ReactNode }) {
  return (
    <button type="button" aria-expanded={open === k} aria-label={label} onClick={() => setOpen(open === k ? null : k)} className={cx("flex items-center gap-1.5 rounded-xl px-2 py-1 font-extrabold tracking-[0.04em] transition-colors", open === k ? "bg-surface ring-1 ring-line" : "hover:bg-surface-2")}>
      {children}
    </button>
  );
}

/** The stats row. Each stat opens a small panel under it; click outside or press Esc to close. */
function StatsBar() {
  const [open, setOpen] = useState<Key | null>(null);
  const { meta: course } = useActiveCourse();
  const { today, progress } = useCourse();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const pop = "absolute inset-x-0 top-full z-30 mt-3 rounded-[24px] border border-line bg-surface p-5 shadow-float";

  return (
    <div ref={ref} className="relative">
      <div className="flex items-center justify-between gap-1" role="group" aria-label="Your stats">
        <Stat open={open} setOpen={setOpen} k="lang" label={`Course: ${course.language}`}><FlagTile course={course.id} /></Stat>
        {today.showStreak && <Stat open={open} setOpen={setOpen} k="streak" label={`${today.streak} day streak`}><span className="flex flex-col items-start"><span className="text-lg leading-tight text-[#c05a10]">{today.streak}</span><span className={tagText}>day streak</span></span></Stat>}
        <Stat open={open} setOpen={setOpen} k="min" label={`${today.minutes} of ${today.goal} minutes today`}><span className="flex flex-col items-start"><span className="text-lg leading-tight text-accent-ink">{today.minutes}/{today.goal}</span><span className={tagText}>min today</span></span></Stat>
        <Stat open={open} setOpen={setOpen} k="book" label={`${progress.phrasesLearned} phrases learned`}><span className="flex flex-col items-start"><span className="text-lg leading-tight text-success">{progress.phrasesLearned}</span><span className={tagText}>phrases</span></span></Stat>
      </div>

      {open === "lang" && (
        <div className={pop} role="dialog" aria-label="My courses">
          <p className="text-[13px] uppercase tracking-[0.08em] text-ink-muted">My courses</p>
          <ul className="mt-3 grid gap-2">
            {COURSES.map(({ meta: c }) => (
              <li key={c.id}>
                {c.id === course.id ? (
                  <p className="flex items-center gap-3 rounded-xl bg-primary-soft p-3 ring-1 ring-primary"><FlagTile course={c.id} w={40} /><span className="text-accent-ink">{c.language}</span><Icon name="check" size={18} className="ml-auto text-accent-ink" strokeWidth={2.75} /><span className="sr-only">(current course)</span></p>
                ) : (
                  <button type="button" onClick={() => { setCourse(c.id); setOpen(null); }} className="flex w-full items-center gap-3 rounded-xl p-3 text-left ring-1 ring-line transition-colors hover:bg-surface-2">
                    <FlagTile course={c.id} w={40} /><span>{c.language}</span><span lang={c.htmlLang} className="ml-auto text-[13px] font-bold text-ink-muted">{c.ownName}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          {COURSES.length > 1 && <p className="mt-2 text-[13px] text-ink-muted">Your progress in each course is kept separately.</p>}
          <p className="mt-2 flex items-center gap-3 rounded-xl p-3 text-ink-muted">
            <span className="grid size-10 place-items-center rounded-lg border border-control"><Icon name="plus" size={20} /></span>
            More languages are coming soon
          </p>
        </div>
      )}

      {open === "streak" && <StreakPanel className={pop} />}

      {open === "min" && (
        <div className={pop} role="dialog" aria-label="Practice minutes">
          <h3 className="font-display text-2xl">{today.minutes >= today.goal ? "Daily goal reached!" : `${today.goal - today.minutes} minutes to your goal`}</h3>
          <p className="mt-1 text-ink-muted">You have practised {today.minutes} of {today.goal} minutes today. A little each day is enough.</p>
          <div className="mt-4 h-3.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, (today.minutes / today.goal) * 100)}%` }} /></div>
          <Link href="/lesson" className={cx(buttonClasses("primary", "lg", true), "mt-4")}>Keep going</Link>
        </div>
      )}

      {open === "book" && (
        <div className={pop} role="dialog" aria-label="Phrases mastered">
          <h3 className="font-display text-2xl">{progress.phrasesLearned} phrases learned</h3>
          <p className="mt-1 text-ink-muted">{progress.phrasesMastered} well known. {today.dueReview} due for review today.</p>
          <Link href="/review" className={cx(buttonClasses("secondary", "lg", true), "mt-4")}>Start review</Link>
        </div>
      )}
    </div>
  );
}

function StreakPanel({ className }: { className: string }) {
  const { today, days } = useCourse();
  return (
    <div className={className} role="dialog" aria-label="Your streak">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-3xl text-[#c05a10]">{today.streak} day streak</h3>
          <p className="mt-1 text-ink">{today.practisedToday ? "You practised today. Nice work!" : today.streak ? "Do a lesson today to keep it going." : "Do a lesson today to start one."}</p>
        </div>
        <ClayIcon name="flame" size={64} />
      </div>
      <ol className="mt-4 grid grid-cols-7 gap-1 rounded-2xl bg-surface-2 p-3" aria-label="Last seven days">
        {days.map((d, i) => (
          <li key={i} className="grid justify-items-center gap-1.5">
            <span className={cx("text-sm", d.today ? "text-accent-ink" : "text-ink-muted")}>{d.letter}</span>
            <span className="grid size-8 place-items-center rounded-full" style={{ background: d.ok ? "#f07a3c" : "var(--color-surface)", boxShadow: d.today ? "0 0 0 2px var(--color-primary)" : "inset 0 0 0 1px var(--color-control)" }}>
              {d.ok ? <Icon name="check" size={16} strokeWidth={3} className="text-[#ffffff]" /> : null}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center gap-3 rounded-2xl p-4" style={{ background: "#fdf1d6" }}>
        <ClayIcon name="check" size={44} />
        <p>
          <span className="block">{today.paused ? "Streak paused" : `Streak freezes: ${today.freezes} of 2`}</span>
          <span className="block text-sm text-ink-muted">
            {today.paused ? "Missed days won’t break your streak until you turn the pause off."
              : today.freezeCovers > 0 ? `You missed ${today.freezeCovers} day${today.freezeCovers === 1 ? "" : "s"}. A freeze keeps your streak safe once you practise.`
              : "If you miss a day, a freeze is used for you. Every 7 days in a row earns another."}
          </span>
          <span className="block text-sm text-ink-muted">{today.restDay >= 0 ? `Rest day: ${["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][today.restDay]}.` : "No rest day set."} <Link href="/settings#learning" className="text-accent-ink underline">Change</Link></span>
        </p>
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-line p-4">
        <span className={cx("grid size-11 shrink-0 place-items-center rounded-xl", today.streak >= 7 ? "text-[#ffffff]" : "bg-surface-2 text-ink-muted")} style={today.streak >= 7 ? { background: "#f07a3c" } : undefined}><Icon name={today.streak >= 7 ? "check" : "lock"} size={22} /></span>
        <p><span className="block">7-day badge</span><span className="block text-sm text-ink-muted">{today.streak >= 7 ? "Earned! Your streak is past a full week." : `Reach a 7-day streak to earn it. ${7 - today.streak} more day${7 - today.streak === 1 ? "" : "s"} to go.`}</span></p>
      </div>
      <Link href="/progress" className={cx(buttonClasses("primary", "lg", true), "mt-4")}>View progress</Link>
    </div>
  );
}

/** How each picture reads in the button's label. */
const moodWords: Record<CastMood, string> = { talk: "talking", listen: "listening", think: "thinking", happy: "happy", sad: "sad", cheer: "cheering" };

/** Maya on the path: click (or press Enter or Space) to cycle through her pictures. She starts happy on open units and thinking on locked ones. */
function MayaSpot({ locked }: { locked: boolean }) {
  const [mood, setMood] = useState<CastMood>(locked ? "think" : "happy");
  const next = () => setMood((m) => castMoods[(castMoods.indexOf(m) + 1) % castMoods.length]);
  return (
    <button type="button" onClick={next} aria-label={`Maya the cat is ${moodWords[mood]}. Change her mood.`} className="relative block w-full cursor-pointer rounded-3xl transition-transform duration-150 active:scale-95">
      <Cast kind="maya" mood={mood} className="w-full" />
    </button>
  );
}

