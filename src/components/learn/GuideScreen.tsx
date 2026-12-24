"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Unit } from "@/lib/course";
import { useActiveCourse } from "@/lib/courseStore";
import { useCourse } from "@/lib/progressStore";
import { speak } from "@/lib/speak";
import { Banner } from "./ui";


/** A plain card: an outline, no shadow. */
const card = "rounded-[24px] border-2 border-line bg-surface p-6";

/** A key with a chin under it, which it sinks into when pressed. `--chin` is the chin's color. */
const purple = "bg-primary [--chin:#4a24a6]";
const key = "text-[#ffffff] shadow-[4px_4px_0_var(--chin)] transition-[translate,box-shadow] duration-fast hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--chin)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none";
const button = "inline-flex h-12 items-center justify-center gap-2 rounded-md px-5 font-bold";

/** One phrase or sound, boxed so it stands apart from the next. */
const row = "flex items-start gap-3 rounded-2xl border-2 border-line p-3";

/** A unit's guidebook: a short book about the unit, read a page at a time. The phrases themselves stay in the lessons. The page wraps it in AppPage. */
export function GuideScreen({ unitId }: { unitId: number }) {
  const { units, guideFor } = useActiveCourse();
  const unit = units.find((u) => u.id === unitId);
  const guide = guideFor(unitId);
  if (!unit || !guide) return null; // a unit this course doesn't have (the page answers 404 for units no course has)

  return (
    <>
      <Banner title={`Unit ${unit.id} guidebook`} note={`${unit.title}: ${guide.intro}`} kind="sunny" art="/cast/sunny-read.webp" action={<Link href="/course" className={cx(button, key, "bg-[#452994] [--chin:#2a1960]")}><Icon name="back" size={18} /> Back to the course</Link>} />
      {/* Keyed, so another unit's book opens at its first page. */}
      <Book key={unitId} unitId={unitId} />
    </>
  );
}

function Book({ unitId }: { unitId: number }) {
  const { guideFor, meta } = useActiveCourse();
  const guide = guideFor(unitId)!;
  // The learner's own progress through this unit: which lessons are done, and which comes next.
  const unit = useCourse().units.find((u) => u.id === unitId)!;
  const other = meta.teach.otherVariety; // the regional table's second column (the first is meta.variety)

  const pages: { title: string; body: ReactNode }[] = [
    { title: "In this unit", body: <Cover unit={unit} /> },
    ...guide.notes.map((n) => ({
      title: n.title,
      body: (
        <>
          <p className="mt-3 text-ink">{n.text}</p>
          <ul className="mt-4 grid gap-2">
            {(n.show ?? [0, 1]).map((i) => n.examples[i]).filter(Boolean).map((x) => <PhraseRow key={x.es} es={x.es} en={x.en} />)}
          </ul>
        </>
      ),
    })),
    {
      title: "Sounds to listen for",
      body: (
        <ul className="mt-4 grid gap-3">
          {guide.sounds.map((s) => (
            <li key={s.word} className={row}>
              <Play text={s.word} />
              <div>
                <p lang={meta.htmlLang} className="font-display text-xl text-accent-ink">{s.word}</p>
                <p className="text-ink">{s.tip}</p>
              </div>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: `${meta.variety} and ${other}`,
      body: (
        <>
          <p className="mt-3 text-ink-muted">This course teaches the {meta.language} of {meta.variety}. People everywhere will understand you; here is what you’ll hear differently in {other}.</p>
          <ul className="mt-4 grid gap-3">
            {guide.regional.map((r) => (
              <li key={r.en} className="rounded-2xl bg-surface-2 p-4">
                <p className="font-bold">{r.en}</p>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
                  <dt className="text-ink-muted">{meta.variety}</dt>
                  <dd lang={meta.htmlLang}>{r.spain}</dd>
                  <dt className="text-ink-muted">{other}</dt>
                  <dd lang={meta.htmlLang}>{r.latam}</dd>
                </dl>
                {r.note && <p className="mt-2 text-[15px] text-ink">{r.note}</p>}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    { title: "Your next step", body: <NextStep unit={unit} /> },
  ];

  const [at, setAt] = useState(0);
  const i = Math.min(at, pages.length - 1);
  // Turning a page moves to its heading, for the eye and for screen readers. Not on first opening.
  const heading = useRef<HTMLHeadingElement>(null);
  const turned = useRef(false);
  useEffect(() => { if (turned.current) heading.current?.focus(); }, [i]);
  const turn = (n: number) => { turned.current = true; setAt(n); };

  return (
    <>
      <section aria-labelledby="page" className={cx(card, "mt-6")}>
        <h2 ref={heading} id="page" tabIndex={-1} className="scroll-mt-6 font-display text-3xl text-balance outline-none">{pages[i].title}</h2>
        {pages[i].body}
      </section>

      <nav aria-label="Guidebook pages" className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div>{i > 0 && <button type="button" onClick={() => turn(i - 1)} className={cx(button, key, purple)}><Icon name="back" size={18} /> Back</button>}</div>
        <p className="text-[15px] text-ink-muted">Page {i + 1} of {pages.length}</p>
        <div className="justify-self-end">{i < pages.length - 1 && <button type="button" onClick={() => turn(i + 1)} className={cx(button, key, purple)}>Next <Icon name="back" size={18} className="rotate-180" /></button>}</div>
      </nav>
    </>
  );
}

/** The first page: what the unit is for, and its lessons with where the learner is. */
function Cover({ unit }: { unit: Unit }) {
  const next = unit.status === "current" ? unit.lessonsDone : -1;
  return (
    <>
      <p className="mt-3 text-ink-muted">By the end you can say</p>
      <p className="font-display text-2xl text-balance text-accent-ink">“{unit.canDo}”</p>
      <ol className="mt-5 grid gap-3">
        {unit.lessons.map((title, k) => {
          const done = unit.status === "done" || (unit.status === "current" && k < unit.lessonsDone);
          return (
            <li key={title} aria-current={k === next ? "step" : undefined} className={cx("flex items-center gap-3 rounded-sm border-2 p-4 shadow-[4px_4px_0_var(--chin)]", done ? "border-[#177f44] bg-[#177f44] text-[#ffffff] [--chin:#0f5f31]" : k === next ? "border-primary bg-primary text-[#ffffff] [--chin:#4a24a6]" : "border-line [--chin:var(--color-line)]")}>
              <span className="min-w-0 flex-1 text-xl font-bold">{title}</span>
              {(done || k === next) && <span className="text-sm">{done ? "Done" : "Next"}</span>}
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** The last page: a button to whatever the learner does next in this unit. */
function NextStep({ unit }: { unit: Unit }) {
  const left = unit.status === "current" && unit.lessonsDone < unit.lessons.length;
  const step =
    unit.status === "locked" ? { text: "Finish the units before this one to open its lessons.", href: "/course", go: "Back to the course" }
    : unit.status === "done" ? { text: "You’ve finished this unit. Go over it any time.", href: `/lesson?unit=${unit.id}&lesson=1`, go: "Practice lesson 1 again" }
    : left ? { text: `Next up: ${unit.lessons[unit.lessonsDone]}.`, href: "/lesson", go: `Start lesson ${unit.lessonsDone + 1}` }
    : { text: "You’ve done every lesson. Now use it in a conversation.", href: "/checkpoint", go: "Take the checkpoint" };
  return (
    <>
      <p className="mt-3 text-ink">{step.text}</p>
      <Link href={step.href} className={cx(button, key, purple, "mt-5")}>{step.go}</Link>
    </>
  );
}

/** Holds the guidebook's place while the unit loads. */
export function GuideLoading() {
  return (
    <div aria-busy="true">
      <p className="sr-only" aria-live="polite">Loading the guidebook…</p>
      <div className="h-40 rounded-[28px] border-2 border-line bg-surface-2" />
      <div className="mt-8 h-64 rounded-[24px] border-2 border-line bg-surface-2" />
    </div>
  );
}

function PhraseRow({ es, en }: { es: string; en: string }) {
  const lang = useActiveCourse().meta.htmlLang;
  return (
    <li className={row}>
      <Play text={es} />
      <div className="min-w-0">
        <p lang={lang} className="font-bold text-accent-ink">{es}</p>
        <p className="text-ink-muted">{en}</p>
      </div>
    </li>
  );
}

function Play({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      aria-label={`Listen: ${text}`}
      className={cx("grid size-10 shrink-0 place-items-center rounded-xl", key, purple)}
    >
      <Icon name="play" size={16} />
    </button>
  );
}
