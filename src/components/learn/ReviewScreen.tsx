"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { dueCards, finishReview, logPractice, removeCard, reviewCard, useSaved, useToday, type Card } from "@/lib/progressStore";
import { listenMessage, scoreSpeech, useCanListen, useListen } from "@/lib/listen";
import { usePracticeClock } from "@/lib/practiceClock";
import { useOnline } from "@/lib/online";
import { useSpeakingPause } from "@/lib/speakingPause";
import { sfx } from "@/lib/sfx";
import { MicMeter } from "./MicMeter";
import { AudioButtons, CantSpeakButton, Chip, SpeakingPaused, Stage, StagePage, StageTitle } from "./ui";

/** Daily spaced repetition: a correct answer pushes a phrase further out, a miss brings it back tomorrow. */
export function ReviewScreen() {
  const { language } = useActiveCourse().meta;
  const saved = useSaved();
  const today = useToday();
  const due = dueCards(saved, today);
  const all = Object.values(saved.cards);
  // The deck is fixed when the session starts, so rating a card doesn't reshuffle it.
  const [deck, setDeck] = useState<Card[] | null>(null);
  const [i, setI] = useState(0);
  const [show, setShow] = useState(false);
  const [log, setLog] = useState<boolean[]>([]);

  const finished = deck !== null && i >= deck.length;
  const clock = usePracticeClock(deck !== null && !finished);

  // Next keeps this page alive (hidden) after you leave it: show today's deck fresh next time.
  useLayoutEffect(() => () => { setDeck(null); setI(0); setLog([]); setShow(false); }, []);
  const start = (cards: Card[]) => { clock.take(); setDeck(cards); setI(0); setLog([]); setShow(false); };
  const p = deck?.[Math.min(i, deck.length - 1)];
  // Out of a session half way: the cards rated so far are already saved, so only the time is left to count.
  const leave = () => { if (log.length > 0) logPractice(clock.take()); setDeck(null); setI(0); setLog([]); setShow(false); };

  const rate = (ok: boolean) => {
    if (!deck || !p) return;
    reviewCard(p.es, ok);
    setLog([...log, ok]);
    setShow(false);
    setI(i + 1);
    if (i + 1 >= deck.length) finishReview(clock.take());
  };

  const weakest = [...all].sort((a, b) => a.stage - b.stage || b.misses - a.misses).slice(0, 10);

  const inSession = deck !== null && !finished;
  const caughtUp = finished || (!!today && deck === null && all.length > 0 && due.length === 0);
  const note = "Phrases you missed come back tomorrow. The ones you know come back later, just before you would forget them.";

  return (
    <StagePage current="review" fill={inSession} stage={
      <Stage tint="var(--tint-yellow)" art={inSession ? "momo-cards" : caughtUp ? "momo-trophy" : "momo-ready"}>
        {inSession && <p className="font-display text-5xl leading-none tracking-[-0.03em] lg:mb-2 lg:text-[7.5rem] short:lg:text-8xl"><span className="sr-only">Phrase </span>{i + 1}<span aria-hidden="true">/</span><span className="sr-only"> of </span>{deck.length}</p>}
        <StageTitle title="Daily review" note={inSession ? "Say each phrase out loud." : <span className="hidden lg:inline">{note}</span>} />
      </Stage>
    }>
      {!today ? (
        <p className="text-ink-muted">Loading your phrases…</p>
      ) : deck === null ? (
        <>
          <section>
            {all.length === 0 ? (
              <>
                <h2 className={heading}>Nothing to review yet</h2>
                <p className={lead}>Finish a lesson and its phrases arrive here: the ones you missed tomorrow, the rest a few days later.</p>
                <Link href="/lesson" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Start a lesson</Link>
              </>
            ) : due.length > 0 ? (
              <>
                <h2 className={heading}>{due.length} phrase{due.length > 1 ? "s" : ""} due today</h2>
                <p className={lead}>{due.some((c) => c.stage === 0) ? "The ones you missed come first." : "About two minutes."}</p>
                <Button size="xl" className="mt-6" onClick={() => start(due)}>Start review</Button>
              </>
            ) : (
              <>
                <h2 className={heading}>All caught up!</h2>
                <p className={lead}>Nothing is due today. You can still practice your weakest phrases.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/course" className={buttonClasses("primary", "xl")}>Back to my lessons</Link>
                  <Button variant="secondary" size="xl" onClick={() => start(weakest)}>Practice anyway</Button>
                </div>
              </>
            )}
          </section>
          <section className="mt-10 border-t-2 border-line pt-6" aria-labelledby="how">
            <h2 id="how" className="font-display text-xl">How to review</h2>
            <ol className="mt-2 grid list-decimal gap-2 pl-5 text-ink-muted">
              <li>Read the English phrase.</li>
              <li>Say it out loud in {language}. Tap <b className="text-ink">Say it</b> to have it checked, or <b className="text-ink">Show the answer</b> to check yourself.</li>
              <li>Tap <b className="text-ink">I knew it</b> if you had it, or <b className="text-ink">Not yet</b> to see it again tomorrow. If the app heard you right, just tap <b className="text-ink">Next</b>.</li>
            </ol>
          </section>
        </>
      ) : !finished && p ? (
        <>
          {/* Held near the top, not centered, so the phrase stays put when the answer appears. */}
          <div className="flex items-center gap-4 lg:mt-[10vh] short:lg:mt-0">
            <Button variant="secondary" onClick={leave}><Icon name="back" size={18} /> Back</Button>
            <div role="progressbar" aria-label="Phrases done" aria-valuemin={0} aria-valuemax={deck.length} aria-valuenow={i} className="h-4 flex-1 overflow-hidden rounded-full bg-primary-soft">
              <div className="h-full rounded-full bg-primary transition-[width] duration-slow" style={{ width: `${(i / deck.length) * 100}%` }} />
            </div>
          </div>
          <ReviewCard key={p.es + i} p={p} show={show} onShow={() => setShow(true)} onRate={rate} onRemove={() => { removeCard(p.es); setShow(false); setI(i + 1); }} />
        </>
      ) : (
        <section>
          <h2 className={heading}>Review done</h2>
          <p className={lead}>{log.filter(Boolean).length} remembered · {log.filter((ok) => !ok).length} coming back tomorrow</p>
          <Link href="/course" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Back to the course</Link>
        </section>
      )}
    </StagePage>
  );
}

const heading = "font-display text-4xl text-balance lg:text-5xl";
const lead = "mt-2 text-lg text-ink-muted";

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
    <section className="mt-8 lg:mt-14 short:lg:mt-8">
      <div className="flex flex-wrap gap-2">
        {p.stage === 0 && p.misses > 0 ? <Chip tone="warn">Missed last time</Chip> : p.stage === 0 ? <Chip tone="blue">New</Chip> : <Chip>Learned</Chip>}
        {p.source && FROM[p.source] && <Chip>{FROM[p.source]}</Chip>}
      </div>
      {p.why && <p className="mt-2 text-sm text-ink-muted">{p.why}</p>}
      <p className="mt-4 text-ink-muted short:mt-2">How do you say…</p>
      <p className="mt-1 font-display text-4xl text-balance lg:text-6xl short:lg:text-5xl">{p.en}</p>
      <div className="mt-4 min-h-24 short:mt-2 short:min-h-14" aria-live="polite">
        {!show && listening && <div className="w-fit"><MicMeter /></div>}
        {show && (
          <>
            <p lang={lang} className="font-display text-3xl text-accent-ink">{p.es}</p>
            <div className="mt-3"><AudioButtons text={p.es} /></div>
            {heard && <p className={cx("mt-3", heard.score >= 80 ? "text-success" : "text-warning")}>{heard.score >= 80 ? "You said it!" : "Not quite."} I heard <span lang={lang}>“{heard.text}”</span></p>}
          </>
        )}
        {problem && <p className="text-warning">{problem}</p>}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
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
      {!show && mic && <div className="mt-3 -ml-5"><CantSpeakButton disabled={listening || checking} /></div>}
      {!show && (paused || !online) && <SpeakingPaused className="mt-4 max-w-md" note="Say it in your head, then check the answer." />}
      {p.source && p.source !== "lesson" && <button type="button" onClick={onRemove} className="mt-4 text-sm text-ink-muted underline hover:text-ink">Remove from review</button>}
    </section>
  );
}
