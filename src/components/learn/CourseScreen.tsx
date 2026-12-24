"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import type { BuddyKind } from "@/components/buddy/Buddy";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { Cast, castMoods, type CastMood } from "@/components/buddy/Cast";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import ES from "country-flag-icons/react/3x2/ES";
import FR from "country-flag-icons/react/3x2/FR";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES, type CourseId, type Unit } from "@/lib/course";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { GUEST_LESSON_LIMIT, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { readToday, useStories } from "@/lib/storyStore";
import { InstallCard } from "./gates";
import { AppPage, panel, railToTop } from "./ui";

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
            {finished.map((u) => <FinishedUnit key={u.id} u={u} i={u.id - 1} />)}
          </section>
        )}
      </div>
    </AppPage>
  );
}

/** A finished unit: folded to one card, which opens its path so any lesson can be done again. */
function FinishedUnit({ u, i }: { u: Unit; i: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={cx(panel, "flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-surface-2")}>
        <span className="grid size-12 shrink-0 place-items-center rounded-full text-[#ffffff]" style={{ background: "#1a8f4c", boxShadow: "0 4px 0 #0f5f31" }}><Icon name="check" size={24} strokeWidth={3} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-ink-muted">Unit {u.id} · {u.title}</span>
          <span className="block text-success">“{u.canDo}”</span>
        </span>
        <span className="text-[13px] uppercase tracking-[0.06em] text-accent-ink">{open ? "Close" : "Practise"}</span>
      </button>
      <div id={id} hidden={!open}>{open && <Path u={u} i={i} className="mt-8" />}</div>
    </div>
  );
}

function UnitPath({ u, i }: { u: Unit; i: number }) {
  const { meta: course } = useActiveCourse();
  const unitArt = unitArtByCourse[course.id];
  const locked = u.status === "locked";
  return (
    <section aria-labelledby={`u${u.id}`}>
      {/* Unit banner: label and title on the left. On wider screens the guidebook sits top right, and the unit's
          illustration peeks up from the bottom edge below it, cut off at about half height. */}
      <header
        className={cx("sticky top-3 z-10 overflow-hidden rounded-2xl px-5 pt-4 pb-5 text-[#ffffff]", unitArt[u.id] && "sm:min-h-[176px] sm:pr-[var(--art-pr)]")}
        style={{ background: unitColour[i % unitColour.length], ...(unitArt[u.id] && { "--art-pr": `${Math.round((unitArt[u.id].w * 184) / unitArt[u.id].h) + 32}px` }) } as CSSProperties}
      >
        <p className="flex items-center gap-2 font-display text-[15px] font-extrabold uppercase tracking-[0.05em] opacity-90"><Icon name="back" size={16} strokeWidth={2.75} /> {course.level} · Unit {u.id}</p>
        <h2 id={`u${u.id}`} className="mt-0.5 font-display text-2xl leading-tight text-balance">{u.title}</h2>
        {/* Pressable button: a darker shade of the header's colour (as on the daily goal buttons) with a darker outline, with thicker bottom and right edges as the ledge. Pressing collapses the ledge and moves the button down and right by the same amount. */}
        <Link href={`/guide/${u.id}`} aria-label={`Unit ${u.id} guidebook`} className={cx("mt-3 inline-flex h-11 items-center gap-2 rounded-[16px] border-2 border-r-[5px] border-b-[5px] px-3 font-display text-[16px] font-extrabold uppercase tracking-[0.04em] transition-[translate,border-width] duration-100 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:border-r-[3.5px] hover:border-b-[3.5px] active:translate-x-[3px] active:translate-y-[3px] active:border-r-2 active:border-b-2 sm:px-4", unitArt[u.id] && "sm:absolute sm:top-4 sm:right-5 sm:z-[1] sm:mt-0")} style={{ background: `color-mix(in srgb, ${unitColour[i % unitColour.length]} 65%, black)`, borderColor: `color-mix(in srgb, ${unitColour[i % unitColour.length]} 40%, black)` }}>
          <Icon name="book" size={22} strokeWidth={2.75} /> <span className="pt-0.5">Guidebook</span>
        </Link>
        {unitArt[u.id] && (
          <Image src={unitArt[u.id].src} alt="" width={unitArt[u.id].w} height={unitArt[u.id].h} priority={i === 0} className="pointer-events-none absolute right-5 -bottom-[78px] hidden h-[184px] w-auto select-none sm:block" />
        )}
      </header>

      {locked && (
        <p className="mx-auto mt-8 max-w-[30ch] text-center text-ink-muted">{u.goal}</p>
      )}

      <Path u={u} i={i} className="mt-20" />
    </section>
  );
}

/** A unit's lessons and checkpoint, as a winding path of buttons. */
function Path({ u, i, className }: { u: Unit; i: number; className: string }) {
  const locked = u.status === "locked";
  const nodes = [...u.lessons.map((l) => ({ label: l, kind: "lesson" as const })), { label: `Checkpoint: ${u.title}`, kind: "check" as const }];
  const state = (k: number): NodeState => (locked ? "locked" : u.status === "done" || k < u.lessonsDone ? "done" : k === u.lessonsDone ? "current" : "todo");
  return (
    <ol className={cx("flex flex-col items-center gap-3 pb-4", className)}>
      {nodes.map((n, k) => {
        const st = state(k);
        const check = n.kind === "check";
        // Where the button goes: a learnt lesson opens again, by its number. Without one it isn't a button.
        const href = check ? (!locked && st !== "done" ? "/checkpoint" : undefined) : st === "done" ? `/lesson?unit=${u.id}&lesson=${k + 1}` : st === "current" ? "/lesson" : undefined;
        const mayaSide = wiggle[k % wiggle.length] > 0 || (u.status !== "current" && k % 8 < 4) ? "left" : "right";
        return (
          <li key={n.label} className="relative" style={{ transform: `translateX(${wiggle[k % wiggle.length]}px)` }}>
            <PathNode state={st} check={check} label={n.label} index={k + 1} href={href} colour={unitColour[i % unitColour.length]} shade={unitShadow[i % unitShadow.length]} />
            {st === "current" && href && <WeAreHere side={mayaSide === "left" ? "right" : "left"} href={href} />}
            {/* In the unit being learnt Maya stands by the lesson to do next, on the roomier side; elsewhere she has a fixed spot. */}
            {(u.status === "current" ? st === "current" : k % 4 === 2) && (
              <MayaBeside side={mayaSide} here={st === "current"} locked={locked} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/**
 * The purple sign across from Maya: a chunky block with a big point on the
 * lesson to do next, flat with a light purple edge, nudging toward it. Two
 * lines on phones, where there's less room. It opens the lesson too, but the
 * button's own link already says so to screen readers and the keyboard.
 */
function WeAreHere({ side, href }: { side: "left" | "right"; href: string }) {
  const left = side === "left";
  return (
    <Link
      href={href}
      aria-hidden="true"
      tabIndex={-1}
      className={cx("absolute top-1/2 w-[58px] -translate-y-1/2 animate-nudge bg-primary px-1 py-2 text-center font-display text-[13px] font-extrabold uppercase leading-none tracking-[0.02em] text-on-primary [filter:drop-shadow(3px_0_0_var(--color-line))_drop-shadow(-3px_0_0_var(--color-line))_drop-shadow(0_3px_0_var(--color-line))_drop-shadow(0_-3px_0_var(--color-line))] sm:w-max sm:px-5 sm:py-3.5 sm:text-[18px] sm:tracking-[0.05em]", left ? "right-[calc(100%+6px)] [--nudge:2px] sm:right-[calc(100%+32px)] sm:[--nudge:6px]" : "left-[calc(100%+6px)] [--nudge:-2px] sm:left-[calc(100%+32px)] sm:[--nudge:-6px]")}
    >
      We are here
      <span className={cx("absolute top-1/2 h-[52px] w-4 -translate-y-1/2 bg-primary sm:h-[72px] sm:w-7", left ? "left-[calc(100%-4px)] [clip-path:polygon(0_0,100%_50%,0_100%)]" : "right-[calc(100%-4px)] [clip-path:polygon(100%_0,0_50%,100%_100%)]")} />
    </Link>
  );
}

/** Maya and the patch of ground under her, beside a button on the path. Phones only have room for her by the next lesson, and smaller. */
function MayaBeside({ side, here, locked }: { side: "left" | "right"; here: boolean; locked: boolean }) {
  return (
    <div className={cx("absolute top-1/2 w-20 -translate-y-1/2 sm:block sm:w-36", !here && "hidden", side === "left" ? "right-[calc(100%+12px)] sm:right-[calc(100%+56px)]" : "left-[calc(100%+12px)] sm:left-[calc(100%+56px)]")}>
      <span aria-hidden="true" className="absolute -bottom-2 left-1/2 h-[45%] w-[86%] -translate-x-1/2 rounded-[50%] bg-surface-2 sm:-bottom-[18px]" />
      {/* Her talking picture reaches to the right, so mirror it when the lesson is on her left. */}
      <div className={cx(here && side === "right" && "-scale-x-100")}><MayaSpot start={here ? "talk" : locked ? "think" : "happy"} /></div>
    </div>
  );
}

/** Lessons not opened yet (later in this unit, or in a locked unit) share this warm grey. */
const lockedLook = { bg: "#e7e3da", sh: "#cfc9bb", fg: "#8a8479" };

function PathNode({ state, check, label, index, href, colour, shade }: { state: NodeState; check: boolean; label: string; index: number; href?: string; colour: string; shade: string }) {
  const look = {
    done: { bg: "#1a8f4c", sh: "#0f5f31", fg: "#ffffff" },
    current: { bg: colour, sh: shade, fg: "#ffffff" },
    todo: lockedLook, // not reached yet: same grey as a locked unit's lessons
    locked: lockedLook,
  }[state];
  const current = state === "current";
  // Open the course with the lesson to do next in the middle of the screen.
  const here = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!current) return;
    // A frame later, so it isn't undone by the scroll to the top that comes with a new page.
    const frame = requestAnimationFrame(() => {
      here.current?.scrollIntoView({ block: "center", behavior: "instant" });
      railToTop(); // this is the starting position, so the sidebar still starts from its top
    });
    return () => cancelAnimationFrame(frame);
  }, [current]);
  const preview = check && !current && !!href;
  const sr = `${check ? "" : `Lesson ${index}: `}${label}, ${state === "done" ? (href ? "completed, practise again" : "completed") : current ? "start here" : preview ? "preview" : "locked"}`;

  const disc = check ? (
    <span className="grid place-items-center transition-transform duration-150 group-hover:translate-y-[2px] group-active:translate-y-1" style={{ width: 92, height: 92, filter: current || preview ? "none" : state === "done" ? "grayscale(0.4) opacity(0.9)" : "grayscale(1) opacity(0.55)" }}>
      <ClayIcon name="target" size={84} tone="purple" />
    </span>
  ) : (
    // A tilted coin: an oval face (wider than tall) on a darker base 8px lower. The base stays put;
    // only the face sinks onto it (halfway on hover, fully on click).
    <span className="relative block" style={{ width: 78, height: 72 }}>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 rounded-[50%]" style={{ height: 64, background: look.sh }} />
      <span className="absolute inset-x-0 top-0 grid place-items-center rounded-[50%] transition-transform duration-150 group-hover:translate-y-[4px] group-active:translate-y-[8px]" style={{ height: 64, background: look.bg, color: look.fg }}>
        <Icon name={state === "done" ? "check" : "star"} size={34} strokeWidth={state === "done" ? 3 : 2} />
      </span>
    </span>
  );
  const ring = current ? (
    <span className="relative grid place-items-center" style={{ width: 104, height: 104 }}>
      <svg width="104" height="104" viewBox="0 0 104 104" className="absolute inset-0 animate-ring" aria-hidden="true" focusable="false">
        <circle cx="52" cy="52" r="48" fill="none" stroke="var(--color-line)" strokeWidth="6" />
      </svg>
      {disc}
    </span>
  ) : disc;

  return (
    <div ref={here} className="relative">
      {href ? <Link href={href} aria-label={sr} title={preview ? "Preview the checkpoint" : state === "done" ? `Practise again: ${label}` : undefined} className="group">{ring}</Link> : <span role="img" aria-label={sr}>{ring}</span>}
    </div>
  );
}

function Rail() {
  const { today, lessonsFinished, current } = useCourse();
  const lessonDone = today.lessonsToday > 0;
  const storyDone = readToday(useStories());
  // The checkpoint isn't a daily goal: its card counts down the unit's lessons, then offers the role-play.
  const lessons = current?.lessons.length ?? 0;
  const left = Math.max(0, lessons - (current?.lessonsDone ?? 0));
  const quests = [
    // The minutes goal gets its own button only once the lesson goal's button is gone, so there is never a pair.
    { cast: "maya" as const, top: "maya-cheer", bg: "#f5b301", fg: "#23193f", href: lessonDone ? "/lesson" : null, go: "Keep practicing", t: `Practice ${today.goal} minutes with Maya.`, v: Math.min(today.minutes, today.goal), max: today.goal },
    { cast: "sunny" as const, top: "sunny-jump", bg: "#c2481b", fg: "#ffffff", href: "/lesson", go: "Start lesson", t: "Finish 1 lesson with Sunny.", v: lessonDone ? 1 : 0, max: 1 },
    { cast: "sunny" as const, top: "sunny-read", bg: "#6a3fd8", fg: "#ffffff", href: "/story", go: "Read a story", t: "Read 1 story with Sunny.", v: storyDone ? 1 : 0, max: 1 },
    // Only when there is something to review (or it was done today).
    ...(today.dueReview > 0 || today.reviewed > 0 ? [{ cast: "momo" as const, top: "momo-hang", bg: "#12805a", fg: "#ffffff", href: "/review", go: "Start review", t: "Review your due phrases with Momo.", v: today.reviewed > 0 ? 1 : 0, max: 1 }] : []),
  ];
  return (
    // The blocks here are flat (no ledge); the buttons inside them keep theirs.
    <div className="grid gap-4 [&>section]:shadow-none">
      <StatsBar />

      {lessonsFinished >= 1 && <InstallCard />}

      <section aria-labelledby="quests">
        <h2 id="quests" className="px-1 font-display text-xl">Daily goals</h2>
        <ul className="mt-3 grid gap-3">
          {quests.map((q) => <GoalCard key={q.t} {...q} button={q.v < q.max ? q.href : null} />)}
        </ul>
      </section>

      {current && <CheckpointCard unit={current.id} done={lessons - left} lessons={lessons} />}

      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 text-[13px] uppercase tracking-[0.06em] text-faint">
        {["About", "Help", "Privacy", "Terms"].map((l) => <Link key={l} href={`/${l.toLowerCase()}`} className="hover:text-ink hover:underline">{l}</Link>)}
      </nav>
    </div>
  );
}

/** A sidebar card: one sentence, a progress bar, and the character who helps. `button` is where its button goes, if it has one. */
function GoalCard({ cast, top, t, bg, fg, go, v, max, button }: { cast: BuddyKind; top: string; t: string; bg: string; fg: string; go: string; v: number; max: number; button: string | null }) {
  // All shades of the card's one color: a light box with a lighter edge, the button in the full color. The bar fills with that color on a very pale shade of it, so an empty one looks empty.
  const light = `color-mix(in srgb, ${bg} 60%, white)`;
  const dark = `color-mix(in srgb, ${bg} 65%, black)`;
  return (
    <li className="relative isolate overflow-hidden rounded-2xl border-2 p-4" style={{ background: light, borderColor: `color-mix(in srgb, ${bg} 35%, white)`, color: fg }}>
      {button
        ? <Image src={`/cast/${top}.webp`} alt="" aria-hidden="true" width={384} height={384} unoptimized className="pointer-events-none absolute top-0 right-2 h-24 w-auto select-none" />
        : <div aria-hidden="true" className="pointer-events-none absolute -right-2 -bottom-3 -z-10 w-24"><Cast kind={cast} mood="happy" className="w-full" /></div>}
      {/* Two lines of room, so the picture fits whole beside the sentence and the bar. */}
      <p className={cx("min-h-12", button ? "pr-24" : "pr-20")}>{t}</p>
      <div className={cx("mt-2 flex items-center gap-3", button ? "pr-24" : "pr-20")}>
        <div role="progressbar" aria-label={t} aria-valuemin={0} aria-valuemax={max} aria-valuenow={v} className="h-3.5 flex-1 overflow-hidden rounded-full" style={{ background: `color-mix(in srgb, ${bg} 30%, white)` }}>
          <div className="h-full rounded-full" style={{ background: bg, width: `${Math.max(v ? 6 : 0, (v / max) * 100)}%` }} />
        </div>
        <span className="text-sm">{v}/{max}</span>
      </div>
      {button && <Link href={button} className={cx(buttonClasses("primary", "md", true), "mt-3")} style={{ background: bg, color: fg, "--ledge": dark } as CSSProperties}>{go}</Link>}
    </li>
  );
}

/** The unit's checkpoint, under the daily goals but not one of them: a big card with Maya filling the bottom. */
function CheckpointCard({ unit, done, lessons }: { unit: number; done: number; lessons: number }) {
  const left = lessons - done;
  const t = left === 0 ? "You’re ready to take it with Maya." : `Finish ${left} more ${left === 1 ? "lesson" : "lessons"} to make it count with Maya.`;
  return (
    <section aria-labelledby="checkpoint" className="mt-4">
      <h2 id="checkpoint" className="px-1 font-display text-xl">Unit {unit} checkpoint</h2>
      {/* The light patch behind Maya keeps the purple cat clear of the purple card. */}
      {/* The card's bottom edge cuts her off under the collar. */}
      <div className="mt-3 overflow-hidden rounded-2xl border-2 border-[#a68be8] p-4 pb-0 text-center text-[#ffffff]" style={{ background: "radial-gradient(circle at 50% 80%, #c4b0f5 0%, #6a3fd8 58%)" }}>
        <p>{t}</p>
        <div className="mt-2 flex items-center gap-3">
          <div role="progressbar" aria-label={t} aria-valuemin={0} aria-valuemax={lessons} aria-valuenow={done} className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#ffffff]">
            <div className="h-full rounded-full bg-[#452994]" style={{ width: `${Math.max(done ? 6 : 0, (done / lessons) * 100)}%` }} />
          </div>
          <span className="text-sm">{done}/{lessons}</span>
        </div>
        {/* Before the lessons are done it opens as a preview, which doesn’t unlock anything. */}
        <Link href="/checkpoint" className={cx(buttonClasses("primary", "md", true), "mt-3")} style={{ background: "#452994", color: "#ffffff", "--ledge": "#2a1960" } as CSSProperties}>{left === 0 ? "Start checkpoint" : "Preview checkpoint"}</Link>
        <Image src="/cast/maya-cheer.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized className="mt-3 -mb-[37%] h-auto w-full select-none" />
      </div>
    </section>
  );
}

/** A course's flag, from the country-flag-icons set, with rounded corners and a hairline edge. */
function FlagTile({ course, w = 48 }: { course: CourseId; w?: number }) {
  const Flag = course === "fr" ? FR : ES;
  return (
    <span aria-hidden="true" className="block shrink-0 overflow-hidden rounded-[4px] ring-1 ring-[#00000026]" style={{ width: w, height: (w * 2) / 3 }}>
      <Flag className="block size-full" />
    </span>
  );
}

type Key = "lang" | "streak";

function Stat({ k, open, setOpen, label, children }: { k: Key; open: Key | null; setOpen: (k: Key | null) => void; label: string; children: React.ReactNode }) {
  return (
    <button type="button" aria-expanded={open === k} aria-label={label} onClick={() => setOpen(open === k ? null : k)} className={cx("flex flex-col items-center justify-center self-stretch rounded-xl px-2 py-1 font-extrabold tracking-[0.04em] transition-colors", open === k ? "bg-surface ring-1 ring-line" : "hover:bg-surface-2")}>
      {children}
    </button>
  );
}

/** The stats row. Each stat opens a small panel under it; click outside or press Esc to close. */
function StatsBar() {
  const [open, setOpen] = useState<Key | null>(null);
  const { meta: course } = useActiveCourse();
  const { today } = useCourse();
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
        {today.showStreak && <Stat open={open} setOpen={setOpen} k="streak" label={`${today.streak} day streak`}><span className="flex items-center gap-1"><Image src={today.practisedToday ? "/icons/flame-on.svg" : "/icons/flame-off.svg"} alt="" width={32} height={32} /><span className="text-lg text-[#c05a10]">{today.streak}</span></span></Stat>}
        <Link href="/free-talk" className={buttonClasses("primary", "lg")}>Practice speaking</Link>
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

/** Maya on the path: click (or press Enter or Space) to cycle through her pictures. */
function MayaSpot({ start }: { start: CastMood }) {
  const [mood, setMood] = useState<CastMood>(start);
  const next = () => setMood((m) => castMoods[(castMoods.indexOf(m) + 1) % castMoods.length]);
  return (
    <button type="button" onClick={next} aria-label={`Maya the cat is ${moodWords[mood]}. Change her mood.`} className="relative block w-full cursor-pointer rounded-3xl transition-transform duration-150 active:scale-95">
      <Cast kind="maya" mood={mood} className="w-full" />
    </button>
  );
}

