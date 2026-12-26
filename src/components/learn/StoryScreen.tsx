"use client";

import { addTransitionType, startTransition, useEffect, useRef, useState } from "react";
import { Cast } from "@/components/buddy/Cast";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import type { PictureWord, Story, Voice } from "@/lib/course";
import { useActiveCourse, useCourseId } from "@/lib/courseStore";
import { useOpenPractice } from "@/lib/practiceClock";
import { addToReview, useCourse } from "@/lib/progressStore";
import { saidWord, typedWord } from "@/lib/pictureRecall";
import { useOnline } from "@/lib/online";
import { useSpeakingPause } from "@/lib/speakingPause";
import { speak, speakAs, stopSpeaking } from "@/lib/speak";
import { recordQuiz, recordReadAloud, resetStories, understood, useStories, type StoryStat } from "@/lib/storyStore";
import { Mic } from "./Mic";
import { artOf } from "./scenes";
import { CantSpeakButton, PictureButton, roundButton, spans, SpeakingPaused, Stage, StagePage, StageTitle, Turn } from "./ui";

const pill = (on: boolean) => buttonClasses(on ? "primary" : "secondary", "md");
/** Slow plays the slow recordings, Normal the normal ones, Fast the normal ones a fifth quicker. */
const SPEEDS = [{ slow: true, faster: 1, l: "Slow" }, { slow: false, faster: 1, l: "Normal" }, { slow: false, faster: 1.2, l: "Fast" }] as const;
const bare = (w: string) => w.replace(/[¿?¡!,.]/g, "").toLowerCase();

/** Say lines one after another, each in its character's recorded voice. Returns a function that stops it. */
function playLines(lines: { voice: Voice; text: string }[], speed: (typeof SPEEDS)[number], onLine: (i: number) => void, onEnd: () => void) {
  let stopped = false;
  const next = (i: number) => {
    if (stopped) return;
    if (i >= lines.length) { onLine(-1); onEnd(); return; }
    onLine(i);
    speakAs(lines[i].voice, lines[i].text, speed.slow, () => next(i + 1), speed.faster);
  };
  next(0);
  // Stopping reports the interrupted line's end, so mark it stopped first or the next line would start.
  return () => { stopped = true; stopSpeaking(); onLine(-1); onEnd(); };
}

const stat = (id: string, all: Record<string, StoryStat>) => all[id];
/** A part of the page under the first one. */
const part = "border-t-2 border-line pt-6";

const levelName = (l: 1 | 2) => (l === 1 ? "Level 1 · short" : "Level 2 · longer");

/** One line you read out loud, with a score and the words that weren't heard. */
function ReadLine({ text, onScore }: { text: string; onScore: (pct: number) => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const can = useCanListen();
  const { listen, listening, checking } = useListen();
  const [res, setRes] = useState<Score | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const go = async () => {
    setErr(null);
    const r = await listen();
    if (!r.ok) { setErr(listenMessage[r.reason]); return; }
    const sc = scoreSpeech(text, r.alternatives);
    setRes(sc);
    onScore(sc.score);
  };
  if (!can) return null;
  return (
    <div className="mt-2">
      <button type="button" onClick={() => { void go(); }} disabled={listening || checking} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-sm font-bold text-on-primary disabled:opacity-60"><Icon name="mic" size={14} /> {listening ? "Listening…" : checking ? "Checking…" : res ? "Again" : "Read it"}</button>
      {err && <span className="ml-2 text-sm text-ink-muted">{err}</span>}
      {res && <p className="mt-1.5 text-sm">{res.words.map((w, i) => <span key={i} lang={lang} className={cx("mr-1.5", w.heard ? "text-success" : "text-warning underline")}>{w.word}</span>)}<span className="ml-1 font-bold">{res.score}%</span></p>}
    </div>
  );
}

/** Read a story: tap any word, listen at your speed, read it aloud, then answer questions. */
function StoryView({ story, next, onBack, onNext }: { story: Story; next?: Story; onBack: () => void; onNext: () => void }) {
  const top = useRef<HTMLDivElement>(null);
  const { glossary, meta, storyVoices } = useActiveCourse();
  const voiceOf = (who: string): Voice => storyVoices[who] ?? "maya";
  const all = useStories();
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(-1);
  const [hide, setHide] = useState(false);
  const [english, setEnglish] = useState(false);
  const [aloud, setAloud] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [word, setWord] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [lineScores, setLineScores] = useState<Record<number, number>>({});
  const stop = useRef<null | (() => void)>(null);
  const logged = useRef(false);
  const practice = useOpenPractice(true);
  useEffect(() => () => stop.current?.(), []);

  const play = (withoutText: boolean) => {
    stop.current?.();
    setHide(withoutText);
    setPlaying(true);
    stop.current = playLines(story.lines.map((l) => ({ voice: voiceOf(l.who), text: l.es })), SPEEDS[speed], (i) => { practice.touch(); setNow(i); }, () => setPlaying(false));
  };
  /** One line or word on its own: stops the story first, so the two never talk over each other. */
  const hear = (who: Voice, text: string, slow = false) => { stop.current?.(); speakAs(who, text, slow); };
  const answered = Object.keys(picked).length;
  const total = story.questions.length;
  const right = story.questions.filter((q, i) => picked[i] === q.answer).length;
  const pct = Math.round((right / total) * 100);
  const finished = answered === total;
  useEffect(() => { if (finished && !logged.current) { logged.current = true; recordQuiz(story.id, pct); } }, [finished, pct, story.id]);

  const scored = Object.values(lineScores);
  const avgAloud = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : 0;
  const onScore = (i: number, v: number) => setLineScores((m) => { const n = { ...m, [i]: Math.max(m[i] ?? 0, v) }; const vals = Object.values(n); recordReadAloud(story.id, Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)); return n; });

  const meaning = word ? glossary[word] : undefined;
  const used = [...new Set(story.lines.flatMap((l) => l.es.split(/\s+/).map(bare)))].filter((w) => glossary[w] && !glossary[w].includes("(a name)"));
  const st = stat(story.id, all);

  return (
    <StagePage current="stories" fill fixed stage={
      <Stage art={finished ? (pct >= 67 ? "sunny-cheer" : "sunny-think") : playing ? "sunny-listen" : "sunny-read"} top={<BackButton onClick={() => { stop.current?.(); onBack(); }} />}>
        <p className="mb-1 font-bold lg:mb-2 lg:text-lg">{levelName(story.level)} · ~{story.minutes} min</p>
        <StageTitle title={story.title} note={story.intro} />
      </Stage>
    }>
    <div ref={top} className="grid gap-8">
      <section aria-label="The story">
        <div className="flex flex-wrap items-center gap-2.5">
          {playing
            ? <Button variant="secondary" size="md" onClick={() => stop.current?.()}><Icon name="close" size={16} /> Stop</Button>
            : <>
                <Button size="md" onClick={() => play(false)}><Icon name="play" size={16} /> Play the story</Button>
                <Button variant="secondary" size="md" onClick={() => play(true)}><Icon name="speed" size={16} /> Listen without the text</Button>
              </>}
          <div role="radiogroup" aria-label="Speed" className="flex gap-2">{SPEEDS.map((x, i) => <button key={x.l} type="button" role="radio" aria-checked={speed === i} onClick={() => setSpeed(i)} className={pill(speed === i)}>{x.l}</button>)}</div>
          <button type="button" aria-pressed={english} onClick={() => setEnglish(!english)} className={pill(english)}>English</button>
          <button type="button" aria-pressed={aloud} onClick={() => setAloud(!aloud)} className={pill(aloud)}>Read aloud</button>
          {hide && !playing && <button type="button" onClick={() => setHide(false)} className="text-accent-ink underline">Show the text</button>}
        </div>
        {!hide && <p className="mt-3 text-sm text-ink-muted">Tap any word to see what it means.</p>}

        <ol className="mt-4 grid gap-3">
          {story.lines.map((l, i) => {
            const me = l.who === story.hero;
            return (
              <li key={i} className={cx("flex", me ? "justify-end" : "justify-start")}>
                <div className={cx("max-w-[85%] rounded-[20px] border-2 px-4 py-3 transition-colors", me ? "border-primary bg-primary-soft" : "border-line bg-surface-2", now === i && "ring-4 ring-primary/40")}>
                  <p className="text-[12px] font-bold tracking-[0.08em] text-ink-muted uppercase">{l.who}</p>
                  {hide
                    ? <p className="text-ink-muted" aria-label="Text hidden while you listen">••• •••</p>
                    : <p lang={meta.htmlLang} className="text-xl leading-relaxed">{l.es.split(" ").map((w, k) => <button key={k} type="button" onClick={() => { setWord(bare(w)); hear("maya", bare(w), true); }} className={cx("mr-1 rounded-md px-0.5 hover:bg-primary-soft", word === bare(w) && "bg-primary-soft underline")}>{w}</button>)}</p>}
                  {!hide && <button type="button" onClick={() => hear(voiceOf(l.who), l.es)} className="mt-1 inline-flex items-center gap-1 text-sm font-bold text-accent-ink"><Icon name="play" size={12} /> Hear the line</button>}
                  {english && <p className="mt-1 text-sm text-ink-muted">{l.en}</p>}
                  {aloud && !hide && <ReadLine text={l.es} onScore={(v) => { practice.log(); onScore(i, v); }} />}
                </div>
              </li>
            );
          })}
        </ol>
        {aloud && scored.length > 0 && <p className="mt-4 rounded-xl bg-surface-2 px-4 py-3" role="status">Reading aloud: <strong>{avgAloud}%</strong> across {scored.length} of {story.lines.length} lines.</p>}
      </section>

      {word && (
        <section className="sticky bottom-20 z-10 rounded-2xl border-2 border-primary bg-surface px-5 py-3 shadow-float lg:bottom-4" aria-live="polite">
          <div className="flex flex-wrap items-center gap-3">
            <span lang={meta.htmlLang} className="font-display text-2xl">{word}</span>
            <span className="text-lg">{meaning ?? "No translation saved for this word yet."}</span>
            <span className="ml-auto flex gap-2">
              <Button variant="secondary" size="md" onClick={() => hear("maya", word, true)}><Icon name="play" size={14} /> Hear</Button>
              {meaning && (saved.includes(word) ? <span className="self-center text-success">Saved</span> : <Button size="md" onClick={() => { addToReview({ es: word, en: meaning }); setSaved((s) => [...s, word]); }}><Icon name="plus" size={14} /> Save</Button>)}
              <button type="button" aria-label="Close" onClick={() => setWord(null)} className="grid size-10 place-items-center rounded-full hover:bg-surface-2">✕</button>
            </span>
          </div>
        </section>
      )}

      <section className={part} aria-labelledby="q-title">
        <h2 id="q-title" className="font-display text-2xl">Did you follow it?</h2>
        <p className="text-ink-muted">Answer from what you heard. Score {67}% or more and the story counts as understood.</p>
        <div className="mt-4 grid gap-5">
          {story.questions.map((q, i) => (
            <fieldset key={q.q}>
              <legend className="text-lg">{q.q}</legend>
              <div role="radiogroup" className="mt-2 flex flex-wrap gap-2">
                {q.options.map((o, k) => {
                  const chosen = picked[i] === k;
                  const showRight = picked[i] !== undefined && k === q.answer;
                  return (
                    <button key={o} type="button" role="radio" aria-checked={chosen} disabled={picked[i] !== undefined} onClick={() => { practice.log(); setPicked({ ...picked, [i]: k }); }}
                      className={cx("min-h-11 rounded-2xl border-2 px-4 py-2 font-bold transition-colors", showRight ? "border-success bg-success-soft text-success" : chosen ? "border-warning bg-warning-soft text-warning" : "border-line bg-surface hover:bg-surface-2")}>
                      {o}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        {finished && (
          <div className="mt-5 rounded-2xl bg-primary-soft px-5 py-4" role="status">
            <div className="flex items-center gap-4"><Cast kind="sunny" mood={pct >= 67 ? "cheer" : "think"} className="w-24 shrink-0" />
              <div><p className="font-display text-3xl">{right} of {total}{pct >= 67 ? " · Understood" : ""}</p>
                <p>{right === total ? "You followed the whole story." : pct >= 67 ? "You got the main points. Listen again for the rest." : "Listen without the text and try again."}</p>
                {st && st.best >= 0 && <p className="text-sm text-ink-muted">Best: {st.best}% · {st.tries} {st.tries === 1 ? "try" : "tries"}{st.readAloud > 0 ? ` · Read aloud ${st.readAloud}%` : ""}</p>}</div></div>
            <div className="mt-4 flex flex-wrap gap-3">
              {next && <Button size="lg" onClick={onNext}>Next: {next.title}</Button>}
              <Button variant="secondary" size="lg" onClick={() => { setPicked({}); logged.current = false; top.current?.scrollIntoView({ block: "start" }); }}>Answer again</Button>
            </div>
          </div>
        )}
      </section>

      <section className={part} aria-labelledby="w-title">
        <h2 id="w-title" className="font-display text-2xl">Words in this story</h2>
        <p className="text-ink-muted">Tap to hear. Save the ones you want to keep.</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {used.map((w) => (
            <li key={w} className="flex items-center gap-1 rounded-full bg-surface-2 py-1 pl-3 pr-1">
              <button type="button" lang={meta.htmlLang} onClick={() => speak(w, true)} className="font-bold">{w}</button><span className="text-sm text-ink-muted">{glossary[w]}</span>
              {saved.includes(w) ? <span className="px-2 text-success">✓</span> : <button type="button" aria-label={`Save ${w}`} onClick={() => { addToReview({ es: w, en: glossary[w] }); setSaved((s) => [...s, w]); }} className="grid size-7 place-items-center rounded-full hover:bg-primary-soft"><Icon name="plus" size={14} /></button>}
            </li>
          ))}
        </ul>
        <div className="mt-4"><Button variant="secondary" size="md" onClick={() => { used.forEach((w) => addToReview({ es: w, en: glossary[w] })); setSaved(used); }}>Save all to review</Button></div>
      </section>
    </div>
    </StagePage>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return <Button variant="secondary" onClick={onClick}><Icon name="back" size={18} /> All stories</Button>;
}

/** Single words are easy to mishear, so a spoken answer gets a second try. */
const SAY_TRIES = 2;

/**
 * See a picture, say the word. Missed ones come back, and the session ends with what was hard.
 * Typing is the backup: when the learner can't speak now, is offline, or the microphone or speech check isn't working.
 */
function PictureRecall({ words }: { words: PictureWord[] }) {
  const course = useActiveCourse();
  const { meta } = course;
  const canListen = useCanListen();
  const { listen, stop, listening, checking } = useListen();
  const { paused } = useSpeakingPause();
  const online = useOnline();
  const [micFailed, setMicFailed] = useState(false);
  const [tries, setTries] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const typing = !canListen || paused || !online || micFailed;
  const busy = listening || checking;
  const mic = useRef<HTMLButtonElement>(null);
  const [queue, setQueue] = useState<PictureWord[]>(() => [...words]);
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState("");
  const [state, setState] = useState<"ask" | "right" | "wrong">("ask");
  const [hard, setHard] = useState<PictureWord[]>([]);
  const [done, setDone] = useState(false);
  const practice = useOpenPractice(!done);
  const cur = queue[i];

  const settle = (ok: boolean) => {
    practice.log();
    setNote(null);
    setState(ok ? "right" : "wrong");
    if (ok) return;
    speak(cur.es);
    setHard((h) => (h.some((w) => w.es === cur.es) ? h : [...h, cur]));
    setQueue((q) => [...q, cur]); // comes back at the end
  };
  const sayIt = async () => {
    setNote(null);
    const r = await listen();
    if (!r.ok) {
      // Silence or a hiccup: just tap again. Anything that won't fix itself: type instead.
      if (["blocked", "unsupported", "unavailable", "limit"].includes(r.reason)) setMicFailed(true);
      setNote(r.reason === "limit" ? "You’ve used today’s speaking checks, so type your answers for now." : listenMessage[r.reason]);
      return;
    }
    const ok = saidWord(r.alternatives, cur.es, course);
    if (ok || tries + 1 >= SAY_TRIES) { settle(ok); return; }
    setTries(tries + 1);
    setNote(`I heard “${r.alternatives[0]}”. Try once more.`);
  };
  const next = () => {
    setGuess(""); setState("ask"); setTries(0); setNote(null);
    if (i + 1 >= queue.length) setDone(true); else setI(i + 1);
  };
  const again = () => { setQueue([...words]); setI(0); setHard([]); setDone(false); setGuess(""); setState("ask"); setTries(0); setNote(null); };

  if (done) {
    return (
      <section className="text-center" aria-labelledby="pr-done">
        <h2 id="pr-done" className="font-display text-3xl">{hard.length === 0 ? "You knew every word" : "Words to remember"}</h2>
        {hard.length > 0 && (
          <ul className="mx-auto mt-4 grid max-w-md gap-2 text-left">
            {hard.map((w) => (
              <li key={w.es} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3">
                <span className="text-3xl" aria-hidden="true">{w.picture}</span>
                <span className="flex-1"><span lang={meta.htmlLang} className="block text-lg text-accent-ink">{w.es}</span><span className="block text-sm text-ink-muted">{w.en}</span></span>
                <Button variant="soft" size="md" onClick={() => addToReview({ es: w.es, en: w.en })}><Icon name="plus" size={16} /> Review</Button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6"><Button size="xl" onClick={again}>Go again</Button></div>
      </section>
    );
  }

  return (
    <section className="text-center" aria-labelledby="pr-title">
      <h2 id="pr-title" className="font-display text-2xl">What is it in {meta.language}?</h2>
      <p className="text-sm text-ink-muted">{Math.min(i + 1, queue.length)} of {queue.length}</p>
      <div className="mx-auto mt-4 grid size-40 place-items-center rounded-[28px] bg-surface-2 text-8xl" aria-label={`Picture of ${cur.en}`} role="img">{cur.picture}</div>
      <form onSubmit={(e) => { e.preventDefault(); if (typing && state === "ask" && guess.trim()) settle(typedWord(guess, cur.es, course)); }} className="mx-auto mt-4 max-w-sm">
        {typing ? (
          <>
            {(paused || !online) && <SpeakingPaused className="mb-4" note="Type the word instead." />}
            <input
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              disabled={state !== "ask"}
              lang={meta.htmlLang}
              autoComplete="off"
              aria-label={`The word in ${meta.language}`}
              placeholder={`Type it in ${meta.language}`}
              className="h-14 w-full rounded-2xl border-2 border-control bg-surface px-4 text-center text-xl outline-none focus:border-primary disabled:opacity-70"
            />
          </>
        ) : state === "ask" && (
          <Mic ref={mic} label={`Say the word in ${meta.language}`} listening={listening} checking={checking} onStart={() => void sayIt()} onStop={stop} />
        )}
        <div aria-live="polite" className="mt-3 min-h-8 text-lg">
          {state === "ask" && (note && !busy ? <p className="text-warning">{note}</p> : !typing && <p className="text-ink-muted">{listening ? "Listening… say the word" : checking ? "Checking what you said…" : "Tap the mic and say the word"}</p>)}
          {state === "right" && <p className="text-success"><Icon name="check" size={18} strokeWidth={2.75} className="mr-1 inline" />Yes: <span lang={meta.htmlLang}>{cur.es}</span></p>}
          {state === "wrong" && <p className="text-warning">It is <strong lang={meta.htmlLang}>{cur.es}</strong>. It will come back.</p>}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          {state === "ask" ? (
            <>
              {typing && <Button type="submit" size="xl" disabled={!guess.trim()}>Check</Button>}
              <Button variant={typing ? "ghost" : "secondary"} size={typing ? "xl" : "lg"} disabled={busy} onClick={() => settle(false)}>I don’t know</Button>
              {!typing && <CantSpeakButton disabled={busy} onPaused={() => setNote(null)} />}
            </>
          ) : <Button size="xl" onClick={next} className="min-w-44">Continue</Button>}
        </div>
      </form>
    </section>
  );
}


/** The story library, one unit at a time, with your progress on each story. Starts afresh when the learner switches course: what was open may not exist in the other one. */
export function StoryScreen() {
  return <StoryScreenFor key={useCourseId()} />;
}

function StoryScreenFor() {
  const { stories, pictureWords, storyVoices, meta } = useActiveCourse();
  const { units } = useCourse();
  const all = useStories();
  const open = units.filter((u) => u.status !== "locked");
  const [view, setView] = useState<{ k: "library" } | { k: "story"; id: string } | { k: "pictures"; unit: number }>({ k: "library" });
  const [asked, setAsked] = useState<number | null>(null);
  const [confirm, setConfirm] = useState(false);
  const unlocked = (unit: number) => open.some((u) => u.id === unit);

  const readable = stories.filter((s) => unlocked(s.unit));
  const done = readable.filter((s) => understood(all[s.id])).length;
  const tried = stories.filter((s) => (all[s.id]?.best ?? -1) >= 0);
  const avg = tried.length ? Math.round(tried.reduce((n, s) => n + all[s.id].best, 0) / tried.length) : 0;
  const nextUp = readable.find((s) => !understood(all[s.id]));
  const idx = (id: string) => stories.findIndex((s) => s.id === id);
  const back = () => setView({ k: "library" });

  if (view.k === "story") {
    const story = stories[idx(view.id)];
    const nextOne = readable.find((s) => s.id !== story.id && !understood(all[s.id]) && idx(s.id) > idx(story.id)) ?? readable.find((s) => s.id !== story.id && !understood(all[s.id]));
    return <StoryView key={story.id} story={story} next={nextOne} onBack={back} onNext={() => { if (nextOne) { setAsked(nextOne.unit); setView({ k: "story", id: nextOne.id }); window.scrollTo({ top: 0 }); } }} />;
  }
  if (view.k === "pictures") {
    const words = pictureWords[view.unit];
    return (
      <StagePage current="stories" fixed stage={
        <Stage art="sunny-talk" top={<BackButton onClick={back} />}>
          <StageTitle title="Picture recall" note="See a picture, say the word. Missed words come back." />
        </Stage>
      }>
        {words && <PictureRecall key={view.unit} words={words} />}
      </StagePage>
    );
  }

  // One unit at a time, starting at the next story to read.
  const shelf = units.filter((u) => pictureWords[u.id] || stories.some((s) => s.unit === u.id));
  const at = Math.max(0, shelf.findIndex((u) => u.id === (asked ?? nextUp?.unit ?? open.at(-1)?.id)));
  const unit = shelf[at];
  const list = stories.filter((s) => s.unit === unit.id);
  const locked = !unlocked(unit.id);
  const step = (by: 1 | -1) => startTransition(() => { addTransitionType(by > 0 ? "turn-next" : "turn-prev"); setAsked(shelf[at + by].id); });
  const boxes = list.length + (pictureWords[unit.id] ? 1 : 0);
  // Four boxes go two to a row; with fewer, the first ones get a row of their own.
  const span = (k: number) => (boxes === 4 ? spans[k] : boxes === 3 && k > 0 ? spans[k - 1] : "col-span-5");
  const scene = artOf(meta.id, unit.id);
  /** The unit's scene on its first story, then whoever the hero talks to. */
  const pictureFor = (s: Story, k: number) => (k === 0 && typeof scene !== "string" ? scene.src : `/cast/${storyVoices[s.lines.find((l) => l.who !== s.hero)?.who ?? ""] ?? "maya"}-${k === 1 ? "talk" : "happy"}.webp`);

  return (
    <StagePage current="stories" fill fixed stage={
      <Stage art="sunny-read">
        <StageTitle title="Stories" note="Short stories built from the phrases you’ve learned. Read, listen and tap the words you don’t know." />
        <p className="mt-3 font-bold lg:mt-5 lg:text-lg">{done} of {readable.length} understood{tried.length > 0 && ` · ${avg}% average`}</p>
      </Stage>
    }>
      <section aria-labelledby="unit" className="flex flex-1 flex-col">
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 flex-1" aria-live="polite">
            <p className="font-bold text-ink-muted">Unit {unit.id}</p>
            <h2 id="unit" className="font-display text-3xl leading-tight text-balance">{unit.title}</h2>
          </div>
          <button type="button" aria-label="Previous unit" disabled={at === 0} onClick={() => step(-1)} className={roundButton}><Icon name="back" size={22} /></button>
          <button type="button" aria-label="Next unit" disabled={at === shelf.length - 1} onClick={() => step(1)} className={roundButton}><Icon name="back" size={22} className="rotate-180" /></button>
        </div>
        <p className="mt-1 text-ink-muted">{locked ? <><Icon name="lock" size={14} className="mr-1 inline" />Finish the earlier units to open these.</> : nextUp ? "Pick a story to read." : "You’ve understood every story so far. Finish a checkpoint to open more."}</p>
        <Turn id={unit.id}>
          <div className="mt-4 grid grid-cols-5 gap-3 sm:gap-4 lg:flex-1 lg:auto-rows-fr">
            {list.map((s, k) => {
              const x = all[s.id];
              const tag = understood(x) ? `✓ ${x.best}%` : s.id === nextUp?.id ? "Up next" : x && x.best >= 0 ? `Best ${x.best}%` : undefined;
              return <PictureButton key={s.id} span={span(k)} picture={pictureFor(s, k)} title={s.title} blurb={s.intro} tag={tag} disabled={locked} onClick={() => { setAsked(s.unit); setView({ k: "story", id: s.id }); }} />;
            })}
            {pictureWords[unit.id] && <PictureButton span={span(boxes - 1)} picture="/cast/sunny-think.webp" title="Picture recall" blurb={`See it, say it. ${pictureWords[unit.id].length} words.`} disabled={locked} onClick={() => { setAsked(unit.id); setView({ k: "pictures", unit: unit.id }); }} />}
          </div>
        </Turn>
        <div className="mt-4 flex min-h-10 items-center lg:mt-3">
          {confirm ? <span className="flex items-center gap-2"><Button variant="ghost" size="md" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { resetStories(); setConfirm(false); }}>Yes, clear reading progress</Button></span>
            : <button type="button" onClick={() => setConfirm(true)} className="text-sm font-bold text-ink-muted underline">Reset reading progress</button>}
        </div>
      </section>
    </StagePage>
  );
}
