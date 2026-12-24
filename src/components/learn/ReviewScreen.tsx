"use client";

import Image from "next/image";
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
import { CorrectionLine } from "./CorrectionLine";
import { MicMeter } from "./MicMeter";
import { AppPage, AudioButtons, Banner, CantSpeakButton, Chip, greenFill, SpeakingPaused, yellowFill } from "./ui";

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

  return (
    <AppPage current="review" wide fit>
      {/* One window tall on a computer: the header, then today’s cards beside how to do them, centered. Each box is only as tall as its content. */}
      <div className="flex h-full flex-col justify-center gap-4 short:gap-3">
      <Banner square backdrop={<CorrectionLine />} title="Daily review" kind="momo" art="/cast/momo-cards.webp" note="Phrases you missed come back tomorrow. The ones you know come back later, just before you would forget them." />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div data-theme="light" className="rounded-md" style={yellowFill}>
      {deck && !finished && (
        <div className="flex items-center justify-between gap-3 px-4 pt-4 short:pt-3">
          <Button variant="secondary" onClick={leave}><Icon name="back" size={18} /> Back</Button>
          <Chip tone="blue">{i} of {deck.length} done</Chip>
        </div>
      )}
        {!today ? (
          <p className="text-center text-ink-muted">Loading your phrases…</p>
        ) : deck === null ? (
          <section className="p-6 text-center">
            {all.length === 0 ? (
              <>
                <Momo pose="ready" />
                <h2 className="mt-4 font-display text-3xl text-balance">Nothing to review yet</h2>
                <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">Finish a lesson and its phrases arrive here: the ones you missed tomorrow, the rest a few days later.</p>
                <Link href="/lesson" className={cx(buttonClasses("primary", "xl"), "mt-6")}>Start a lesson</Link>
              </>
            ) : due.length > 0 ? (
              <>
                <Momo pose="ready" />
                <h2 className="mt-4 font-display text-3xl text-balance">{due.length} phrase{due.length > 1 ? "s" : ""} due today</h2>
                <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">{due.filter((c) => c.stage === 0).length > 0 ? "The ones you missed come first." : "About two minutes."}</p>
                <Button size="xl" className="mt-6" onClick={() => start(due)}>Start review</Button>
              </>
            ) : (
              <>
                <Momo pose="trophy" />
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
          <section className="p-6 text-center">
            <Momo pose="trophy" />
            <h2 className="mt-3 font-display text-3xl">Review done</h2>
            <p className="mt-1 text-ink-muted">{log.filter(Boolean).length} remembered · {log.filter((ok) => !ok).length} coming back tomorrow</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/course" className={buttonClasses("primary", "xl")}>Back to the course</Link>
            </div>
          </section>
        )}
      </div>

        <section data-theme="light" className="rounded-md p-5" style={greenFill} aria-labelledby="how">
          <h2 id="how" className="font-display text-xl">How to review</h2>
          <ol className="mt-3 grid list-decimal gap-3 pl-5">
            <li>Read the English phrase.</li>
            <li>Say it out loud in {language}. Tap <b>Say it</b> to have it checked, or <b>Show the answer</b> to check yourself.</li>
            <li>Tap <b>I knew it</b> if you had it, or <b>Not yet</b> to see it again tomorrow. If the app heard you right, just tap <b>Next</b>.</li>
          </ol>
        </section>
      </div>
      </div>
    </AppPage>
  );
}

/** Momo, the review coach, as a still picture. */
function Momo({ pose }: { pose: "ready" | "trophy" }) {
  return <Image src={`/cast/momo-${pose}.webp`} alt="" aria-hidden="true" width={512} height={512} unoptimized className="mx-auto h-44 w-auto select-none short:h-32" />;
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
    <section className="p-4 text-center short:py-2">
      <div className="flex flex-wrap justify-center gap-2">
        {p.stage === 0 && p.misses > 0 ? <Chip tone="warn">Missed last time</Chip> : p.stage === 0 ? <Chip tone="blue">New</Chip> : <Chip>Learned</Chip>}
        {p.source && FROM[p.source] && <Chip>{FROM[p.source]}</Chip>}
      </div>
      {p.why && <p className="mt-2 text-sm text-ink-muted">{p.why}</p>}
      <p className="mt-4 text-ink-muted short:mt-2">How do you say…</p>
      <p className="mt-1 font-display text-4xl text-balance">{p.en}</p>
      <div className="mt-4 min-h-24 short:mt-2 short:min-h-14" aria-live="polite">
        {!show && listening && <MicMeter />}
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
