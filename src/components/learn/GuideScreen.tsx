"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { speak } from "@/lib/speak";
import { Banner, panel } from "./ui";


/** A unit's guidebook: the grammar and sounds behind its phrases, Spain vs Latin America, and every phrase. The page wraps it in AppPage. */
export function GuideScreen({ unitId }: { unitId: number }) {
  const { units, guideFor, lessonContent, phraseNotes, meta } = useActiveCourse();
  const other = meta.teach.otherVariety; // the regional table's second column (the first is meta.variety)
  const unit = units.find((u) => u.id === unitId);
  const guide = guideFor(unitId);
  if (!unit || !guide) return null; // a unit this course doesn't have (the page answers 404 for units no course has)

  // The unit's phrases, lesson by lesson. Review lessons repeat earlier phrases, so each phrase shows once.
  const seen = new Set<string>();
  const lessons = unit.lessons
    .map((title, idx) => ({ title, phrases: lessonContent(unitId, idx).phrases.filter((p) => (seen.has(p.es) ? false : (seen.add(p.es), true))) }))
    .filter((l) => l.phrases.length > 0);

  return (
    <>
      <Banner title={`Unit ${unit.id} guidebook`} note={`${unit.title}: ${guide.intro}`} kind="sunny" mood="talk" />
      <div className="mt-5"><BackLink /></div>

      <section aria-labelledby="how" className="mt-8">
        <h2 id="how" className="font-display text-3xl">How it works</h2>
        <div className="mt-4 grid gap-4">
          {guide.notes.map((n) => (
            <article key={n.title} className={panel}>
              <h3 className="font-display text-2xl text-balance">{n.title}</h3>
              <p className="mt-2 text-ink">{n.text}</p>
              <ul className="mt-4 grid gap-2">
                {n.examples.map((x) => <PhraseRow key={x.es} es={x.es} en={x.en} />)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="sounds" className={cx(panel, "mt-8")}>
        <h2 id="sounds" className="font-display text-3xl">Sounds to listen for</h2>
        <ul className="mt-4 grid gap-3">
          {guide.sounds.map((s) => (
            <li key={s.word} className="flex items-start gap-3">
              <Play text={s.word} />
              <div>
                <p lang={meta.htmlLang} className="font-display text-xl text-accent-ink">{s.word}</p>
                <p className="text-ink">{s.tip}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="regional" className={cx(panel, "mt-8")}>
        <h2 id="regional" className="font-display text-3xl">{meta.variety} and {other}</h2>
        <p className="mt-1 text-ink-muted">This course teaches the {meta.language} of {meta.variety}. People everywhere will understand you; here is what you’ll hear differently in {other}.</p>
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
      </section>

      <section aria-labelledby="phrases" className="mt-8">
        <h2 id="phrases" className="font-display text-3xl">Every phrase in this unit</h2>
        <div className="mt-4 grid gap-4">
          {lessons.map((l) => (
            <article key={l.title} className={panel}>
              <h3 className="font-display text-xl">{l.title}</h3>
              <ul className="mt-3 grid gap-2">
                {l.phrases.map((p) => <PhraseRow key={p.es} es={p.es} en={p.en} note={phraseNotes[p.es]} />)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8"><BackLink /></div>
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

function PhraseRow({ es, en, note }: { es: string; en: string; note?: string }) {
  const lang = useActiveCourse().meta.htmlLang;
  return (
    <li className="flex items-start gap-3">
      <Play text={es} />
      <div className="min-w-0">
        <p lang={lang} className="font-bold text-accent-ink">{es}</p>
        <p className="text-ink-muted">{en}</p>
        {note && <p className="mt-1 text-[15px] text-ink"><span className="font-bold">Good to know:</span> {note}</p>}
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
      className="grid size-10 shrink-0 place-items-center rounded-xl border-2 border-line bg-surface text-accent-ink shadow-[3px_3px_0_var(--color-line)] transition-[translate,box-shadow] duration-fast hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0_var(--color-line)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
    >
      <Icon name="play" size={16} />
    </button>
  );
}

function BackLink() {
  return (
    <Link href="/course" className={buttonClasses("secondary", "lg")}>
      <Icon name="back" size={18} /> Back to the course
    </Link>
  );
}
