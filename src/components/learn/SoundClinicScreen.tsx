"use client";

import { createContext, useContext, useRef, useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useNow } from "@/lib/clock";
import { cx } from "@/lib/cx";
import { listenMessage, scoreSpeech, useCanListen, useListen } from "@/lib/listen";
import { wordsOf, type Drill, type Word } from "@/lib/course";
import { useActiveCourse, useCourseId } from "@/lib/courseStore";
import { markDiagnosed, mastered, PASS, recordCheck, recordEar, recordSession, recordWord, resetSounds, useSounds, weak } from "@/lib/soundStore";
import { useOpenPractice } from "@/lib/practiceClock";
import { useRecorder } from "@/lib/recorder";
import { norm, speak } from "@/lib/speak";
import { compactJa, hasKana } from "@/lib/textNorm";
import { toWav16k } from "@/lib/wav";
import { AppPage, AudioButtons, Banner, panel } from "./ui";

/** Words heard, lowercase, punctuation removed. Accents are kept when `accent` is true. */
const tokens = (s: string, accent: boolean) =>
  (accent ? s.toLowerCase().normalize("NFC").replace(/[^\p{L}0-9 ]/gu, "") : norm(s)).split(" ").filter(Boolean);
/** Whether the engine heard `word`. Without accents, a spelling of the same sound counts too (`heardAs`: "vue" for "vu", "2" for "deux"). */
const heardWord = (alts: string[], word: string, accent: boolean, heardAs: Record<string, string[]>) => {
  const want = accent ? [word.toLowerCase().normalize("NFC")] : [norm(word), ...(heardAs[norm(word)] ?? [])];
  // Japanese kana comes as one run with no spaces: look for the word inside it.
  return alts.some((a) => (hasKana(a) && !accent ? want.some((w) => w && compactJa(norm(a)).includes(compactJa(w))) : tokens(a, accent).some((t) => want.includes(t))));
};

type Scored = { score: number; words: { word: string; score: number; sounds: { sound: string; score: number }[] }[] };
const tone = (n: number) => (n >= 80 ? "bg-success/15 text-success" : n >= 60 ? "bg-warning-soft text-warning" : "bg-danger/10 text-danger");

/** Per-sound scores from Azure, shown as chips. Hidden entirely if scoring isn't set up. */
function Scores({ s }: { s: Scored }) {
  const lang = useActiveCourse().meta.htmlLang;
  return (
    <div className="mt-2 rounded-xl bg-surface-2 px-3 py-2">
      <p className="font-bold">Sound score: {s.score}/100</p>
      {s.words.map((w) => (
        <div key={w.word} className="mt-1 flex flex-wrap items-center gap-1.5">
          <span lang={lang} className="text-sm text-ink-muted">{w.word}</span>
          {w.sounds.map((p, i) => <span key={i} className={cx("rounded-full px-2 py-0.5 text-sm font-bold", tone(p.score))} title={`${p.score}/100`}>{p.sound} {p.score}</span>)}
        </div>
      ))}
    </div>
  );
}

/** Counts the time up to an answer towards the daily goal. */
const LogTime = createContext<() => void>(() => {});

type Result = { kind: "right" | "other" | "miss"; heard: string; said?: string } | { kind: "error"; message: string };

/** One word to practise: hear it, say it, and hear yourself next to the model. */
function WordCard({ word, other, check, onResult }: { word: Word; other?: Word; check: Drill["check"]; onResult?: (ok: boolean) => void }) {
  const { meta: { htmlLang: lang, locale }, heardAs } = useActiveCourse();
  const logTime = useContext(LogTime);
  const canListen = useCanListen();
  const { listen, listening } = useListen();
  const recorder = useRecorder();
  const [result, setResult] = useState<Result | null>(null);
  const [mine, setMine] = useState<string | null>(null);
  const [scored, setScored] = useState<Scored | null>(null);
  const player = useRef<HTMLAudioElement | null>(null);
  const accent = check === "accent";

  const sayIt = async () => {
    setResult(null);
    setScored(null);
    await recorder.start();
    const r = await listen();
    setMine(await recorder.stop());
    void (async () => { // optional: per-sound scoring, silently skipped if it isn't available
      const raw = recorder.blob();
      const wav = raw && (await toWav16k(raw));
      if (!wav) return;
      try {
        const res = await fetch(`/api/pronounce?text=${encodeURIComponent(word.es)}&lang=${locale}`, { method: "POST", body: wav });
        if (res.ok) setScored((await res.json()) as Scored);
      } catch { /* offline */ }
    })();
    if (!r.ok) { setResult({ kind: "error", message: listenMessage[r.reason] }); return; }
    const heard = r.alternatives[0] ?? "";
    const good = check === "phrase" ? scoreSpeech(word.es, r.alternatives).score >= 70 : heardWord(r.alternatives, word.es, accent, heardAs);
    recordWord(word.es, good);
    logTime();
    onResult?.(good);
    if (good) setResult({ kind: "right", heard });
    else if (other && heardWord(r.alternatives, other.es, accent, heardAs)) setResult({ kind: "other", heard, said: other.es });
    else setResult({ kind: "miss", heard });
  };

  const playMine = () => {
    if (!mine) return;
    player.current?.pause();
    player.current = new Audio(mine);
    void player.current.play();
  };

  return (
    <div className="rounded-[20px] border-2 border-line bg-surface p-4">
      <p lang={lang} className="font-display text-4xl text-accent-ink">{word.es}</p>
      <p className="text-ink-muted">{word.en}</p>
      <div className="mt-3"><AudioButtons text={word.es} /></div>

      <button
        type="button"
        onClick={() => { void sayIt(); }}
        disabled={!canListen || listening}
        className={cx("mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold transition-[translate,box-shadow] enabled:hover:translate-x-[2px] enabled:hover:translate-y-[2px] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none disabled:opacity-60", listening ? "bg-success text-on-primary shadow-[4px_4px_0_#157a44] enabled:hover:shadow-[2px_2px_0_#157a44]" : "bg-primary text-on-primary shadow-[4px_4px_0_#4a24a6] enabled:hover:shadow-[2px_2px_0_#4a24a6]")}
      >
        <Icon name="mic" size={20} /> {listening ? "Listening…" : `Say “${word.es}”`}
      </button>
      {!canListen && <p className="mt-2 text-sm text-ink-muted">{listenMessage.unsupported} You can still listen and compare.</p>}

      <div aria-live="polite" className="mt-3 min-h-6">
        {result?.kind === "right" && <p className="text-success"><Icon name="check" size={16} strokeWidth={2.75} className="mr-1 inline" />I heard “{result.heard}”. That sounded right.</p>}
        {result?.kind === "other" && <p className="text-warning">I heard “{result.heard}”, which is <strong>{result.said}</strong>. Listen to the pair once more, then try again.</p>}
        {result?.kind === "miss" && <p className="text-warning">I heard “{result.heard}”. Not quite yet. Listen slowly and try again.</p>}
        {result?.kind === "error" && <p className="text-ink-muted">{result.message}</p>}
        {accent && result && result.kind !== "error" && <p className="mt-1 text-sm text-ink-muted">The microphone isn’t always sure about accents. Trust your ears too.</p>}
      </div>

      {scored && <Scores s={scored} />}

      {mine && (
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          <span className="text-sm text-ink-muted">Compare:</span>
          <button type="button" onClick={() => speak(word.es, true)} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-surface-2 px-3 text-sm font-bold hover:bg-primary-soft"><Icon name="play" size={14} /> Model</button>
          <button type="button" onClick={playMine} className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-surface-2 px-3 text-sm font-bold hover:bg-primary-soft"><Icon name="play" size={14} /> You</button>
        </div>
      )}
    </div>
  );
}


type Item = { word: Word; other?: Word; check: Drill["check"] };
const itemsOf = (d: Drill): Item[] => d.items.flatMap((pair) => pair.map((w, i) => ({ word: w, other: pair.length > 1 ? pair[1 - i] : undefined, check: d.check })));
const levelTone = { Essential: "bg-success/15 text-success", Next: "bg-primary-soft text-accent-ink", Challenge: "bg-warning-soft text-warning" } as const;
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

function Bar({ value }: { value: number }) {
  return <div className="h-2.5 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-success transition-[width] duration-slow" style={{ width: `${value * 100}%` }} /></div>;
}

/* ---------- ear training: hear a word, pick it ---------- */
type Q = { target: Word; options: Word[] };
function makeQuestions(d: Drill, n: number): Q[] {
  const words = d.items.flat();
  return shuffle(d.items.flatMap((pair) => pair.map((w) => ({ w, pair })))).slice(0, n).map(({ w, pair }) => {
    const others = pair.length > 1 ? pair.filter((x) => x.es !== w.es) : shuffle(words.filter((x) => x.es !== w.es)).slice(0, 2);
    return { target: w, options: shuffle([w, ...others]) };
  });
}

function EarQuestion({ q, onAnswer }: { q: Q; onAnswer: (ok: boolean) => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const logTime = useContext(LogTime);
  const [picked, setPicked] = useState<string | null>(null);
  const pick = (w: Word) => {
    if (picked) return;
    setPicked(w.es);
    const ok = w.es === q.target.es;
    recordEar(q.target.es, ok);
    logTime();
    onAnswer(ok);
  };
  return (
    <div className="rounded-[20px] border-2 border-line bg-surface p-5">
      <p className="font-display text-xl">Which word did you hear?</p>
      <div className="mt-3 flex gap-2"><button type="button" onClick={() => speak(q.target.es)} className="inline-flex h-12 items-center gap-2 rounded-2xl bg-primary px-5 font-bold text-on-primary shadow-[4px_4px_0_#4a24a6]"><Icon name="play" size={18} /> Play</button><button type="button" onClick={() => speak(q.target.es, true)} className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-line px-4 font-bold"><Icon name="speed" size={18} /> Slow</button></div>
      <div className={cx("mt-4 grid gap-2", q.options.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {q.options.map((o) => {
          const right = o.es === q.target.es;
          return (
            <button key={o.es} type="button" onClick={() => pick(o)} disabled={!!picked} lang={lang} className={cx("rounded-2xl border-2 px-4 py-3 text-left text-xl transition-colors", !picked && "border-line hover:bg-primary-soft", picked && right && "border-success bg-success/15", picked === o.es && !right && "border-danger bg-danger-soft", picked && !right && picked !== o.es && "border-line opacity-60")}>
              {o.es}<span className="block text-sm text-ink-muted">{o.en}</span>
            </button>
          );
        })}
      </div>
      {picked && <p role="status" className="mt-3 font-bold">{picked === q.target.es ? "Yes, that’s it." : <>It was <span lang={lang} className="text-accent-ink">{q.target.es}</span>. Listen once more and notice the difference.</>}</p>}
    </div>
  );
}

function HearStage({ drill }: { drill: Drill }) {
  const [round, setRound] = useState(0);
  const [qs, setQs] = useState(() => makeQuestions(drill, 6));
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  if (i >= qs.length) return (
    <section className={cx(panel, "text-center")}>
      <h3 className="font-display text-3xl">{score} of {qs.length} heard right</h3>
      <p className="mt-1 text-ink-muted">{score >= qs.length - 1 ? "Your ear is tuned. Move on to saying it." : "Run it again, ears first, then the mouth."}</p>
      <Button size="lg" className="mt-4" onClick={() => { setQs(makeQuestions(drill, 6)); setI(0); setScore(0); setAnswered(false); setRound(round + 1); }}>Again</Button>
    </section>
  );
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3"><div className="flex-1"><Bar value={i / qs.length} /></div><span className="text-sm text-ink-muted">{i + 1}/{qs.length}</span></div>
      <EarQuestion key={round + "-" + i} q={qs[i]} onAnswer={(ok) => { setAnswered(true); if (ok) setScore((n) => n + 1); }} />
      {answered && <div className="flex justify-end"><Button size="lg" onClick={() => { setI(i + 1); setAnswered(false); }}>{i + 1 >= qs.length ? "See result" : "Next"}</Button></div>}
    </div>
  );
}

/* ---------- the check: 4 ear questions + 2 spoken words ---------- */
type Step = { t: "ear"; q: Q } | { t: "say"; item: Item };
function CheckStage({ drill, best }: { drill: Drill; best?: number }) {
  const [steps, setSteps] = useState<Step[] | null>(null);
  const [i, setI] = useState(0);
  const [ok, setOk] = useState<boolean[]>([]);
  const [answered, setAnswered] = useState(false);
  const canListen = useCanListen();

  const begin = () => {
    const ears = drill.check === "phrase" ? [] : makeQuestions(drill, 4).map((q): Step => ({ t: "ear", q }));
    const says = shuffle(itemsOf(drill)).slice(0, drill.check === "phrase" ? 3 : 2).map((item): Step => ({ t: "say", item }));
    setSteps([...ears, ...says]); setI(0); setOk([]); setAnswered(false);
  };
  const next = (current: boolean[]) => {
    if (steps && i + 1 >= steps.length) recordCheck(drill.id, Math.round((current.filter(Boolean).length / steps.length) * 100));
    setI(i + 1); setAnswered(false);
  };

  if (!steps) return (
    <section className={panel}>
      <h3 className="font-display text-2xl">Check yourself on {drill.title}</h3>
      <p className="mt-1 text-ink-muted">{drill.check === "phrase" ? "3 phrases to say." : "4 listening questions and 2 words to say."} Score {PASS}% or more to pass this sound.{best !== undefined ? ` Your best so far: ${best}%.` : ""}</p>
      {!canListen && <p className="mt-2 text-ink-muted">Your browser can’t listen to speech, so speaking questions will be skipped over.</p>}
      <Button size="xl" className="mt-4" onClick={begin}>Start the check</Button>
    </section>
  );
  if (i >= steps.length) {
    const pct = Math.round((ok.filter(Boolean).length / steps.length) * 100);
    return (
      <section className={cx(panel, "text-center")}>
        <Buddy kind="pip" mood={pct >= PASS ? "grin" : "calm"} pose={pct >= PASS ? "cheer" : "rest"} className="mx-auto w-24" />
        <h3 className="mt-2 font-display text-3xl">{pct}%{pct >= PASS ? " · Passed" : ""}</h3>
        <p className="mt-1 text-ink-muted">{pct >= PASS ? "This sound is in good shape. Try the next one." : "Not yet. Go back to Hear it and Say it, then try the check again."}</p>
        <Button size="lg" className="mt-4" onClick={begin}>Try again</Button>
      </section>
    );
  }
  const st = steps[i];
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3"><div className="flex-1"><Bar value={i / steps.length} /></div><span className="text-sm text-ink-muted">{i + 1}/{steps.length}</span></div>
      {st.t === "ear"
        ? <EarQuestion key={i} q={st.q} onAnswer={(good) => { setOk((o) => [...o, good]); setAnswered(true); }} />
        : <WordCard key={i} word={st.item.word} other={st.item.other} check={st.item.check} onResult={(good) => { if (!answered) setOk((o) => [...o, good]); setAnswered(true); }} />}
      <div className="flex justify-end gap-3">
        {st.t === "say" && !answered && <Button variant="ghost" size="lg" onClick={() => { setOk((o) => [...o, false]); next([...ok, false]); }}>Skip</Button>}
        {answered && <Button size="lg" onClick={() => next(ok)}>{i + 1 >= steps.length ? "See score" : "Next"}</Button>}
      </div>
    </div>
  );
}

const stages = ["Learn", "Hear it", "Say it", "In sentences", "Check"] as const;
type Stage = (typeof stages)[number];

function Drilled({ drill, best, onBack, onNext }: { drill: Drill; best?: number; onBack: () => void; onNext?: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [stage, setStage] = useState<Stage>("Learn");
  const list: readonly Stage[] = drill.check === "phrase" ? stages.filter((x) => x !== "Hear it" && x !== "In sentences") : stages;
  const go = (x: Stage) => { setStage(x); };
  const nextStage = list[list.indexOf(stage) + 1];
  return (
    <div className="mt-6 grid gap-5">
      <button type="button" onClick={onBack} className="inline-flex w-fit items-center gap-1.5 font-bold text-accent-ink"><Icon name="back" size={18} /> All sounds</button>
      <div className="flex flex-wrap items-center gap-3"><h2 className="font-display text-3xl">{drill.title}</h2><span className={cx("rounded-full px-3 py-1 text-sm font-bold", levelTone[drill.level])}>{drill.level}</span>{best !== undefined && <span className={cx("rounded-full px-3 py-1 text-sm font-bold", best >= PASS ? "bg-success/15 text-success" : "bg-surface-2 text-ink-muted")}>{best >= PASS ? "Passed" : "Best"} {best}%</span>}</div>
      <div role="tablist" aria-label="Stages" className="flex flex-wrap gap-2">
        {list.map((x, n) => (
          <button key={x} role="tab" aria-selected={stage === x} type="button" onClick={() => go(x)} className={cx("inline-flex h-11 items-center gap-2 rounded-full border-2 px-4 font-bold", stage === x ? "border-primary bg-primary text-on-primary" : "border-line bg-surface hover:bg-primary-soft")}>
            <span className="grid size-6 place-items-center rounded-full bg-surface-2 text-sm text-ink">{n + 1}</span>{x}
          </button>
        ))}
      </div>

      {stage === "Learn" && (
        <section className={panel}>
          <p className="max-w-[46rem] rounded-xl bg-primary-soft px-4 py-3 text-lg text-ink">{drill.tip}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div><h3 className="font-display text-xl">How to make it</h3><ol className="mt-2 grid gap-2">{drill.steps.map((t, i) => <li key={i} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 font-display">{i + 1}</span><span>{t}</span></li>)}</ol></div>
            <div className="rounded-2xl bg-surface-2 px-4 py-3"><h3 className="font-display text-xl">Common mistake</h3><p className="mt-1 text-ink">{drill.mistake}</p></div>
          </div>
          <div className="mt-5"><h3 className="font-display text-xl">Hear the words</h3><ul className="mt-2 flex flex-wrap gap-2">{drill.items.flat().map((w) => <li key={w.es}><button type="button" lang={lang} onClick={() => speak(w.es, true)} className="rounded-full border-2 border-line bg-surface px-4 py-1.5 font-bold hover:bg-primary-soft">{w.es} <span className="font-normal text-ink-muted">{w.en}</span></button></li>)}</ul></div>
        </section>
      )}
      {stage === "Hear it" && <HearStage drill={drill} />}
      {stage === "Say it" && (
        <div className="grid gap-5">
          {drill.items.map((pair) => (
            <div key={pair.map((w) => w.es).join("-")} className={cx("grid gap-3", pair.length > 1 && "md:grid-cols-2")}>
              {pair.map((w, i) => <WordCard key={w.es} word={w} other={pair.length > 1 ? pair[1 - i] : undefined} check={drill.check} />)}
            </div>
          ))}
        </div>
      )}
      {stage === "In sentences" && (
        <div className="grid gap-4"><p className="text-ink-muted">Now the sound inside real sentences. Say the whole sentence, slowly is fine.</p>{drill.sentences.map((x) => <WordCard key={x.es} word={x} check="phrase" />)}</div>
      )}
      {stage === "Check" && <CheckStage key={drill.id} drill={drill} best={best} />}

      <div className="flex flex-wrap gap-3">
        {nextStage && <Button size="xl" onClick={() => { go(nextStage); window.scrollTo({ top: 0 }); }}>Next: {nextStage} <Icon name="chevron" size={18} /></Button>}
        {!nextStage && onNext && <Button size="xl" onClick={onNext}>Next sound <Icon name="chevron" size={18} /></Button>}
      </div>
    </div>
  );
}

/* ---------- quick session and diagnostic ---------- */
function Session({ items, diagnostic, onExit }: { items: Item[]; diagnostic?: boolean; onExit: () => void }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [i, setI] = useState(0);
  const [got, setGot] = useState<Record<string, boolean>>({});
  if (i >= items.length) {
    const right = items.filter((x) => got[x.word.es]).length;
    return (
      <section className={cx(panel, "mt-6 text-center")}>
        <Buddy kind="pip" mood="grin" pose="cheer" className="mx-auto w-28" />
        <h2 className="mt-2 font-display text-3xl">{right} of {items.length} sounded right</h2>
        <p className="mt-1 text-ink-muted">{diagnostic ? "That gives us your starting point. Your plan is ready." : right === items.length ? "Clean sweep. Come back tomorrow to keep it fresh." : "The ones you missed come back first next time."}</p>
        <ul className="mt-4 flex flex-wrap justify-center gap-2">{items.map((x) => <li key={x.word.es} lang={lang} className={cx("rounded-full px-3 py-1 font-bold", got[x.word.es] ? "bg-success/15 text-success" : "bg-warning-soft text-warning")}>{x.word.es}</li>)}</ul>
        <div className="mt-6 flex justify-center"><Button size="xl" onClick={onExit}>{diagnostic ? "See my plan" : "Back to sounds"}</Button></div>
      </section>
    );
  }
  const it = items[i];
  const answered = got[it.word.es] !== undefined;
  const advance = () => { if (i + 1 >= items.length) { if (diagnostic) markDiagnosed(); else recordSession(); } setI(i + 1); };
  return (
    <div className="mt-6 grid gap-4">
      <div className="flex items-center gap-3"><button type="button" onClick={onExit} className="font-bold text-accent-ink">Quit</button><div className="flex-1"><Bar value={i / items.length} /></div><span className="text-sm text-ink-muted">{i + 1}/{items.length}</span></div>
      <WordCard key={it.word.es} word={it.word} other={it.other} check={it.check} onResult={(ok) => setGot((g) => ({ ...g, [it.word.es]: g[it.word.es] || ok }))} />
      <div className="flex justify-end gap-3">
        {!answered && <Button variant="ghost" size="lg" onClick={() => { setGot((g) => ({ ...g, [it.word.es]: false })); advance(); }}>Skip</Button>}
        {answered && <Button size="lg" onClick={advance}>{i + 1 >= items.length ? "Finish" : "Next word"}</Button>}
      </div>
    </div>
  );
}

type View = { k: "home" } | { k: "drill"; id: string } | { k: "session"; items: Item[]; diagnostic?: boolean };
const SESSION = 5;

/** A 14-day bar chart of spoken tries, coloured by how many sounded right. */
function History({ daily }: { daily: Record<string, { tries: number; right: number }> }) {
  const now = useNow() ?? 0; // 0 only during the build; the real time fills in on the device
  const days = Array.from({ length: 14 }, (_, n) => { const d = new Date(now - (13 - n) * 86400000 - new Date(now).getTimezoneOffset() * 60000).toISOString().slice(0, 10); return { d, t: daily[d] }; });
  const max = Math.max(1, ...days.map((x) => x.t?.tries ?? 0));
  const total = days.reduce((n, x) => n + (x.t?.tries ?? 0), 0);
  const right = days.reduce((n, x) => n + (x.t?.right ?? 0), 0);
  return (
    <section className={panel} aria-labelledby="hist">
      <div className="flex items-baseline justify-between"><h2 id="hist" className="font-display text-2xl">Last 14 days</h2><p className="text-sm text-ink-muted">{total ? `${Math.round((right / total) * 100)}% sounded right · ${total} tries` : "No tries yet"}</p></div>
      <div className="mt-4 flex h-24 items-end gap-1.5" role="img" aria-label="Spoken tries per day">
        {days.map(({ d, t }) => <div key={d} title={`${d}: ${t?.tries ?? 0} tries`} className="flex-1 rounded-t-md" style={{ height: `${Math.max(6, ((t?.tries ?? 0) / max) * 100)}%`, background: !t ? "var(--color-surface-2)" : t.right / t.tries >= 0.7 ? "var(--color-success)" : "var(--color-warning)" }} />)}
      </div>
    </section>
  );
}

/** Practise the Spanish sounds English speakers most often get wrong. */
/** Starts afresh when the learner switches course: what was open may not exist in the other one. */
export function SoundClinicScreen() {
  return <SoundClinicScreenFor key={useCourseId()} />;
}

function SoundClinicScreenFor() {
  const { drills } = useActiveCourse();
  const st = useSounds();
  const [view, setView] = useState<View>({ k: "home" });
  const [confirm, setConfirm] = useState(false);
  const practice = useOpenPractice(view.k !== "home");

  const all = drills.filter((d) => d.id !== "twisters").flatMap(itemsOf);
  const total = drills.reduce((n, d) => n + wordsOf(d).length, 0);
  const masteredN = drills.reduce((n, d) => n + wordsOf(d).filter((w) => mastered(st.words[w.es])).length, 0);
  const weakWords = Object.entries(st.words).filter(([, w]) => weak(w)).map(([k]) => k);
  const tries = Object.values(st.words).reduce((n, w) => n + w.tries, 0);
  const passedN = drills.filter((d) => (st.passed[d.id] ?? 0) >= PASS).length;

  // How shaky each sound is: share of spoken tries that missed. Untried sounds count as unknown (0.5).
  const shaky = (d: Drill) => { const ws = wordsOf(d).map((w) => st.words[w.es]).filter(Boolean); const t = ws.reduce((n, w) => n + w!.tries, 0); return t ? 1 - ws.reduce((n, w) => n + w!.right, 0) / t : 0.5; };
  const plan = drills.filter((d) => d.level !== "Challenge" && (st.passed[d.id] ?? 0) < PASS).sort((a, b) => shaky(b) - shaky(a) || drills.indexOf(a) - drills.indexOf(b)).slice(0, 3);

  const startSession = () => {
    const rank = (x: Item) => (weak(st.words[x.word.es]) ? 0 : st.words[x.word.es] ? 2 : 1) + Math.random() * 0.9;
    setView({ k: "session", items: [...all].sort((a, b) => rank(a) - rank(b)).slice(0, SESSION) });
  };
  const startDiagnostic = () => setView({ k: "session", diagnostic: true, items: drills.filter((d) => d.id !== "twisters").map((d) => shuffle(itemsOf(d))[0]) });

  if (view.k === "drill") {
    const idx = drills.findIndex((d) => d.id === view.id);
    const d = drills[idx];
    return (
      <AppPage current="settings" wide>
        <Banner title="Sound clinic" kind="pip" mood="listen" pose="wave" note="Learn it, hear it, say it, use it, then check yourself." />
        <LogTime value={practice.log}><Drilled key={d.id} drill={d} best={st.passed[d.id]} onBack={() => setView({ k: "home" })} onNext={idx < drills.length - 1 ? () => { setView({ k: "drill", id: drills[idx + 1].id }); window.scrollTo({ top: 0 }); } : undefined} /></LogTime>
      </AppPage>
    );
  }
  if (view.k === "session") {
    return (
      <AppPage current="settings" wide>
        <Banner title={view.diagnostic ? "Find my sounds" : "Quick session"} kind="pip" mood="listen" pose="wave" note={view.diagnostic ? "One word from each sound. It tells us where to start. Don’t worry about getting them wrong." : `${SESSION} words, about 3 minutes. Missed words come first.`} />
        <LogTime value={practice.log}><Session items={view.items} diagnostic={view.diagnostic} onExit={() => setView({ k: "home" })} /></LogTime>
      </AppPage>
    );
  }

  return (
    <AppPage current="settings" wide>
      <Banner title="Sound clinic" kind="pip" mood="listen" pose="wave" note="Find your weak sounds, train your ear, practise with feedback, and prove it with a check." />

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {!st.diagnosed ? (
          <section className={cx(panel, "flex items-center gap-5 lg:col-span-2")}>
            <Buddy kind="pip" mood="think" pose="wave" className="w-24 shrink-0" />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-2xl">Start here: find my sounds</h2>
              <p className="text-ink-muted">Say one word from each of 9 sounds, about 2 minutes. We’ll build your plan from it.</p>
              <Button size="lg" className="mt-3" onClick={startDiagnostic}><Icon name="mic" size={18} /> Find my sounds</Button>
            </div>
          </section>
        ) : (
          <section className={cx(panel, "lg:col-span-2")} aria-labelledby="plan">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="plan" className="font-display text-2xl">Your plan</h2><div className="flex gap-2"><Button variant="secondary" size="md" onClick={startSession}>Quick session</Button><Button variant="ghost" size="md" onClick={startDiagnostic}>Retake assessment</Button></div></div>
            {plan.length === 0 ? <p className="mt-2 text-ink-muted">You’ve passed every core sound. Try the tongue twisters or keep sessions going to stay sharp.</p> : (
              <ol className="mt-3 grid gap-2 md:grid-cols-3">
                {plan.map((d, n) => (
                  <li key={d.id}><button type="button" onClick={() => setView({ k: "drill", id: d.id })} className="h-full w-full rounded-2xl bg-primary-soft px-4 py-3 text-left hover:bg-surface-2">
                    <span className="text-sm font-bold text-accent-ink">{n === 0 ? "Start with" : n === 1 ? "Then" : "After that"}</span>
                    <span className="block font-display text-xl">{d.title}</span>
                    <span className="text-sm text-ink-muted">{Math.round(shaky(d) * 100)}% of tries missed</span>
                  </button></li>
                ))}
              </ol>
            )}
          </section>
        )}

        <section className={panel} aria-label="Your sounds">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{passedN}<span className="text-lg text-ink-muted">/{drills.length}</span></p><p className="text-sm text-ink-muted">sounds passed</p></div>
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{masteredN}<span className="text-lg text-ink-muted">/{total}</span></p><p className="text-sm text-ink-muted">words mastered</p></div>
            <div className="rounded-xl bg-surface-2 py-3"><p className="font-display text-3xl">{st.sessions}</p><p className="text-sm text-ink-muted">sessions</p></div>
          </div>
          <div className="mt-3"><Bar value={drills.length ? passedN / drills.length : 0} /></div>
          {tries > 0 && weakWords.length > 0 && <p className="mt-3 text-sm text-ink-muted">{weakWords.length} weak {weakWords.length === 1 ? "word" : "words"}: {weakWords.slice(0, 4).join(", ")}{weakWords.length > 4 ? "…" : ""}</p>}
        </section>
        <History daily={st.daily} />
      </div>

      <section className="mt-6" aria-labelledby="map">
        <h2 id="map" className="font-display text-2xl">Sound map</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {drills.map((d) => {
            const best = st.passed[d.id];
            const ws = wordsOf(d);
            const m = ws.filter((w) => mastered(st.words[w.es])).length;
            return (
              <button key={d.id} type="button" onClick={() => setView({ k: "drill", id: d.id })} className="rounded-[22px] border-2 border-line bg-surface p-4 text-left shadow-[4px_4px_0_var(--color-line)] transition-[translate,box-shadow] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-line)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none">
                <div className="flex items-center justify-between gap-2"><span className="font-display text-xl">{d.title}</span><span className={cx("rounded-full px-2.5 py-0.5 text-xs font-bold", levelTone[d.level])}>{d.level}</span></div>
                <p className="mt-1 text-ink-muted">{d.short}</p>
                <div className="mt-3"><Bar value={m / ws.length} /></div>
                <p className="mt-1 text-sm text-ink-muted">{best !== undefined && best >= PASS ? `Passed · ${best}%` : best !== undefined ? `Best check ${best}%` : `${m} of ${ws.length} words`}</p>
              </button>
            );
          })}
        </div>
      </section>

      <p className="mt-6 text-sm text-ink-muted">Your recordings stay in this browser and are never uploaded for the basic check. The microphone check is lenient, so treat it as a hint, not a grade.</p>
      <div className="mt-2">
        {confirm ? (
          <span className="flex items-center gap-2"><Button variant="ghost" size="md" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { resetSounds(); setConfirm(false); }}>Yes, clear sound progress</Button></span>
        ) : <button type="button" onClick={() => setConfirm(true)} className="text-sm font-bold text-ink-muted underline">Reset sound progress</button>}
      </div>
    </AppPage>
  );
}
