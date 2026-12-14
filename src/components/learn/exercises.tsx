"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import type { Ex } from "@/lib/mock/course";
import { norm, speak } from "@/lib/speak";
import { AudioButtons } from "./ui";

type Props<T extends Ex> = { ex: T; done: boolean; onSubmit: (ok: boolean) => void };

const opt = "flex min-h-16 w-full items-center gap-3 rounded-[18px] border-2 px-4 text-left text-xl font-bold shadow-[0_4px_0_var(--color-line)] transition-[transform,box-shadow,background-color] duration-fast active:translate-y-[3px] active:shadow-none";

function Options({ options, answer, done, onSubmit, lang }: { options: string[]; answer: string; done: boolean; onSubmit: (ok: boolean) => void; lang?: string }) {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <>
      <div role="radiogroup" className="mt-6 grid gap-3">
        {options.map((o) => {
          const right = done && o === answer;
          const wrong = done && sel === o && o !== answer;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={sel === o}
              lang={lang}
              disabled={done}
              onClick={() => setSel(o)}
              className={cx(opt, sel === o ? "border-primary bg-primary text-on-primary shadow-[0_4px_0_#7559d6]" : "border-line bg-surface hover:bg-surface-2", right && "border-success bg-success-soft", wrong && "border-danger bg-danger-soft")}
            >
              {o}
              {right && <Icon name="check" size={20} className="ml-auto text-success" strokeWidth={2.75} />}
            </button>
          );
        })}
      </div>
      {!done && <CheckButton disabled={!sel} onClick={() => onSubmit(sel === answer)} />}
    </>
  );
}

export type CheckReg = { disabled: boolean; run: () => void } | null;
/** The lesson's bottom bar owns the Check/Continue button; exercises just say whether they're ready. */
export const CheckCtx = createContext<(r: CheckReg) => void>(() => {});

export function CheckButton({ disabled, onClick }: { disabled?: boolean; onClick: () => void }) {
  const register = useContext(CheckCtx);
  const fn = useRef(onClick);
  fn.current = onClick;
  useEffect(() => {
    register({ disabled: !!disabled, run: () => fn.current() });
    return () => register(null);
  }, [disabled, register]);
  return null;
}

const Title = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-3xl text-balance">{children}</h2>;

export function Choose({ ex, done, onSubmit }: Props<Extract<Ex, { t: "choose" }>>) {
  return (
    <div>
      <Title>Choose the translation</Title>
      <p lang="es" className="mt-4 flex flex-wrap items-center gap-3 text-2xl text-accent-ink">
        {ex.prompt} <AudioButtons text={ex.prompt} />
      </p>
      <Options options={ex.options} answer={ex.answer} done={done} onSubmit={onSubmit} />
    </div>
  );
}

export function Listen({ ex, done, onSubmit }: Props<Extract<Ex, { t: "listen" }>>) {
  return (
    <div>
      <Title>Listen and choose what you heard</Title>
      <div className="mt-5"><AudioButtons text={ex.audio} /></div>
      <Options options={ex.options} answer={ex.answer} done={done} onSubmit={onSubmit} lang="es" />
    </div>
  );
}

export function Gap({ ex, done, onSubmit }: Props<Extract<Ex, { t: "gap" }>>) {
  const [sel, setSel] = useState<string | null>(null);
  return (
    <div>
      <Title>Fill the gap</Title>
      <p className="mt-3 text-ink-muted">{ex.en}</p>
      <p lang="es" className="mt-5 text-3xl">
        {ex.before}{" "}
        <span key={sel ?? "none"} className={cx("inline-block min-w-28 border-b-2 px-2 text-center", sel && "animate-snap", sel ? "border-primary text-accent-ink" : "border-control text-transparent")}>{sel ?? "____"}</span>
        {ex.after}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {ex.options.map((o) => (
          <button key={o} type="button" lang="es" disabled={done} onClick={() => setSel(o)} className={cx("h-12 rounded-[14px] border-2 px-6 text-lg font-bold shadow-[0_3px_0_var(--color-line)]", sel === o ? "border-primary bg-primary text-on-primary shadow-[0_4px_0_#7559d6]" : "border-line bg-surface hover:bg-surface-2")}>
            {o}
          </button>
        ))}
      </div>
      {!done && <CheckButton disabled={!sel} onClick={() => onSubmit(sel === ex.answer)} />}
    </div>
  );
}

export function Build({ ex, done, onSubmit }: Props<Extract<Ex, { t: "build" }>>) {
  const tiles = [...ex.words].map((w, i) => ({ w, i })).sort((a, b) => ((a.i * 7 + 3) % 5) - ((b.i * 7 + 3) % 5));
  const [picked, setPicked] = useState<number[]>([]);
  const built = picked.map((i) => ex.words[i]);
  return (
    <div>
      <Title>Build the sentence</Title>
      <p className="mt-3 text-xl text-ink-muted">{ex.en}</p>
      <div lang="es" className="mt-5 flex min-h-16 flex-wrap items-center gap-2 border-y border-line py-3" aria-live="polite">
        {picked.length === 0 && <span className="text-ink-muted">Tap the words in order</span>}
        {picked.map((i) => (
          <button key={i} type="button" disabled={done} onClick={() => setPicked(picked.filter((p) => p !== i))} className="animate-snap h-12 rounded-[14px] border-2 border-line bg-surface px-4 text-lg font-bold shadow-[0_3px_0_var(--color-line)]">{ex.words[i]}</button>
        ))}
      </div>
      <div lang="es" className="mt-5 flex flex-wrap gap-2">
        {tiles.map(({ w, i }) => (
          <button key={i} type="button" disabled={done || picked.includes(i)} onClick={() => setPicked([...picked, i])} className="h-12 rounded-[14px] border-2 border-line bg-surface px-4 text-lg font-bold shadow-[0_3px_0_var(--color-line)] disabled:opacity-30 disabled:shadow-none">{w}</button>
        ))}
      </div>
      {!done && <CheckButton disabled={picked.length !== ex.words.length} onClick={() => onSubmit(built.join(" ") === ex.words.join(" "))} />}
    </div>
  );
}

export function Type({ ex, done, onSubmit }: Props<Extract<Ex, { t: "type" }>>) {
  const [v, setV] = useState("");
  return (
    <div>
      <Title>Listen and type it</Title>
      <div className="mt-5"><AudioButtons text={ex.audio} /></div>
      <input
        lang="es"
        value={v}
        disabled={done}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && v && !done && onSubmit(norm(v) === norm(ex.audio))}
        aria-label="Type what you heard"
        placeholder="Type what you hear"
        autoComplete="off"
        className="mt-6 h-14 w-full rounded-2xl border border-control bg-surface px-4 text-xl outline-none focus:border-primary"
      />
      {!done && <CheckButton disabled={!v.trim()} onClick={() => onSubmit(norm(v) === norm(ex.audio))} />}
    </div>
  );
}

export function Match({ ex, done, onSubmit }: Props<Extract<Ex, { t: "match" }>>) {
  const right = [...ex.pairs].map((p) => p[1]).sort((a, b) => ((a.length * 3) % 7) - ((b.length * 3) % 7) || a.localeCompare(b));
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [flash, setFlash] = useState<string | null>(null);
  const [misses, setMisses] = useState(0);

  useEffect(() => {
    if (matched.length === ex.pairs.length && !done) {
      const t = setTimeout(() => onSubmit(misses === 0), 500);
      return () => clearTimeout(t);
    }
  }, [matched, misses, done, ex.pairs.length, onSubmit]);

  const pick = (en: string) => {
    if (!left) return;
    const ok = ex.pairs.find((p) => p[0] === left)?.[1] === en;
    if (ok) { setMatched([...matched, left]); setLeft(null); } else { setMisses(misses + 1); setFlash(en); setTimeout(() => setFlash(null), 600); }
  };
  const base = "min-h-16 rounded-[18px] border-2 px-4 text-lg font-bold shadow-[0_4px_0_var(--color-line)] transition-[opacity,transform,background-color] duration-slow";
  return (
    <div>
      <Title>Match the pairs</Title>
      <p className="mt-3 text-ink-muted">Tap a Spanish phrase, then its meaning.</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="grid gap-3">
          {ex.pairs.map(([es]) => (
            <button key={es} type="button" lang="es" disabled={matched.includes(es)} onClick={() => { setLeft(es); speak(es); }} className={cx(base, matched.includes(es) ? "pointer-events-none scale-95 border-success bg-success-soft opacity-0" : left === es ? "border-primary bg-primary-soft" : "border-line bg-surface hover:bg-surface-2")}>{es}</button>
          ))}
        </div>
        <div className="grid gap-3">
          {right.map((en) => {
            const m = matched.some((l) => ex.pairs.find((p) => p[0] === l)?.[1] === en);
            return (
              <button key={en} type="button" disabled={m} onClick={() => pick(en)} className={cx(base, m ? "pointer-events-none scale-95 border-success bg-success-soft opacity-0" : flash === en ? "border-danger bg-danger-soft" : "border-line bg-surface hover:bg-surface-2")}>{en}</button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function answerOf(ex: Ex): string {
  switch (ex.t) {
    case "choose": case "listen": case "gap": return ex.answer;
    case "build": return ex.words.join(" ");
    case "type": return ex.audio;
    case "match": return "all five pairs";
  }
}
