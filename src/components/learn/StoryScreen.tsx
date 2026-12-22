"use client";

import { useEffect, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import type { PictureWord, Story, Voice } from "@/lib/course";
import { useActiveCourse, useCourseId } from "@/lib/courseStore";
import { useOpenPractice } from "@/lib/practiceClock";
import { addToReview, useCourse } from "@/lib/progressStore";
import { norm, speak, speakAs, stopSpeaking } from "@/lib/speak";
import { recordQuiz, recordReadAloud, resetStories, understood, useStories, type StoryStat } from "@/lib/storyStore";
import { AppPage, Banner, panel } from "./ui";

const pill = (on: boolean) => cx("h-11 rounded-full border-2 px-5 font-bold transition-colors duration-fast disabled:opacity-50", on ? "border-primary bg-primary text-on-primary" : "border-line bg-surface text-ink-muted hover:bg-surface-2 hover:text-ink");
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
const levelName = (l: 1 | 2) => (l === 1 ? "Level 1 · short" : "Level 2 · longer");

/** One line you read out loud, with a score and the words that weren't heard. */
function ReadLine({ text, onScore }: { text: string; onScore: (pct: number) => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const can = useCanListen();
  const { listen, listening } = useListen();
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
      <button type="button" onClick={() => { void go(); }} disabled={listening} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-primary px-3 text-sm font-bold text-on-primary disabled:opacity-60"><Icon name="mic" size={14} /> {listening ? "Listening…" : res ? "Again" : "Read it"}</button>
      {err && <span className="ml-2 text-sm text-ink-muted">{err}</span>}
      {res && <p className="mt-1.5 text-sm">{res.words.map((w, i) => <span key={i} lang={lang} className={cx("mr-1.5", w.heard ? "text-success" : "text-warning underline")}>{w.word}</span>)}<span className="ml-1 font-bold">{res.score}%</span></p>}
    </div>
  );
}

/** Read a story: tap any word, listen at your speed, read it aloud, then answer questions. */
function StoryView({ story, next, onBack, onNext }: { story: Story; next?: Story; onBack: () => void; onNext: () => void }) {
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
    <div className="grid gap-6">
      <button type="button" onClick={() => { stop.current?.(); onBack(); }} className="inline-flex w-fit items-center gap-1.5 font-bold text-accent-ink"><Icon name="back" size={18} /> All stories</button>
      <section className={panel} aria-labelledby="story-title">
        <div className="flex flex-wrap items-center gap-3"><h2 id="story-title" className="font-display text-3xl">{story.title}</h2><span className="rounded-full bg-primary-soft px-3 py-1 text-sm font-bold text-accent-ink">{levelName(story.level)}</span><span className="text-sm text-ink-muted">~{story.minutes} min</span></div>
        <p className="text-ink-muted">{story.intro}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {playing
            ? <Button variant="secondary" size="md" onClick={() => stop.current?.()}><Icon name="close" size={16} /> Stop</Button>
            : <>
                <Button size="md" onClick={() => play(false)}><Icon name="play" size={16} /> Play the story</Button>
                <Button variant="secondary" size="md" onClick={() => play(true)}><Icon name="speed" size={16} /> Listen without the text</Button>
              </>}
          <div role="radiogroup" aria-label="Speed" className="flex gap-1">{SPEEDS.map((x, i) => <button key={x.l} type="button" role="radio" aria-checked={speed === i} onClick={() => setSpeed(i)} className={cx(pill(speed === i), "h-10 px-3 text-sm")}>{x.l}</button>)}</div>
          <button type="button" aria-pressed={english} onClick={() => setEnglish(!english)} className={cx(pill(english), "h-10 text-[15px]")}>English</button>
          <button type="button" aria-pressed={aloud} onClick={() => setAloud(!aloud)} className={cx(pill(aloud), "h-10 text-[15px]")}>Read aloud</button>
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

      <section className={panel} aria-labelledby="q-title">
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
            <div className="flex items-center gap-4"><Buddy kind="sunny" mood={pct >= 67 ? "grin" : "calm"} pose={pct >= 67 ? "cheer" : "rest"} className="w-20 shrink-0" />
              <div><p className="font-display text-3xl">{right} of {total}{pct >= 67 ? " · Understood" : ""}</p>
                <p>{right === total ? "You followed the whole story." : pct >= 67 ? "You got the main points. Listen again for the rest." : "Listen without the text and try again."}</p>
                {st && st.best >= 0 && <p className="text-sm text-ink-muted">Best: {st.best}% · {st.tries} {st.tries === 1 ? "try" : "tries"}{st.readAloud > 0 ? ` · Read aloud ${st.readAloud}%` : ""}</p>}</div></div>
            <div className="mt-4 flex flex-wrap gap-3">
              {next && <Button size="lg" onClick={onNext}>Next: {next.title}</Button>}
              <Button variant="secondary" size="lg" onClick={() => { setPicked({}); logged.current = false; window.scrollTo({ top: 0 }); }}>Answer again</Button>
            </div>
          </div>
        )}
      </section>

      <section className={panel} aria-labelledby="w-title">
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
  );
}

/** See a picture, say the word. Missed ones come back, and the session ends with what was hard. */
function PictureRecall({ words }: { words: PictureWord[] }) {
  const { meta } = useActiveCourse();
  const [queue, setQueue] = useState<PictureWord[]>(() => [...words]);
  const [i, setI] = useState(0);
  const [guess, setGuess] = useState("");
  const [state, setState] = useState<"ask" | "right" | "wrong">("ask");
  const [hard, setHard] = useState<PictureWord[]>([]);
  const [done, setDone] = useState(false);
  const practice = useOpenPractice(!done);
  const cur = queue[i];

  const strip = (s: string) => { const w = norm(s).split(" "); return (w.length > 1 && meta.teach.articleWords.includes(w[0]) ? w.slice(1) : w).join(" "); };
  const check = () => {
    // The picture tests the word; the article is a bonus. Accents don't matter here.
    practice.log();
    const ok = strip(guess) === strip(cur.es);
    setState(ok ? "right" : "wrong");
    if (ok) return;
    speak(cur.es);
    setHard((h) => (h.some((w) => w.es === cur.es) ? h : [...h, cur]));
    setQueue((q) => [...q, cur]); // comes back at the end
  };
  const next = () => {
    setGuess(""); setState("ask");
    if (i + 1 >= queue.length) setDone(true); else setI(i + 1);
  };
  const again = () => { setQueue([...words]); setI(0); setHard([]); setDone(false); setGuess(""); setState("ask"); };

  if (done) {
    return (
      <section className={cx(panel, "text-center")} aria-labelledby="pr-done">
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
    <section className={cx(panel, "text-center")} aria-labelledby="pr-title">
      <h2 id="pr-title" className="font-display text-2xl">What is it in {meta.language}?</h2>
      <p className="text-sm text-ink-muted">{Math.min(i + 1, queue.length)} of {queue.length}</p>
      <div className="mx-auto mt-4 grid size-40 place-items-center rounded-[28px] bg-surface-2 text-8xl" aria-label={`Picture of ${cur.en}`} role="img">{cur.picture}</div>
      <form onSubmit={(e) => { e.preventDefault(); if (state === "ask" && guess.trim()) check(); }} className="mx-auto mt-6 max-w-sm">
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
        <div aria-live="polite" className="mt-3 min-h-8 text-lg">
          {state === "right" && <p className="text-success"><Icon name="check" size={18} strokeWidth={2.75} className="mr-1 inline" />Yes: <span lang={meta.htmlLang}>{cur.es}</span></p>}
          {state === "wrong" && <p className="text-warning">It is <strong lang={meta.htmlLang}>{cur.es}</strong>. It will come back.</p>}
        </div>
        <div className="mt-2 flex justify-center gap-3">
          {state === "ask"
            ? <><Button type="submit" size="xl" disabled={!guess.trim()}>Check</Button><Button variant="ghost" size="xl" onClick={() => { setGuess(""); check(); }}>I don’t know</Button></>
            : <Button size="xl" onClick={next} className="min-w-44">Continue</Button>}
        </div>
      </form>
    </section>
  );
}


/** The story library: a reading ladder per unit, with your progress on each story. */
/** Starts afresh when the learner switches course: what was open may not exist in the other one. */
export function StoryScreen() {
  return <StoryScreenFor key={useCourseId()} />;
}

function StoryScreenFor() {
  const { stories, pictureWords } = useActiveCourse();
  const { units } = useCourse();
  const all = useStories();
  const open = units.filter((u) => u.status !== "locked");
  const [view, setView] = useState<{ k: "library" } | { k: "story"; id: string } | { k: "pictures"; unit: number }>({ k: "library" });
  const [confirm, setConfirm] = useState(false);
  const unlocked = (unit: number) => open.some((u) => u.id === unit);

  const readable = stories.filter((s) => unlocked(s.unit));
  const done = readable.filter((s) => understood(all[s.id])).length;
  const tried = stories.filter((s) => (all[s.id]?.best ?? -1) >= 0);
  const avg = tried.length ? Math.round(tried.reduce((n, s) => n + all[s.id].best, 0) / tried.length) : 0;
  const nextUp = readable.find((s) => !understood(all[s.id]));
  const idx = (id: string) => stories.findIndex((s) => s.id === id);

  if (view.k === "story") {
    const story = stories[idx(view.id)];
    const nextOne = readable.find((s) => s.id !== story.id && !understood(all[s.id]) && idx(s.id) > idx(story.id)) ?? readable.find((s) => s.id !== story.id && !understood(all[s.id]));
    return (
      <AppPage current="learn" wide>
        <Banner title="Stories" kind="sunny" mood="smile" pose="wave" note="Read, listen, tap words you don’t know, read aloud, then check you understood." />
        <div className="mt-6"><StoryView key={story.id} story={story} next={nextOne} onBack={() => setView({ k: "library" })} onNext={() => { if (nextOne) { setView({ k: "story", id: nextOne.id }); window.scrollTo({ top: 0 }); } }} /></div>
      </AppPage>
    );
  }
  if (view.k === "pictures") {
    const words = pictureWords[view.unit];
    return (
      <AppPage current="learn" wide>
        <Banner title="Picture recall" kind="sunny" mood="smile" pose="wave" note="See a picture, say the word. Missed words come back." />
        <div className="mt-6 grid gap-4"><button type="button" onClick={() => setView({ k: "library" })} className="inline-flex w-fit items-center gap-1.5 font-bold text-accent-ink"><Icon name="back" size={18} /> All stories</button>{words && <PictureRecall key={view.unit} words={words} />}</div>
      </AppPage>
    );
  }

  return (
    <AppPage current="learn" wide>
      <Banner title="Stories" kind="sunny" mood="smile" pose="wave" note="Short stories built from the phrases you’ve learned. Read, listen, tap words you don’t know, read aloud, then check you understood." />

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <section className={cx(panel, "flex items-center gap-5")}>
          <Buddy kind="sunny" mood="smile" pose="cheer" className="w-24 shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl">{nextUp ? "Up next" : "All caught up"}</h2>
            {nextUp ? <><p className="text-ink-muted">{nextUp.title} · {levelName(nextUp.level)}</p><Button size="lg" className="mt-3" onClick={() => setView({ k: "story", id: nextUp.id })}><Icon name="play" size={18} /> Read it</Button></> : <p className="text-ink-muted">You’ve understood every story in your unlocked units. Finish a checkpoint to unlock more.</p>}
          </div>
        </section>
        <section className={panel} aria-label="Your reading">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{done}<span className="text-lg text-ink-muted">/{readable.length}</span></p><p className="text-sm text-ink-muted">understood</p></div>
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{tried.length ? avg + "%" : "–"}</p><p className="text-sm text-ink-muted">avg score</p></div>
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{Object.values(all).filter((x) => x.readAloud > 0).length}</p><p className="text-sm text-ink-muted">read aloud</p></div>
          </div>
        </section>
      </div>

      {units.map((u) => {
        const list = stories.filter((s) => s.unit === u.id);
        const locked = !unlocked(u.id);
        return (
          <section key={u.id} className="mt-8" aria-labelledby={`u${u.id}`}>
            <div className="flex items-baseline justify-between gap-3"><h2 id={`u${u.id}`} className="font-display text-2xl">Unit {u.id}: {u.title}</h2>{locked && <span className="flex items-center gap-1 text-sm text-ink-muted"><Icon name="lock" size={14} /> Finish the earlier unit to unlock</span>}</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((s) => {
                const x = all[s.id];
                const label = x && x.best >= 0 ? (understood(x) ? `Understood · ${x.best}%` : `Best ${x.best}%`) : "Not read yet";
                return (
                  <button key={s.id} type="button" disabled={locked} onClick={() => setView({ k: "story", id: s.id })} className="rounded-[22px] border-2 border-line bg-surface p-4 text-left shadow-[4px_4px_0_var(--color-line)] transition-[translate,box-shadow] enabled:hover:translate-x-[2px] enabled:hover:translate-y-[2px] enabled:hover:shadow-[2px_2px_0_var(--color-line)] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:opacity-50">
                    <div className="flex items-center justify-between gap-2"><span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-accent-ink">{levelName(s.level)}</span><span className="text-sm text-ink-muted">~{s.minutes} min</span></div>
                    <p className="mt-2 font-display text-xl">{s.title}</p>
                    <p className="text-ink-muted">{s.intro}</p>
                    <p className={cx("mt-3 text-sm font-bold", understood(x) ? "text-success" : "text-ink-muted")}>{understood(x) && "✓ "}{label}{x && x.readAloud > 0 ? ` · Read aloud ${x.readAloud}%` : ""}</p>
                  </button>
                );
              })}
              {pictureWords[u.id] && (
                <button type="button" disabled={locked} onClick={() => setView({ k: "pictures", unit: u.id })} className="rounded-[22px] border-2 border-dashed border-line bg-surface p-4 text-left hover:bg-primary-soft disabled:opacity-50">
                  <span className="rounded-full bg-warning-soft px-2.5 py-0.5 text-xs font-bold text-warning">Game</span>
                  <p className="mt-2 font-display text-xl">Picture recall</p>
                  <p className="text-ink-muted">See a picture, say the word. {pictureWords[u.id].length} words.</p>
                </button>
              )}
            </div>
          </section>
        );
      })}

      <div className="mt-8">
        {confirm ? <span className="flex items-center gap-2"><Button variant="ghost" size="md" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { resetStories(); setConfirm(false); }}>Yes, clear reading progress</Button></span>
          : <button type="button" onClick={() => setConfirm(true)} className="text-sm font-bold text-ink-muted underline">Reset reading progress</button>}
      </div>
    </AppPage>
  );
}
