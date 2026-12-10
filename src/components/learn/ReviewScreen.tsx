"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { intervals, reviewDeck } from "@/lib/mock/course";
import { finishReview, useCourse } from "@/lib/progressStore";
import { AppPage, AudioButtons, Banner, Chip, panel } from "./ui";

/** Daily spaced repetition: a correct answer pushes a phrase further out, a mistake brings it back to tomorrow. */
export function ReviewScreen() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [log, setLog] = useState<{ es: string; ok: boolean; next: string }[]>([]);
  const { today } = useCourse();
  const finished = i >= reviewDeck.length;
  const caughtUp = today.reviewed > 0 && i === 0;
  const p = reviewDeck[Math.min(i, reviewDeck.length - 1)];
  const total = log.length;
  useEffect(() => { if (finished) finishReview(total); }, [finished, total]);

  const rate = (ok: boolean) => {
    const next = ok ? intervals[Math.min(intervals.length - 1, p.stage + 1)] : "tomorrow";
    setLog((l) => [...l, { es: p.es, ok, next: next === "tomorrow" ? next : `in ${next}` }]);
    setShow(false);
    setI(i + 1);
  };

  return (
    <AppPage current="review" wide>
      <Banner title="Daily review" kind="momo" mood="smile" pose="wave" from="var(--tint-lilac)" to="var(--tint-blue)" note="Phrases come back just before you would forget them, and your weak spots come first. Optional, but it keeps them fresh." action={caughtUp ? undefined : <Chip tone="blue">{Math.min(i, reviewDeck.length)} of {reviewDeck.length} done</Chip>} />
      <div className="mx-auto mt-8 grid max-w-[720px] gap-4">
        {caughtUp ? (
          <section className={cx(panel, "text-center")}>
            <Buddy kind="momo" mood="grin" pose="cheer" prop="heart" className="mx-auto w-36" />
            <h2 className="mt-4 font-display text-4xl text-balance">All caught up!</h2>
            <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">You already reviewed today. Your next phrases arrive tomorrow, just before you would forget them.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/course" className={buttonClasses("primary", "xl")}>Back to my lessons</Link>
              <Link href="/conversation" className={buttonClasses("secondary", "xl")}>Chat with Maya</Link>
            </div>
          </section>
        ) : !finished ? (
          <section className={cx(panel, "text-center")}>
            <div className="flex flex-wrap justify-center gap-2">
              {p.weak && <Chip tone="warn">A weak spot</Chip>}
              <Chip>Seen {["a day", "3 days", "a week", "3 weeks"][p.stage]} ago</Chip>
            </div>
            <p className="mt-6 text-ink-muted">How do you say…</p>
            <p className="mt-1 font-display text-4xl text-balance">{p.en}</p>
            <div className="mt-6 h-24" aria-live="polite">
              {show && (
                <>
                  <p lang="es" className="font-display text-3xl text-accent-ink">{p.es}</p>
                  <div className="mt-3 flex justify-center"><AudioButtons text={p.es} /></div>
                </>
              )}
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              {!show ? (
                <Button size="xl" onClick={() => setShow(true)}>Show the answer</Button>
              ) : (
                <>
                  <Button variant="secondary" size="xl" onClick={() => rate(false)}>Not yet · see it tomorrow</Button>
                  <Button size="xl" onClick={() => rate(true)}>I knew it · {intervals[Math.min(3, p.stage + 1)]}</Button>
                </>
              )}
            </div>
          </section>
        ) : (
          <section className={cx(panel, "text-center")}>
            <Buddy kind="maya" mood="grin" pose="cheer" className="mx-auto w-28" />
            <h2 className="mt-3 font-display text-3xl">Review done for today</h2>
            <p className="mt-1 text-ink-muted">{log.filter((l) => l.ok).length} remembered · {log.filter((l) => !l.ok).length} coming back tomorrow</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/course" className={buttonClasses("primary", "xl")}>Back to the course</Link>
              <Button variant="secondary" size="xl" onClick={() => { setI(0); setLog([]); }}>Go again</Button>
            </div>
          </section>
        )}

        <section className={panel} aria-labelledby="ladder">
          <h2 id="ladder" className="font-display text-xl">How the schedule works</h2>
          <ol className="mt-3 flex flex-wrap items-center gap-2">
            {intervals.map((t, k) => (
              <li key={t} className="flex items-center gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-accent-ink">{t}</span>
                {k < intervals.length - 1 && <Icon name="chevron" size={16} className="text-ink-muted" />}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-ink-muted">A correct answer moves a phrase to the next gap. A mistake brings it back to tomorrow.</p>
          {log.length > 0 && (
            <ul className="mt-4 grid gap-1.5 border-t border-line pt-4">
              {log.map((l, k) => (
                <li key={k} className="flex items-center justify-between gap-3">
                  <span lang="es">{l.es}</span>
                  <span className={cx("text-sm", l.ok ? "text-success" : "text-warning")}>{l.next}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AppPage>
  );
}
