"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { BuddyKind } from "@/components/buddy/Buddy";
import { LiveCast, type CastMood } from "@/components/buddy/Cast";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Ex, Pair } from "@/lib/course";
import { useActiveCourse } from "@/lib/courseStore";
import { sfx } from "@/lib/sfx";
import { norm, speakAs } from "@/lib/speak";
import { AudioButtons, Coach } from "./ui";

/**
 * `onSubmit(ok, given, slips)`: whether the answer was right, what the learner
 * gave (for explaining a mistake), and which phrases of `ex.ref` went wrong,
 * if that can be told. `who` is the character in the exercise: everything in it
 * is said in their voice. `mood` is how they
 * take the answer. `gentle`: the phrase or word is new, so nothing is
 * wrong: any choice, or none, brings up the right answer.
 * `quick`: a tap on a choice is the answer, with no Check. After a miss the
 * right answer is purple there, like the box that explains it, and theirs red.
 */
type Props<T extends Ex> = { ex: T; done: boolean; who: BuddyKind; mood: CastMood; gentle?: boolean; quick?: boolean; onSubmit: (ok: boolean, given?: string, slips?: string[]) => void };

const opt = "flex min-h-16 w-full scroll-mb-3 items-center gap-3 rounded-[18px] border-2 px-4 text-left text-xl font-bold transition-[translate,box-shadow,background-color] duration-fast enabled:hover:translate-x-[2px] enabled:hover:translate-y-[2px] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none";

/** A word to tap, in a gap or a sentence. */
const tile = "h-12 rounded-[12px] border-2 px-4 text-lg transition-[translate,box-shadow,background-color,border-color] duration-fast enabled:hover:translate-x-px enabled:hover:translate-y-px enabled:active:translate-x-[2px] enabled:active:translate-y-[2px] enabled:active:shadow-none";
/** Colours for anything with a small ledge: picture cards and word tiles. */
const look = {
  right: "border-success bg-success-soft text-success shadow-[2px_2px_0_var(--color-success)] enabled:hover:shadow-[1px_1px_0_var(--color-success)]",
  wrong: "border-danger bg-danger-soft text-danger shadow-[2px_2px_0_var(--color-danger)] enabled:hover:shadow-[1px_1px_0_var(--color-danger)]",
  selected: "border-primary bg-primary-soft text-accent-ink shadow-[2px_2px_0_var(--color-primary)] enabled:hover:shadow-[1px_1px_0_var(--color-primary)]",
  answer: "border-primary bg-primary text-on-primary shadow-[2px_2px_0_#4a24a6]",
  idle: "border-line bg-surface shadow-[2px_2px_0_var(--color-line)] enabled:hover:shadow-[1px_1px_0_var(--color-line)]",
};

/** `say`: the options are Spanish, so a tap says them too. */
function Options({ who, options, answer, done, quick, onSubmit, lang, say }: { quick?: boolean; who: BuddyKind; options: string[]; answer: string; done: boolean; onSubmit: (ok: boolean, given?: string) => void; lang?: string; say?: boolean }) {
  const [sel, setSel] = useState<string | null>(null);
  // The result bar grows to explain a miss: keep the right answer above it.
  const best = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (done && quick) best.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [done, quick]);
  return (
    <>
      <div role="radiogroup" className="mt-4 grid gap-3">
        {options.map((o) => {
          const right = done && o === answer;
          const wrong = done && sel === o && o !== answer;
          const missed = right && quick && sel !== answer; // the right one, but they didn't pick it
          return (
            <button
              key={o}
              ref={o === answer ? best : undefined}
              type="button"
              role="radio"
              aria-checked={sel === o}
              lang={lang}
              disabled={done}
              onClick={() => { setSel(o); if (say) speakAs(who, o); if (quick) onSubmit(o === answer, o); }}
              className={cx(
                opt,
                missed ? "border-primary bg-primary text-on-primary shadow-[4px_4px_0_#4a24a6]"
                  : right ? "border-success bg-success-soft text-success shadow-[4px_4px_0_var(--color-success)] enabled:hover:shadow-[2px_2px_0_var(--color-success)]"
                  : wrong ? "border-danger bg-danger-soft text-danger shadow-[4px_4px_0_var(--color-danger)] enabled:hover:shadow-[2px_2px_0_var(--color-danger)]"
                  : sel === o ? "border-primary bg-primary text-on-primary shadow-[4px_4px_0_#4a24a6] enabled:hover:shadow-[2px_2px_0_#4a24a6]"
                  : "border-line bg-surface shadow-[4px_4px_0_var(--color-line)] enabled:hover:shadow-[2px_2px_0_var(--color-line)]",
              )}
            >
              {o}
              {quick && wrong && <span className="ml-auto shrink-0 text-sm">Your answer</span>}
              {right && <Icon name="check" size={20} className={cx("ml-auto", !missed && "text-success")} strokeWidth={2.75} />}
            </button>
          );
        })}
      </div>
      {!done && !quick && <CheckButton disabled={!sel} onClick={() => onSubmit(sel === answer, sel ?? undefined)} />}
    </>
  );
}

export type CheckReg = { disabled: boolean; run: () => void } | null;
/** The lesson's bottom bar owns the Check/Continue button; exercises just say whether they're ready. */
export const CheckCtx = createContext<(r: CheckReg) => void>(() => {});

export function CheckButton({ disabled, onClick }: { disabled?: boolean; onClick: () => void }) {
  const register = useContext(CheckCtx);
  const fn = useRef(onClick);
  useEffect(() => { fn.current = onClick; });
  useEffect(() => {
    register({ disabled: !!disabled, run: () => fn.current() });
    return () => register(null);
  }, [disabled, register]);
  return null;
}

const Title = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-3xl text-balance">{children}</h2>;

/** A new phrase: tap it to see what it means. */
function NewPhrase({ es, en, who }: { es: string; en: string; who: BuddyKind }) {
  const lang = useActiveCourse().meta.htmlLang;
  const [open, setOpen] = useState(false);
  return (
    <span className="relative">
      <button type="button" lang={lang} aria-expanded={open} onClick={() => { setOpen(!open); if (!open) speakAs(who, es); }} className="text-left text-accent-ink underline decoration-2 decoration-dotted underline-offset-[6px]">{es}</button>
      <span role="status">
        {open && <span className="animate-snap absolute top-full left-0 z-10 mt-2 w-max max-w-[min(260px,60vw)] rounded-[12px] bg-ink px-3.5 py-2 text-base text-bg">{en}</span>}
      </span>
    </span>
  );
}

/** A character says the phrase out loud as the exercise opens. `hidden`: only the sound, not the words. `meaning`: for a new phrase, what a tap shows. */
function Says({ text, hidden, meaning, who, mood, done }: { text: string; hidden?: boolean; meaning?: string; who: BuddyKind; mood: CastMood; done: boolean }) {
  const lang = useActiveCourse().meta.htmlLang;
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => speakAs(who, text), 350);
    return () => clearTimeout(t);
  }, [text, who, done]);
  return (
    <div className="mt-3">
      <Coach
        kind={who}
        mood={mood}
        say={hidden ? <AudioButtons text={text} who={who} /> : (
          <div className="flex items-center gap-3">
            <AudioButtons text={text} who={who} icons className="shrink-0" />
            {meaning && !done ? <NewPhrase es={text} en={meaning} who={who} /> : <p lang={lang} className="text-accent-ink">{text}</p>}
          </div>
        )}
      />
    </div>
  );
}

/** A character with something to read in its bubble: the English to put into Spanish, or a sentence with a gap. */
function Shows({ who, mood, children }: { who: BuddyKind; mood: CastMood; children: ReactNode }) {
  return <div className="mt-3"><Coach kind={who} mood={mood} say={children} /></div>;
}

/** `tip`: say that a new word or phrase can be tapped. */
export function Choose({ ex, done, who, mood, quick, onSubmit, tip }: Props<Extract<Ex, { t: "choose" }>> & { tip: boolean }) {
  const { meta } = useActiveCourse();
  return (
    <div>
      <Title>What does this mean?</Title>
      {tip && <p className="mt-1 text-ink-muted">New to you? Tap the {meta.language} to see its meaning.</p>}
      <Says text={ex.prompt} meaning={ex.fresh ? ex.answer : undefined} who={who} mood={mood} done={done} />
      <Options who={who} options={ex.options} answer={ex.answer} done={done} quick={quick} onSubmit={onSubmit} />
    </div>
  );
}

/** Choose the Spanish for an English phrase: from picture cards, or from a list when there are no pictures. */
export function Pick(props: Props<Extract<Ex, { t: "pick" }>>) {
  const { ex, done, who, mood, onSubmit } = props;
  const { meta } = useActiveCourse();
  if (ex.options.every((o) => o.img)) return <PictureCards {...props} />;
  return (
    <div>
      <Title>How do you say this in {meta.language}?</Title>
      <Shows who={who} mood={mood}>{ex.en}</Shows>
      <Options who={who} options={ex.options.map((o) => o.es)} answer={ex.answer} done={done} onSubmit={onSubmit} lang={meta.htmlLang} say />
    </div>
  );
}

/** Picture cards: tap one (it says its word), or press its number key. */
function PictureCards({ ex, done, who, mood, onSubmit }: Props<Extract<Ex, { t: "pick" }>>) {
  const lang = useActiveCourse().meta.htmlLang;
  const title = "Tap the right picture";
  const [sel, setSel] = useState<string | null>(null);
  const choose = (es: string) => { setSel(es); speakAs(who, es); };
  useEffect(() => {
    if (done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement | null)?.closest("input, textarea")) return;
      const o = ex.options[Number(e.key) - 1];
      if (o) { setSel(o.es); speakAs(who, o.es); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done, who, ex.options]);
  return (
    <div>
      <Title>{title}</Title>
      <Shows who={who} mood={mood}>{ex.en}</Shows>
      <div role="radiogroup" aria-label={`${title}: ${ex.en}`} className="mt-4 grid grid-cols-3 gap-2">
        {ex.options.map((o, n) => {
          const right = done && o.es === ex.answer;
          const wrong = done && sel === o.es && o.es !== ex.answer;
          return (
            <button
              key={o.es}
              type="button"
              role="radio"
              aria-checked={sel === o.es}
              lang={lang}
              disabled={done}
              onClick={() => choose(o.es)}
              className={cx(
                "flex flex-col rounded-[12px] border-2 p-2 text-left transition-[translate,box-shadow,background-color,border-color] duration-fast enabled:hover:translate-x-px enabled:hover:translate-y-px enabled:active:translate-x-[2px] enabled:active:translate-y-[2px] enabled:active:shadow-none sm:min-h-[250px] sm:p-4",
                look[right ? "right" : wrong ? "wrong" : sel === o.es ? "selected" : "idle"],
              )}
            >
              <Image src={`/words/${o.img}.png`} alt="" width={256} height={256} sizes="(min-width: 640px) 180px, 30vw" className="m-auto aspect-square w-full max-w-[150px] select-none" draggable={false} />
              <span className="mt-2 flex items-center gap-2">
                <span className="min-w-0 flex-1 text-base">{o.es}</span>
                <kbd aria-hidden="true" className={cx("hidden h-7 w-7 shrink-0 place-items-center rounded-[8px] border-2 font-sans text-sm font-bold sm:grid", right || sel === o.es ? "border-current" : "border-line text-ink-muted")}>{n + 1}</kbd>
              </span>
            </button>
          );
        })}
      </div>
      {!done && <CheckButton disabled={!sel} onClick={() => onSubmit(sel === ex.answer, sel ?? undefined)} />}
    </div>
  );
}

export function Listen({ ex, done, who, mood, onSubmit }: Props<Extract<Ex, { t: "listen" }>>) {
  const lang = useActiveCourse().meta.htmlLang;
  return (
    <div>
      <Title>Listen and choose what you heard</Title>
      <Says text={ex.audio} hidden who={who} mood={mood} done={done} />
      <Options who={who} options={ex.options} answer={ex.answer} done={done} onSubmit={onSubmit} lang={lang} />
    </div>
  );
}

export function Gap({ ex, done, who, mood, quick, onSubmit }: Props<Extract<Ex, { t: "gap" }>>) {
  const lang = useActiveCourse().meta.htmlLang;
  const [sel, setSel] = useState<string | null>(null);
  const line = !sel ? "border-control text-transparent" : !done ? "border-primary text-accent-ink" : sel === ex.answer ? "border-success text-success" : "border-danger text-danger";
  return (
    <div>
      <Title>Fill the gap</Title>
      <p className="mt-3 text-ink-muted">{ex.en}</p>
      <Shows who={who} mood={mood}>
        <p lang={lang}>
          {ex.before}
          <span key={sel ?? "none"} className={cx("inline-block min-w-28 border-b-2 px-2 text-center", sel && "animate-snap", line)}>{sel ?? "____"}</span>
          {ex.after}
        </p>
      </Shows>
      <div className="mt-6 flex flex-wrap gap-3">
        {ex.options.map((o) => (
          <button key={o} type="button" lang={lang} disabled={done} aria-pressed={sel === o} onClick={() => { setSel(o); speakAs(who, o); if (quick) onSubmit(o === ex.answer, o); }} className={cx(tile, "font-bold", look[done && o === ex.answer ? (quick && sel !== o ? "answer" : "right") : done && sel === o ? "wrong" : sel === o ? "selected" : "idle"])}>
            {o}
          </button>
        ))}
      </div>
      {!done && !quick && <CheckButton disabled={!sel} onClick={() => onSubmit(sel === ex.answer, sel ?? undefined)} />}
    </div>
  );
}

/** Write the sentence with word tiles, from the English or (`heard`) by ear. Some don't belong. A tap says the word and moves it up, or back down. */
export function Build({ ex, done, who, mood, gentle, onSubmit }: Props<Extract<Ex, { t: "build" }>>) {
  const { meta } = useActiveCourse();
  const [picked, setPicked] = useState<number[]>([]);
  const built = picked.map((i) => ex.tiles[i]).join(" ");
  const ok = ex.answers.includes(built);
  // Something new is filled in for them.
  const filled = done && !!gentle && !ok;
  const row = filled ? ex.answers[0].split(" ").reduce<number[]>((at, w) => [...at, ex.tiles.findIndex((x, i) => x === w && !at.includes(i))], []) : picked;
  const check = () => onSubmit(ok, built, ex.ref.filter((es) => !` ${norm(built)} `.includes(` ${norm(es)} `)));
  return (
    <div>
      <Title>{ex.heard ? "Tap what you hear" : `Write this in ${meta.language}`}</Title>
      {ex.heard
        ? <Says text={ex.es} hidden who={who} mood={mood} done={done} />
        : <Shows who={who} mood={mood}>{ex.en}</Shows>}
      {/* Ruled like paper, one line per row of tiles. Short answers need one line, except on phones. */}
      <div
        lang={meta.htmlLang}
        role="group"
        aria-label="Your answer"
        aria-live="polite"
        className={cx("mt-4 flex min-h-[120px] flex-wrap content-start gap-x-2 gap-y-3 pt-1 bg-[repeating-linear-gradient(transparent_0_58px,var(--color-line)_58px_60px)]", ex.answers[0].split(" ").length < 4 && "sm:min-h-[60px]")}
      >
        {row.map((i) => (
          <button key={i} type="button" disabled={done} onClick={() => setPicked(picked.filter((p) => p !== i))} className={cx("animate-snap", tile, look[!done ? "idle" : ok ? "right" : filled ? "answer" : "wrong"])}>{ex.tiles[i]}</button>
        ))}
      </div>
      <div lang={meta.htmlLang} className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-2.5">
        {ex.tiles.map((w, i) => {
          const used = row.includes(i);
          return (
            <button key={i} type="button" disabled={done || used} onClick={() => { setPicked([...picked, i]); speakAs(who, w); }} className={cx(tile, used ? "border-line bg-surface-2 text-transparent" : look.idle)}>{w}</button>
          );
        })}
      </div>
      {!done && <CheckButton disabled={!gentle && !picked.length} onClick={check} />}
    </div>
  );
}

/**
 * `tried`: every pair tried so far, right or wrong. The lesson keeps the list,
 * so Skip knows how far this got. A `retry` leaves out the instruction, which
 * makes room for its "Try again" tag.
 */
export function Match({ ex, done, who, mood, onSubmit, tried, onTry, retry }: Props<Extract<Ex, { t: "match" }>> & { tried: Pair[]; onTry: (pair: Pair) => void; retry?: boolean }) {
  const { meta } = useActiveCourse();
  const [left, setLeft] = useState<string | null>(null);
  const [good, setGood] = useState<string[]>([]); // Spanish side of pairs still glowing green
  const [bad, setBad] = useState<Pair | null>(null); // the wrong pair glowing red
  const isRight = ([es, en]: Pair) => ex.pairs.some((p) => p[0] === es && p[1] === en);
  const matched = tried.filter(isRight).map(([es]) => es);
  const finished = matched.length === ex.pairs.length;
  const clean = tried.every(isRight);

  useEffect(() => {
    if (finished && !done) {
      const t = setTimeout(() => onSubmit(clean), 1000);
      return () => clearTimeout(t);
    }
  }, [finished, clean, done, onSubmit]);

  const pick = (en: string) => {
    if (!left) return;
    const pair: Pair = [left, en];
    setLeft(null);
    onTry(pair);
    if (isRight(pair)) {
      sfx.right();
      setGood((g) => [...g, left]);
      setTimeout(() => setGood((g) => g.filter((x) => x !== left)), 600);
    } else {
      sfx.miss();
      setBad(pair);
      setTimeout(() => setBad((b) => (b === pair ? null : b)), 600);
    }
  };
  const base = "min-h-12 rounded-[14px] border-2 px-3 py-1 text-[17px] leading-tight font-bold transition-[opacity,scale,translate,color,background-color,border-color,box-shadow]";
  // Colour snaps in, then drains slowly: a right pair to grey, a wrong pair back to normal so it can be tried again.
  const glow = {
    good: "pointer-events-none scale-[1.03] border-success bg-success-soft text-success shadow-[4px_4px_0_var(--color-success)] duration-100",
    matched: "pointer-events-none border-line bg-surface-2 text-ink-muted opacity-60 shadow-[4px_4px_0_var(--color-line)] duration-500",
    selected: "border-primary bg-primary-soft shadow-[4px_4px_0_var(--color-primary)] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-primary)]",
    bad: "border-danger bg-danger-soft text-danger shadow-[4px_4px_0_var(--color-danger)] duration-100",
    idle: "border-line bg-surface shadow-[4px_4px_0_var(--color-line)] duration-500 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--color-line)] hover:duration-fast",
  };
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <Title>Match the pairs</Title>
          {!retry && <p className="mt-2 text-ink-muted">Tap a {meta.language} {ex.word ? "word" : "phrase"}, then its meaning.</p>}
        </div>
        <LiveCast kind={who} mood={mood} className="-mt-4 w-16 shrink-0" />
      </div>
      {/* Filled column by column, so a row keeps one height even when a phrase takes two lines. */}
      <div className="mt-5 grid grid-flow-col grid-cols-2 gap-x-3 gap-y-2.5" style={{ gridTemplateRows: `repeat(${ex.pairs.length}, auto)` }}>
        {ex.pairs.map(([es]) => (
          <button key={es} type="button" lang={meta.htmlLang} disabled={done || matched.includes(es)} onClick={() => { setLeft(es); speakAs(who, es); }} className={cx(base, glow[good.includes(es) ? "good" : matched.includes(es) ? "matched" : left === es ? "selected" : bad?.[0] === es ? "bad" : "idle"])}>{es}</button>
        ))}
        {ex.right.map((en) => {
          const has = (list: string[]) => list.some((l) => ex.pairs.find((p) => p[0] === l)?.[1] === en);
          const m = has(matched);
          return (
            <button key={en} type="button" disabled={done || m} onClick={() => pick(en)} className={cx(base, glow[has(good) ? "good" : m ? "matched" : bad?.[1] === en ? "bad" : "idle"])}>{en}</button>
          );
        })}
      </div>
    </div>
  );
}
