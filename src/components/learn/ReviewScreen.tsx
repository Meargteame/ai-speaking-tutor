"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { intervalLabels } from "@/lib/course";
import { useActiveCourse } from "@/lib/courseStore";
import { dueCards, finishReview, removeCard, reviewCard, useSaved, useToday, type Card } from "@/lib/progressStore";
import { listenMessage, scoreSpeech, useCanListen, useListen } from "@/lib/listen";
import { usePracticeClock } from "@/lib/practiceClock";
import { useOnline } from "@/lib/online";
import { useSpeakingPause } from "@/lib/speakingPause";
import { sfx } from "@/lib/sfx";
import { AppPage, AudioButtons, Banner, CantSpeakButton, Chip, SpeakingPaused, panel } from "./ui";

/** Daily spaced repetition: a correct answer pushes a phrase further out, a miss brings it back tomorrow. */
export function ReviewScreen() {
  const lang = useActiveCourse().meta.htmlLang;
  const saved = useSaved();
  const today = useToday();
  const due = dueCards(saved, today);
  const all = Object.values(saved.cards);
  // The deck is fixed when the session starts, so rating a card doesn't reshuffle it.
  const [deck, setDeck] = useState<Card[] | null>(null);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [log, setLog] = useState<{ es: string; ok: boolean; next: string }[]>([]);

  const finished = deck !== null && i >= deck.length;
  const clock = usePracticeClock(deck !== null && !finished);

  // Next keeps this page alive (hidden) after you leave it: show today's deck fresh next time.
  useLayoutEffect(() => () => { setDeck(null); setI(0); setLog([]); setShow(false); }, []);
  const start = (cards: Card[]) => { clock.take(); setDeck(cards); setI(0); setLog([]); setShow(false); };
  const p = deck?.[Math.min(i, deck.length - 1)];

  const rate = (ok: boolean) => {
    if (!deck || !p) return;
    const card = reviewCard(p.es, ok);
    const nextLog = [...log, { es: p.es, ok, next: !card || card.stage === 0 ? "tomorrow" : `in ${intervalLabels[card.stage]}` }];
    setLog(nextLog);
    setShow(false);
    setI(i + 1);
    if (i + 1 >= deck.length) finishReview(clock.take());
  };

  const weakest = [...all].sort((a, b) => a.stage - b.stage || b.misses - a.misses).slice(0, 10);

  return (
    <AppPage current="review" wide>
      <Banner title="Daily review" kind="momo" mood="think" pose="wave" note="Phrases you missed come back tomorrow. The ones you know come back later, just before you would forget them." action={deck && !finished ? <Chip tone="blue">{i} of {deck.length} done</Chip> : undefined} />
      <div className="mx-auto mt-8 grid max-w-[720px] gap-4">
        {!today ? (
          <p className="text-center text-ink-muted">Loading your phrases…</p>
        ) : deck === null ? (
          <section className={cx(panel, "text-center")}>
            {all.length === 0 ? (
              <>
                <Buddy kind="momo" mood="smile" pose="wave" className="mx-auto w-32" />
                <h2 className="mt-4 font-display text-3xl text-balance">Nothing to review yet</h2>
                <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">Finish a lesson and its phrases arrive here: the ones you missed tomorrow, the rest a few days later.</p>
                <Link href="/lesson" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Start a lesson</Link>
              </>
            ) : due.length > 0 ? (
              <>
                <Buddy kind="momo" mood="talk" pose="wave" className="mx-auto w-32" />
                <h2 className="mt-4 font-display text-3xl text-balance">{due.length} phrase{due.length > 1 ? "s" : ""} due today</h2>
                <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">{due.filter((c) => c.stage === 0).length > 0 ? "The ones you missed come first." : "About two minutes."}</p>
                <Button size="xl" className="mt-6" onClick={() => start(due)}>Start review</Button>
              </>
            ) : (
              <>
                <Buddy kind="momo" mood="grin" pose="cheer" prop="heart" className="mx-auto w-32" />
                <h2 className="mt-4 font-display text-3xl text-balance">All caught up!</h2>
                <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">Nothing is due today. You can still practise your weakest phrases.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link href="/course" className={buttonClasses("primary", "xl")}>Back to my lessons</Link>
                  <Button variant="secondary" size="xl" onClick={() => start(weakest)}>Practise anyway</Button>
                </div>
              </>
            )}
          </section>
        ) : !finished && p ? (
          <ReviewCard key={p.es + i} p={p} show={show} onShow={() => setShow(true)} onRate={rate} onRemove={() => { removeCard(p.es); setShow(false); setI(i + 1); }} />
        ) : (
          <section className={cx(panel, "text-center")}>
            <Buddy kind="maya" mood="grin" pose="cheer" className="mx-auto w-28" />
            <h2 className="mt-3 font-display text-3xl">Review done</h2>
            <p className="mt-1 text-ink-muted">{log.filter((l) => l.ok).length} remembered · {log.filter((l) => !l.ok).length} coming back tomorrow</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/course" className={buttonClasses("primary", "xl")}>Back to the course</Link>
            </div>
          </section>
        )}

        <section className={panel} aria-labelledby="ladder">
          <h2 id="ladder" className="font-display text-xl">How the schedule works</h2>
          <ol className="mt-3 flex flex-wrap items-center gap-2">
            {intervalLabels.map((t, k) => (
              <li key={t} className="flex items-center gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-accent-ink">{t}</span>
                {k < intervalLabels.length - 1 && <Icon name="chevron" size={16} className="text-ink-muted" />}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-ink-muted">A correct answer moves a phrase to the next gap. A mistake brings it back tomorrow. If you had known it for 2 months or more, getting it right then puts it two steps back, not at the start.</p>
          {log.length > 0 && (
            <ul className="mt-4 grid gap-1.5 border-t border-line pt-4">
              {log.map((l, k) => (
                <li key={k} className="flex items-center justify-between gap-3">
                  <span lang={lang}>{l.es}</span>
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

/** One card: see the English, say or recall the Spanish, then rate it (or let the mic rate it). */
const FROM: Record<string, string> = { fix: "From free talk", star: "Starred translation", sound: "Sound clinic", story: "From a story", manual: "You added this" };

function ReviewCard({ p, show, onShow, onRate, onRemove }: { p: Card; show: boolean; onShow: () => void; onRate: (ok: boolean) => void; onRemove: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused } = useSpeakingPause();
  const online = useOnline();
  const mic = canListen && !paused && online;
  const [heard, setHeard] = useState<{ score: number; text: string } | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const say = async () => {
    setProblem(null);
    const r = await listen();
    if (!r.ok) { setProblem(listenMessage[r.reason]); return; }
    const s = scoreSpeech(p.es, r.alternatives);
    setHeard({ score: s.score, text: s.heard });
    if (s.score >= 80) sfx.right(); else sfx.miss();
    onShow();
  };
  return (
    <section className={cx(panel, "text-center")}>
      <div className="flex flex-wrap justify-center gap-2">
        {p.stage === 0 && p.misses > 0 ? <Chip tone="warn">Missed last time</Chip> : p.stage === 0 ? <Chip tone="blue">New</Chip> : <Chip>Learned</Chip>}
        {p.source && FROM[p.source] && <Chip>{FROM[p.source]}</Chip>}
      </div>
      {p.why && <p className="mt-2 text-sm text-ink-muted">{p.why}</p>}
      <p className="mt-6 text-ink-muted">How do you say…</p>
      <p className="mt-1 font-display text-4xl text-balance">{p.en}</p>
      <div className="mt-6 min-h-24" aria-live="polite">
        {show && (
          <>
            <p lang={lang} className="font-display text-3xl text-accent-ink">{p.es}</p>
            <div className="mt-3 flex justify-center"><AudioButtons text={p.es} /></div>
            {heard && <p className={cx("mt-3", heard.score >= 80 ? "text-success" : "text-warning")}>{heard.score >= 80 ? "You said it!" : "Not quite."} I heard <span lang={lang}>“{heard.text}”</span></p>}
          </>
        )}
        {problem && <p className="text-warning">{problem}</p>}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {!show ? (
          <>
            {mic && (
              <Button size="xl" onClick={() => { if (listening) stop(); else void say(); }} disabled={checking} aria-label={listening ? "Stop listening" : undefined}>
                <Icon name={listening ? "stop" : "mic"} size={20} /> {listening ? "Listening…" : checking ? "Checking…" : "Say it"}
              </Button>
            )}
            <Button variant={mic ? "secondary" : "primary"} size="xl" onClick={onShow} disabled={listening || checking}>Show the answer</Button>
          </>
        ) : heard && heard.score >= 80 ? (
          <Button size="xl" onClick={() => onRate(true)}>Next</Button>
        ) : (
          <>
            <Button variant="secondary" size="xl" onClick={() => onRate(false)}>Not yet · see it tomorrow</Button>
            <Button size="xl" onClick={() => onRate(true)}>I knew it</Button>
          </>
        )}
      </div>
      {!show && mic && <div className="mt-2"><CantSpeakButton disabled={listening || checking} /></div>}
      {!show && (paused || !online) && <SpeakingPaused className="mx-auto mt-4 max-w-md" note="Say it in your head, then check the answer." />}
      {p.source && p.source !== "lesson" && <button type="button" onClick={onRemove} className="mt-4 text-sm text-ink-muted underline hover:text-ink">Remove from review</button>}
    </section>
  );
}
