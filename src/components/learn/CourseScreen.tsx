"use client";

import Image from "next/image";
import Link from "next/link";
import { addTransitionType, startTransition, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { COURSES, comingSoon, type Unit } from "@/lib/course";
import { FlagTile } from "@/components/learn/FlagTile";
import { setCourse, useActiveCourse } from "@/lib/courseStore";
import { GUEST_LESSON_LIMIT, todayStr, useCourse } from "@/lib/progressStore";
import { useAccount } from "@/lib/account";
import { readToday, useStories } from "@/lib/storyStore";
import { InstallCard } from "./gates";
import { artOf, loadArt } from "./scenes";
import { roundButton, Stage, StagePage, Turn } from "./ui";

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

/* The purple card above the lessons, closed for today: "<day>:<which card>". The next card, or the next day, shows again. */
const LEAD_KEY = "talkly:lead-dismissed";
const leadSubs = new Set<() => void>();
let closedLead: string | null = null; // also hides it when storage is unavailable
function dismissedLead() {
  try { return localStorage.getItem(LEAD_KEY) ?? closedLead; } catch { return closedLead; }
}
function dismissLead(lead: string) {
  closedLead = `${todayStr()}:${lead}`;
  try { localStorage.setItem(LEAD_KEY, closedLead); } catch { /* private mode */ }
  leadSubs.forEach((f) => f());
}
const subscribeLead = (cb: () => void) => { leadSubs.add(cb); return () => { leadSubs.delete(cb); }; };

/* Each unit has its own color: a coin (face and base) for the lesson to do next. */
const coins = [["#6a3fd8", "#4a24a6"], ["#14816e", "#0c5a4c"], ["#cf4a22", "#8f2f10"], ["#7a45e8", "#4f27b0"], ["#c93358", "#8f1f3c"], ["#1d6fc9", "#124a8a"]];
/** The course outline moves from A1 to A2 here. */
const A2_FROM = 14;

/** The course, one unit at a time: the unit on the colored panel, its lessons as stops beside it. */
export function CourseScreen() {
  const { meta } = useActiveCourse();
  return <Course key={meta.id} />; // another course starts at its own current unit
}

function Course() {
  const { units, current } = useCourse();
  const { meta } = useActiveCourse();
  const [picked, setPicked] = useState<number | null>(null);
  const [map, setMap] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const toTitle = useRef(false); // move the focus to the title once the picked unit is in
  const asked = useRef<number | null>(null); // the unit asked for last, which may still be sliding in
  // Next keeps this page alive (hidden) after you leave it: open on the current unit next time.
  useLayoutEffect(() => () => { asked.current = null; setPicked(null); setMap(false); }, []);

  const here = current ?? units[units.length - 1];
  const u = units.find((x) => x.id === picked) ?? here;
  const at = units.indexOf(u);
  const go = async (id: number) => {
    const from = asked.current ?? u.id;
    asked.current = id;
    // The neighbors are loaded already; a unit further away gets a moment.
    await Promise.race([loadArt(artOf(meta.id, id)), new Promise((done) => setTimeout(done, 400))]);
    if (asked.current !== id) return; // another unit was asked for meanwhile
    startTransition(() => {
      addTransitionType(id < from ? "turn-prev" : "turn-next");
      setPicked(id);
      setMap(false);
    });
  };
  /** One unit on or back, counted from the one asked for last, so quick presses add up. */
  const step = (by: 1 | -1) => {
    const to = units[units.findIndex((x) => x.id === (asked.current ?? u.id)) + by];
    if (to) void go(to.id);
  };
  useEffect(() => {
    if (toTitle.current) { toTitle.current = false; title.current?.focus(); }
    for (const id of [u.id - 1, u.id + 1]) if (units.some((x) => x.id === id)) void loadArt(artOf(meta.id, id));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when another unit is shown; the list of units is rebuilt on every render
  }, [u.id, meta.id]);

  return (
    <StagePage current="learn" fill fixed stage={
      <Stage
        art={artOf(meta.id, u.id)}
        top={
          <nav aria-label="Units" className="flex items-center gap-2.5">
            <button type="button" aria-label="Previous unit" disabled={at === 0} onClick={() => step(-1)} className={roundButton}><Icon name="back" size={22} /></button>
            <button type="button" aria-expanded={map} onClick={() => setMap(!map)} className="min-h-12 flex-1 rounded-full bg-primary-soft px-4 font-display font-extrabold text-accent-ink transition-colors hover:bg-surface-2">{map ? "Close the list" : `All ${units.length} units`}</button>
            <button type="button" aria-label="Next unit" disabled={at === units.length - 1} onClick={() => step(1)} className={roundButton}><Icon name="back" size={22} className="rotate-180" /></button>
          </nav>
        }
      >
        <div aria-live="polite">
          <Turn id={u.id}><div>
          <div className="mb-2 flex w-max items-center gap-3 lg:mb-3 lg:gap-4">
            <p className="font-bold whitespace-nowrap lg:text-lg">{u.id >= A2_FROM ? "A2" : "A1"} · Unit {u.id}</p>
            <Link href={`/guide/${u.id}`} aria-label={`Unit ${u.id} guidebook`} className={buttonClasses("secondary", "md")}>Guidebook</Link>
          </div>
          <h1 ref={title} tabIndex={-1} className="font-display text-3xl leading-[1.08] text-balance outline-none lg:text-5xl lg:leading-[1.05]">{u.title}</h1>
          <p className="mt-1.5 text-pretty lg:mt-3 lg:text-xl"><span className="hidden lg:inline">By the end: </span><b>{u.canDo}</b></p>
          </div></Turn>
        </div>
      </Stage>
    }>
      <div className="flex flex-1 flex-col gap-6 lg:gap-[min(1.5rem,2dvh)]">
        <StatsBar />
        <Turn id={map ? "list" : u.id}><div className="flex flex-1 flex-col gap-6 lg:gap-[min(1.5rem,2dvh)]">
        {map ? (
          <UnitList units={units} shown={u.id} onPick={(id) => { if (id === u.id) { setMap(false); title.current?.focus(); } else { toTitle.current = true; void go(id); } }} />
        ) : u.id === here.id ? (
          <Today u={u} />
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-lg font-bold">{u.status === "done" ? "You finished this unit." : `This unit opens after Unit ${u.id - 1}.`}</p>
              <button type="button" onClick={() => void go(here.id)} className={buttonClasses("primary", "lg")}>Back to Unit {here.id}</button>
            </div>
            <Stops u={u} />
          </>
        )}
        </div></Turn>
        <nav aria-label="Footer" className="mt-auto flex flex-wrap gap-x-5 text-sm text-ink-muted">
          {["About", "Help", "Privacy", "Terms"].map((l) => <Link key={l} href={`/${l.toLowerCase()}`} className="inline-flex min-h-11 items-center hover:text-ink hover:underline lg:min-h-8">{l}</Link>)}
        </nav>
      </div>
    </StagePage>
  );
}

/** The current unit. The page has one big button: the next lesson, or what is worth doing more right now. */
function Today({ u }: { u: Unit }) {
  const { today, onboarded, guestLessons, lessonsFinished } = useCourse();
  const { signedIn, pending } = useAccount();
  const welcomeHidden = useSyncExternalStore(subscribeWelcome, welcomeDismissed, () => true);
  const storyDone = readToday(useStories());
  const due = today.reviewed ? 0 : today.dueReview;
  const phrases = `${due} phrase${due === 1 ? "" : "s"}`;
  const lessonDone = today.lessonsToday > 0;

  const closed = useSyncExternalStore(subscribeLead, dismissedLead, () => null);
  const next = u.status === "done" ? "finished" : !pending && !signedIn && guestLessons >= GUEST_LESSON_LIMIT ? "account" : lessonDone && due > 0 ? "review" : lessonDone && !storyDone ? "story" : null;
  // Closed: the next lesson gets the big button back, and the review or story moves to "Also today".
  const lead = next && closed === `${todayStr()}:${next}` ? null : next;
  const close = () => { if (next) dismissLead(next); };
  const also = [
    ...(due > 0 && lead !== "review" ? [{ href: "/review", t: `Review ${phrases}` }] : []),
    ...(!storyDone && lead !== "story" ? [{ href: "/story", t: "Read a story" }] : []),
  ];
  const setUp = !onboarded && !welcomeHidden && u.status !== "done";
  return (
    <>
      {setUp && (
        <section className="flex items-center gap-4 rounded-2xl bg-primary-soft p-4 lg:py-1.5">
          <div className="min-w-0 flex-1 lg:flex lg:items-center lg:justify-between lg:gap-4">
            <div>
            <h2 className="font-display text-xl leading-tight">Let’s set up your course</h2>
            <p className="short:lg:hidden">Tell Maya your goal and time. About 2 minutes.</p>
            </div>
            <Link href="/onboarding" className={cx(buttonClasses("secondary", "md"), "mt-2 lg:mt-0 lg:shrink-0")}>Set it up</Link>
          </div>
          <button type="button" aria-label="Dismiss" onClick={dismissWelcome} className="grid size-11 shrink-0 place-items-center self-start lg:self-center rounded-full hover:bg-surface"><Icon name="close" size={20} /></button>
        </section>
      )}
      {lead === "finished" && <Lead onClose={close} art="maya-cheer" title="You finished every unit!" note="Look back at everything you can now do, or keep your phrases fresh with a review." href="/progress" go="See what I can do" />}
      {lead === "account" && <Lead onClose={close} art="maya-happy" title="Keep your progress" note={`You’ve used your ${GUEST_LESSON_LIMIT} free lessons. Create a free account to carry on.`} href="/sign-up?next=/course" go="Create account" />}
      {lead === "review" && <Lead onClose={close} art="momo-cards" title="Nice work!" note="Today’s lesson is done. Next, a short review with Momo." href="/review" go={`Review ${phrases}`} />}
      {lead === "story" && <Lead onClose={close} art="sunny-read" title="Nice work!" note="Today’s lesson is done. Next, a short story with Sunny." href="/story" go="Read a story" />}
      <Stops u={u} quiet={lead !== null} tight={setUp || lead !== null} />
      <nav aria-label="Also today" className={cx("flex flex-wrap items-center gap-x-5 border-t-2 border-line pt-3 lg:pt-1.5", also.length === 0 && "max-lg:hidden xl:hidden")}>
        <span className="font-bold">Also today</span>
        {also.map((a) => <Link key={a.href} href={a.href} className="inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4">{a.t}</Link>)}
        {/* The stats row has this as a button, except where the row is too narrow for it. */}
        <Link href="/free-talk" className="hidden min-h-11 items-center font-bold text-accent-ink underline underline-offset-4 lg:max-xl:inline-flex">Practice speaking</Link>
      </nav>
      {/* On a computer the page is one screen: installing is in the More menu there. */}
      {lessonsFinished >= 1 && <InstallCard className="lg:hidden" />}
    </>
  );
}

/** What to do next, when it isn't the next lesson: a purple card with a character and the page's big button. It can be closed. */
function Lead({ art, title, note, href, go, onClose }: { art: string; title: string; note: string; href: string; go: string; onClose: () => void }) {
  return (
    <section className="relative flex items-center gap-4 rounded-[20px] bg-[#6a3fd8] p-4 text-[#ffffff] sm:gap-6 sm:px-5 lg:py-[min(1rem,1.6dvh)]">
      <Image src={`/cast/${art}.webp`} alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" className="h-auto w-24 shrink-0 select-none sm:w-36 lg:w-[min(9rem,15dvh)]" />
      <div className="min-w-0 flex-1">
        <h2 className="pr-10 font-display text-3xl leading-tight text-balance">{title}</h2>
        <p className="mt-1 mb-3 lg:mb-[min(0.75rem,1.2dvh)] xl:pr-10">{note}</p>
        <Link href={href} className={buttonClasses("secondary", "lg")} style={{ "--ledge": "#4a24a6" } as React.CSSProperties}>{go}</Link>
      </div>
      <button type="button" aria-label="Close this card for today" onClick={onClose} className="absolute top-2 right-2 grid size-11 place-items-center rounded-full transition-colors hover:bg-[#4a24a6] focus-visible:outline-[#ffffff]"><Icon name="close" size={20} /></button>
    </section>
  );
}

/** Every unit, to look around the course. */
function UnitList({ units, shown, onPick }: { units: Unit[]; shown: number; onPick: (id: number) => void }) {
  const done = units.filter((u) => u.status === "done").length;
  return (
    <section aria-labelledby="all-units">
      <h2 id="all-units" className="font-display text-3xl lg:text-4xl">The whole course</h2>
      <p className="mt-1 text-ink-muted">{done} of {units.length} units done. Pick one to look around.</p>
      <ul className="-mx-2.5 mt-4 grid lg:mt-[min(1rem,1.4dvh)] gap-x-2 gap-y-0.5 xl:grid-cols-2">
        {units.map((u) => (
          <li key={u.id}>
            <button type="button" onClick={() => onPick(u.id)} aria-current={u.id === shown ? "true" : undefined} className={cx("flex min-h-12 w-full items-center gap-3 rounded-xl px-2.5 py-1 lg:min-h-[min(3rem,4.9dvh)] lg:py-0 text-left leading-tight font-bold transition-colors", u.id === shown ? "bg-primary-soft" : "hover:bg-surface-2")}>
              <span className={cx("grid size-9 shrink-0 place-items-center rounded-full font-display short:size-8", u.status === "locked" ? "bg-surface-2 text-ink-muted" : "text-[#ffffff]")} style={u.status === "locked" ? undefined : { background: u.status === "done" ? "#1a8f4c" : "#6a3fd8" }}>{u.id}</span>
              <span className="flex-1">{u.title}</span>
              {u.status !== "locked" && <span className="text-sm font-normal text-ink-muted">{u.status === "done" ? "Done" : "You are here"}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* How far each stop sits from the left, so the line between them curves. */
const bend = [0, 26, 40, 26, 0, 14];
const COIN = 78;
/* Sizes on the path are parts of a coin, and a coin is smaller in a short window, so the whole unit fits on a computer. */
const part = (px: number) => `calc(var(--coin) * ${px / COIN})`;

/** A unit's lessons and its checkpoint, as named stops down a line. `quiet`: something else has the page's big button. */
function Stops({ u, quiet, tight }: { u: Unit; quiet?: boolean; /** Something sits above the stops: smaller coins on a computer, so it all still fits the window. */ tight?: boolean }) {
  const { meta, lessonContent } = useActiveCourse();
  const names = [...u.lessons, "Checkpoint with Maya"];
  const [face, base] = coins[(u.id - 1) % coins.length];
  // The path fills the room there is, 10px from what is above and below it (the margins take back the rest of the column's gap).
  // The lines share the spare height; the lesson to do next takes less of it, as its line is long already.
  return (
    <ol aria-label={`Unit ${u.id} lessons`} className={cx("my-[calc(10px-1.5rem)] flex flex-1 flex-col lg:my-[calc(10px-min(1.5rem,2dvh))] [--coin:78px] [--line:22px] lg:[--coin:min(78px,5.8dvh)] lg:[--line:clamp(10px,9dvh-50px,20px)]", !tight && "xl:[--coin:min(78px,6.6dvh)]")}>
      {names.map((name, k) => {
        const check = k === names.length - 1;
        const x = bend[k % bend.length];
        const next = bend[(k + 1) % bend.length];
        const state = u.status === "done" || k < u.lessonsDone ? "done" : u.status === "current" && k === u.lessonsDone ? "now" : "later";
        const now = state === "now";
        const look = state === "done" ? { face: "#1a8f4c", base: "#0f5f31", fg: "#ffffff" } : now ? { face, base, fg: "#ffffff" } : { face: "#e7e3da", base: "#cfc9bb", fg: "#6f6a5f" };
        // A finished lesson opens again, by its number. The checkpoint opens early too, as a preview that doesn't unlock anything.
        const href = check ? (u.status === "current" ? "/checkpoint" : undefined) : state === "done" ? `/lesson?unit=${u.id}&lesson=${k + 1}` : now ? "/lesson" : undefined;
        const note = check ? (state === "done" ? "Passed" : href ? "A short role-play. Take a look" : "A short role-play") : state === "done" ? "Done. Practice again" : `Lesson ${k + 1}`;

        const coin = check ? (
          <span aria-hidden="true" className={cx("relative grid shrink-0 place-items-center rounded-full bg-bg transition-transform duration-150 group-hover:translate-y-[2px]", state === "later" && "[&>svg]:opacity-55")} style={{ width: part(COIN), height: part(72), marginLeft: part(x) }}><ClayIcon name="target" size={70} tone="purple" className="size-[90%]" /></span>
        ) : (
          // A tilted coin: an oval face on a darker base 8px lower. Only the face sinks, halfway on hover and fully on press.
          <span aria-hidden="true" className="relative block shrink-0" style={{ width: part(COIN), height: part(72), marginLeft: part(x) }}>
            <span className={cx("absolute inset-x-0 bottom-0 h-[89%] rounded-[50%]", now && "ring-[6px] ring-line")} style={{ background: look.base }} />
            <span className={cx("absolute inset-x-0 top-0 grid h-[89%] place-items-center rounded-[50%]", href && "transition-transform duration-150 group-hover:translate-y-[4px] group-active:translate-y-[8px]")} style={{ background: look.face, color: look.fg }}>
              <Icon name={state === "done" ? "check" : now ? "star" : "lock"} size={state === "later" ? 26 : 34} strokeWidth={state === "done" ? 3 : 2} />
            </span>
          </span>
        );
        const row = "relative flex items-start gap-4 sm:gap-6";
        const words = (
          <span className={cx("min-w-0 flex-1 pt-2.5 lg:pt-[min(0.6rem,0.2dvh)] short:lg:flex short:lg:items-baseline short:lg:gap-3 short:lg:pt-1.5", state === "later" && "text-ink-muted")}>
            <span className={cx("block text-xl leading-tight font-bold", href && "group-hover:underline")}>{name}</span>
            <span className="block text-ink-muted lg:leading-snug">{note}{state === "later" && !href && <span className="sr-only">, locked</span>}</span>
          </span>
        );
        return (
          <li key={name} aria-current={now ? "step" : undefined} className={cx("relative", !check && "pb-3 lg:pb-[min(0.75rem,0.9dvh)]")} style={check ? undefined : { flexGrow: now && !quiet ? 0.5 : 1, minHeight: `calc(${part(72)} + var(--line))` }}>
            {/* The line to the next stop, from the middle of one coin to the middle of the other. At least --line of it shows between them. */}
            {!check && (
              <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute left-0 h-full overflow-visible" style={{ top: part(36), width: part(COIN + 40) }} viewBox={`0 0 ${COIN + 40} 100`} preserveAspectRatio="none">
                <path d={`M${x + COIN / 2} 0C${x + COIN / 2} 50 ${next + COIN / 2} 50 ${next + COIN / 2} 100`} fill="none" stroke="var(--color-line)" strokeWidth="12" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            {now && href && quiet ? (
              <div className={cx(row, "items-center")}>
                <Link href={href} aria-hidden="true" tabIndex={-1} className="group shrink-0">{coin}</Link>
                <div className="min-w-0 flex-1">
                  <p className="text-xl leading-tight font-bold">{name}</p>
                  <p className="text-ink-muted">{check ? "Last stop in this unit" : `Lesson ${k + 1} of ${u.lessons.length}`}</p>
                </div>
                <Link href={href} aria-label={`${check ? "Start checkpoint" : "Start lesson"}: ${name}`} className={cx(buttonClasses("secondary", "md"), "shrink-0")}>Start</Link>
              </div>
            ) : now && href ? (
              <div className={row}>
                <Link href={href} aria-hidden="true" tabIndex={-1} className="group shrink-0">{coin}</Link>
                <div className="min-w-0 flex-1 pb-4 lg:pb-[min(1rem,0.5dvh)]">
                  <p className="font-bold text-ink-muted">{check ? "Last stop in this unit" : `Lesson ${k + 1} of ${u.lessons.length}`}</p>
                  <h2 className={cx("font-display text-3xl leading-tight text-balance", !tight && "lg:text-4xl")}>{name}</h2>
                  {check ? <p>A short role-play. Pass it to open the next unit.</p> : <p lang={meta.htmlLang} className="text-xl font-bold text-accent-ink">{lessonContent(u.id, k).phrases[0]?.es}</p>}
                  <Link href={href} aria-label={`${check ? "Start checkpoint" : "Start lesson"}: ${name}`} className={cx(buttonClasses("primary", "xl"), "mt-3 lg:mt-[min(0.75rem,1dvh)]")}>{check ? "Start checkpoint" : "Start lesson"}</Link>
                </div>
              </div>
            ) : href ? <Link href={href} className={cx(row, "group")}>{coin}{words}</Link> : <div className={row}>{coin}{words}</div>}
          </li>
        );
      })}
    </ol>
  );
}

type Key = "lang" | "streak";

function Stat({ k, open, setOpen, label, menu, children }: { k: Key; open: Key | null; setOpen: (k: Key | null) => void; label: string; /** Opens a list to pick from: gets an outline, so it reads as a button. */ menu?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-expanded={open === k} aria-label={label} onClick={() => setOpen(open === k ? null : k)} className={cx("flex min-h-11 items-center gap-2 rounded-xl px-2 text-lg font-extrabold transition-colors", menu && "ring-2 ring-line", open === k ? cx("bg-surface", !menu && "ring-1 ring-line") : "hover:bg-surface-2")}>
      {children}
    </button>
  );
}

/** The stats row: streak, minutes, speaking practice and the course. Streak and course open a small panel; click outside or press Esc to close. A phone's top bar has the first two already. */
function StatsBar() {
  const [open, setOpen] = useState<Key | null>(null);
  const soon = comingSoon(COURSES.map((c) => c.meta.id));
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
      <div className="flex min-h-11 items-center gap-2 whitespace-nowrap" role="group" aria-label="Your stats">
        {today.showStreak && <span className="hidden lg:flex"><Stat open={open} setOpen={setOpen} k="streak" label={`${today.streak} day streak`}><Image src={today.practisedToday ? "/icons/flame-on.svg" : "/icons/flame-off.svg"} alt="" width={30} height={30} /> {today.streak} day{today.streak === 1 ? "" : "s"}</Stat></span>}
        <p className="hidden items-center gap-1.5 text-lg font-extrabold lg:flex"><ClayIcon name="mic" size={30} /> {today.minutes} of {today.goal} min</p>
        <Link href="/free-talk" className={cx(buttonClasses("secondary", "md"), "lg:max-xl:hidden xl:ml-1")}>Practice speaking</Link>
        <span className="ml-auto"><Stat open={open} setOpen={setOpen} k="lang" menu label={`Course: ${course.language}. Switch language`}><FlagTile course={course.id} w={36} /> <span className="lg:max-[1400px]:hidden">{course.language}</span></Stat></span>
      </div>

      {open === "lang" && (
        <div className={pop} role="dialog" aria-label="My courses">
          <p className="text-[13px] uppercase tracking-[0.08em] text-ink-muted">My courses</p>
          <ul className="mt-3 grid gap-2">
            {COURSES.map(({ meta: c }) => (
              <li key={c.id}>
                {c.id === course.id ? (
                  <p className="flex items-center gap-3 rounded-xl bg-primary-soft p-3 ring-1 ring-primary"><FlagTile course={c.id} w={40} /><span className="min-w-0"><span className="block text-accent-ink">{c.language}</span><span lang={c.htmlLang} className="block text-[13px] font-bold text-ink-muted">{c.ownName}</span></span><Icon name="check" size={18} className="ml-auto text-accent-ink" strokeWidth={2.75} /><span className="sr-only">(current course)</span></p>
                ) : (
                  <button type="button" onClick={() => { setCourse(c.id); setOpen(null); }} className="flex w-full items-center gap-3 rounded-xl p-3 text-left ring-1 ring-line transition-colors hover:bg-surface-2">
                    <FlagTile course={c.id} w={40} /><span className="min-w-0"><span className="block">{c.language}</span><span lang={c.htmlLang} className="block text-[13px] font-bold text-ink-muted">{c.ownName}</span></span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          {COURSES.length > 1 && <p className="mt-2 text-[13px] text-ink-muted">Your progress in each course is kept separately.</p>}
          {soon.length > 0 && (
            <>
            <p className="mt-4 text-[13px] uppercase tracking-[0.08em] text-ink-muted">Coming soon</p>
            <ul className="mt-2 grid gap-2">
              {soon.map((p) => (
                <li key={p.id} className="flex items-center gap-3 rounded-xl border-2 border-dashed border-line p-3 text-ink-muted">
                  <FlagTile course={p.id} w={40} /><span>{p.language}</span><span lang={p.htmlLang} className="ml-auto text-[13px] font-bold">{p.ownName}</span>
                </li>
              ))}
            </ul>
            </>
          )}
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
          <p className="mt-1 text-ink">{today.practisedToday ? "You practiced today. Nice work!" : today.streak ? "Do a lesson today to keep it going." : "Do a lesson today to start one."}</p>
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
              : today.freezeCovers > 0 ? `You missed ${today.freezeCovers} day${today.freezeCovers === 1 ? "" : "s"}. A freeze keeps your streak safe once you practice.`
              : "If you miss a day, a freeze is used for you. Every 7 days in a row earns another."}
          </span>
          <span className="block text-sm text-ink-muted">{today.restDay >= 0 ? `Rest day: ${["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][today.restDay]}.` : "No rest day set."} <Link href="/settings/learning" className="text-accent-ink underline">Change</Link></span>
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
