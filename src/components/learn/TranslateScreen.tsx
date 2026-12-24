"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Lesson } from "@/app/api/translate/route";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse, useCourseId } from "@/lib/courseStore";
import { addToReview, useSaved } from "@/lib/progressStore";
import { addEntry, clearHistory, removeEntry, toggleStar, useEntries, type Entry } from "@/lib/translateStore";
import { isTranslateLang, translateLangs, type TranslateLang } from "@/lib/translateLangs";
import { AppPage, AudioButtons } from "./ui";

/** A translation: `en` is what was typed, `es` what it became. Saved ones are always English into the course's language. */
type Done = { en: string; es: string; lesson?: Lesson; from?: TranslateLang; to?: TranslateLang };
/** One exchange in the chat: what was typed, then the reply or why there is none. */
type Turn = { id: number; en: string; from: TranslateLang; reply?: Done; error?: string };
const MAX = 300;
/** The translator is the page; the other two are looked things up in, and lead back to it. */
type View = "translate" | "phrasebook" | "history";
const PAGE = 4; // phrases or translations on a page, so a list never outgrows the window
/* The page is solid purple and flat; only the buttons stand on a chin. A deeper purple marks the picked tag. */
const chin = "shadow-[3px_3px_0_var(--chin)] transition-[translate,box-shadow] duration-fast enabled:hover:translate-x-[1.5px] enabled:hover:translate-y-[1.5px] enabled:hover:shadow-[1.5px_1.5px_0_var(--chin)] enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-none";
const tag = cx("rounded-md font-bold", chin);
const tagColor = (on: boolean) => (on ? "bg-[#2e1a6b] text-[#ffffff] [--chin:#0f0730]" : "bg-[#6a3fd8] text-[#ffffff] [--chin:#3f2196]");
/** Makes the audio and save buttons inside solid purple (on white), or solid white (on a purple box). */
const solid = "[--color-line:#2e1a6b] [&_button]:border-transparent [&_button]:bg-[#6a3fd8] [&_button]:text-[#ffffff]";
const onFill = "[--color-line:#2e1a6b] [&_button]:border-transparent [&_button]:bg-[#ffffff] [&_button]:text-[#4a24a6]";
/** A solid purple box, with data-theme="light": white text, white buttons, a deep purple main button. */
const purpleFill = { background: "#6a3fd8", color: "#ffffff", "--color-ink-muted": "#ffffff", "--color-primary": "#2e1a6b", "--ledge-primary": "#1c0f47", "--color-line": "#3f2196" } as CSSProperties;
const topLink = cx(tag, tagColor(false), "h-9 px-3 text-[14px]");
const tryThese = ["How much does this cost?", "A table for two, please", "Can you help me?"];

/** The padding and corners of a purple box. */
const box = "rounded-md p-5 short:p-4";
/** A white row or card inside a purple box. */
const card = "rounded-md bg-surface px-3 py-2 text-ink [--color-ink-muted:#5c5478]";
/** A card in a chat reply: solid purple, so give it data-theme="light" and purpleFill too. */
const replyCard = "rounded-md px-3 py-2";

/** A language drop-down. Its list opens upwards, as the input sits low on the page. */
function LangPicker({ label, value, onChange, align }: { label: string; value: TranslateLang; onChange: (l: TranslateLang) => void; align: "left-0" | "right-0" }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => { if (open) list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus(); }, [open]);
  const close = () => { setOpen(false); button.current?.focus(); };
  const choose = (id: TranslateLang) => { onChange(id); close(); };
  const keys = (e: React.KeyboardEvent) => {
    if (!open || !list.current) return;
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    const all = [...list.current.querySelectorAll<HTMLElement>('[role="option"]')];
    const at = all.indexOf(document.activeElement as HTMLElement);
    const to = e.key === "ArrowDown" || e.key === "ArrowRight" ? at + 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? at - 1 : e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    all[(to + all.length) % all.length].focus();
  };
  return (
    <div className="relative min-w-0" onKeyDown={keys} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button ref={button} type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className={cx(tag, tagColor(false), "flex h-11 w-40 items-center gap-2 pr-3 pl-4 text-left max-sm:w-full")}>
        <span className="min-w-0 flex-1 leading-none">
          <span className="block text-[11px] font-medium text-[#e4dbff]">{label}</span>
          <span className="block truncate text-[15px] leading-tight">{translateLangs[value].name}</span>
        </span>
        <Icon name="chevron" size={16} className={cx("shrink-0 transition-transform duration-fast", open ? "-rotate-90" : "rotate-90")} />
      </button>
      {open && (
        <ul ref={list} role="listbox" aria-label={`Translate ${label.toLowerCase()}`} className={cx("absolute bottom-full z-30 mb-2 grid w-[17rem] grid-cols-2 gap-1 rounded-md border-2 border-[#6a3fd8] bg-surface p-2", align)}>
          {(Object.keys(translateLangs) as TranslateLang[]).map((id) => (
            <li key={id} role="option" aria-selected={id === value} tabIndex={-1} onClick={() => choose(id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(id); } }}
              className={cx("flex h-10 cursor-pointer items-center justify-between gap-1 rounded-sm px-3 text-[15px] font-bold", id === value ? "bg-[#6a3fd8] text-[#ffffff]" : "text-ink hover:bg-[#e9e2ff] hover:text-[#2e1a6b] focus:bg-[#e9e2ff] focus:text-[#2e1a6b]")}>
              {translateLangs[id].name}
              {id === value && <Icon name="check" size={16} strokeWidth={2.75} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Something Pip says in the chat. */
const bubble = "w-fit max-w-full rounded-[20px] rounded-bl-sm bg-[#e9e2ff] px-4 py-2.5 text-[#2e1a6b]";

/** Back and Next under a list that's split into pages. */
function Pager({ page, pages, onPage }: { page: number; pages: number; onPage: (n: number) => void }) {
  if (pages < 2) return null;
  return (
    <div className="mt-3 flex items-center justify-between gap-3">
      <Button variant="secondary" disabled={page === 0} onClick={() => onPage(page - 1)}><Icon name="back" size={18} /> Back</Button>
      <span className="text-sm text-ink-muted">Page {page + 1} of {pages}</span>
      <Button variant="secondary" disabled={page >= pages - 1} onClick={() => onPage(page + 1)}>Next <Icon name="chevron" size={18} /></Button>
    </div>
  );
}

/** Type English, get Spanish, then keep and browse everything you've translated. */
/** Starts afresh when the learner switches course: what was open may not exist in the other one. */
export function TranslateScreen() {
  return <TranslateScreenFor key={useCourseId()} />;
}

function TranslateScreenFor() {
  const { phrasebook, meta } = useActiveCourse();
  const saved = useSaved();
  const entries = useEntries();
  const [view, setView] = useState<View>("translate");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [thread, setThread] = useState<Turn[]>([]);
  const turns = useRef(0);
  const last = useRef<HTMLLIElement>(null);
  const course: TranslateLang = isTranslateLang(meta.htmlLang) ? meta.htmlLang : "es";
  const [[from, to], setPair] = useState<[TranslateLang, TranslateLang]>(["en", course]);
  // Picking the language that's on the other side swaps the two.
  const pick = (side: "from" | "to", lang: TranslateLang) =>
    setPair(([a, b]) => (side === "from" ? [lang, lang === b ? a : b] : [lang === a ? b : a, lang]));
  const [cat, setCat] = useState(phrasebook[0].id);
  const [open, setOpen] = useState<string | null>(null);
  const [onlyStars, setOnlyStars] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [page, setPage] = useState(0);

  // Bring the newest question to the top, so its answer reads downwards from there.
  useEffect(() => { last.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, [thread]);

  const translate = async (said: string) => {
    const en = said.trim();
    if (!en || busy) return;
    const id = ++turns.current;
    const answer = (to: Partial<Turn>) => setThread((all) => all.map((t) => (t.id === id ? { ...t, ...to } : t)));
    setBusy(true);
    setText("");
    setThread((all) => [...all, { id, en, from }]);
    try {
      const res = await fetch("/api/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: en, course: meta.id, from, to }) });
      const body = (await res.json()) as { spanish?: string; lesson?: Lesson; error?: string; message?: string };
      if (!res.ok || !body.spanish) {
        answer({ error: body.message ?? body.error ?? "Something went wrong. Try again." });
        setText((now) => now || en); // hand the words back, to send again
      } else {
        const d = { en, es: body.spanish, lesson: body.lesson };
        answer({ reply: { ...d, from, to } });
        if (from === "en" && to === course) addEntry(d); // the list and the practice are for the course's language
      }
    } catch {
      answer({ error: "Couldn’t reach the translator. Check your connection." });
      setText((now) => now || en);
    } finally {
      setBusy(false);
    }
  };

  const stars = entries.filter((x) => x.star);
  const shownEntries = onlyStars ? stars : entries;
  const category = phrasebook.find((c) => c.id === cat) ?? phrasebook[0];
  const listed = view === "phrasebook" ? category.phrases.length : shownEntries.length;
  const pages = Math.max(1, Math.ceil(listed / PAGE));
  const at = Math.min(page, pages - 1); // deleting can leave the page past the end
  const slice = <T,>(list: T[]) => list.slice(at * PAGE, (at + 1) * PAGE);
  const go = (to: View) => { setView(to); setPage(0); setOpen(null); };
  const reading = view === "history" ? shownEntries.find((x) => x.en === open) : undefined;

  const composer = (
    <div className="w-full">
    <div className="mb-3 flex items-center justify-center gap-3">
      <LangPicker label="From" align="left-0" value={from} onChange={(l) => pick("from", l)} />
      <button type="button" aria-label="Swap languages" title="Swap languages" onClick={() => setPair(([a, b]) => [b, a])} className="grid size-11 shrink-0 place-items-center rounded-full text-[#6a3fd8] hover:bg-[#e9e2ff]"><Icon name="arrowRight" size={22} /></button>
      <LangPicker label="To" align="right-0" value={to} onChange={(l) => pick("to", l)} />
    </div>
    <form onSubmit={(e) => { e.preventDefault(); void translate(text); }} className="flex w-full items-end gap-2 rounded-[28px] border-2 border-[#6a3fd8] bg-surface py-2 pr-2 pl-5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#6a3fd8]">
      <textarea
        aria-label={translateLangs[from].name}
        lang={from}
        value={text}
        rows={1}
        maxLength={MAX}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
        placeholder={`Type something in ${translateLangs[from].name}`}
        className="max-h-32 min-h-11 min-w-0 flex-1 resize-none bg-transparent py-2 text-lg outline-none field-sizing-content placeholder:text-ink-muted"
      />
      {text.length > MAX - 50 && <span className="self-center text-sm text-ink-muted">{text.length}/{MAX}</span>}
      <button type="submit" aria-label="Translate" disabled={busy || !text.trim()} className={cx(chin, "grid size-11 shrink-0 place-items-center rounded-full bg-[#6a3fd8] text-[#ffffff] [--chin:#3f2196] disabled:bg-[#a68be8] disabled:[--chin:#8266cf]")}><Icon name="arrowRight" size={22} className="-rotate-90" /></button>
    </form>
    </div>
  );
  const fineprint = <p className="mt-1 text-center text-xs text-ink-muted">Translations come from an AI and can be wrong. Check anything important.</p>;

  return (
    <AppPage current="translate" wide fit>
      {/* Laid out as a chat, at least one window tall: tags on top, the conversation, and the input held at the bottom. */}
      <div className="mx-auto flex min-h-[70dvh] max-w-[760px] flex-col gap-4 [&_.border-line]:border-transparent lg:min-h-[calc(100dvh-2rem)] lg:short:min-h-[calc(100dvh-1rem)]">
      <h1 className="sr-only">Translate</h1>
      <div className="top-0 z-10 flex flex-wrap items-center gap-2 bg-bg py-2 lg:sticky">
        {view !== "translate" ? (
          <button type="button" onClick={() => (reading ? setOpen(null) : go("translate"))} className={cx(topLink, "inline-flex items-center gap-1.5")}><Icon name="back" size={16} /> Back</button>
        ) : (
          <>
            {thread.length > 0 && <Button variant="ghost" disabled={busy} className={cx(chin, "bg-[#e9e2ff]! text-[#4a24a6]! [--chin:#a68be8]")} onClick={() => { setThread([]); setText(""); }}><Icon name="plus" size={18} /> New chat</Button>}
            <div className="ml-auto flex gap-2">
              <button type="button" onClick={() => go("phrasebook")} className={topLink}>Phrasebook</button>
              <button type="button" onClick={() => go("history")} className={topLink}>History{entries.length > 0 ? ` (${entries.length})` : ""}</button>
            </div>
          </>
        )}
      </div>

      {view === "translate" && (thread.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5">
          <Image src="/cast/pip-talk.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized className="h-20 w-auto select-none sm:h-36 sm:short:h-28" />
          <h2 className="text-center font-display text-3xl text-balance">What do you want to translate?</h2>
          {composer}
          {from === "en" && <div className="flex flex-wrap justify-center gap-1.5">{tryThese.map((t) => <button key={t} type="button" onClick={() => { void translate(t); }} className="rounded-[100px] bg-[#e9e2ff] px-3 py-1 text-[13px] font-normal text-[#4a24a6] hover:bg-[#ddd3ff]">{t}</button>)}</div>}
          {fineprint}
        </div>
      ) : (
        <>
          <ol className="flex flex-1 flex-col gap-8" aria-live="polite">
            {thread.map((t, k) => (
              <li key={t.id} ref={k === thread.length - 1 ? last : undefined} className="grid scroll-mt-20 gap-4">
                <p className="ml-auto max-w-[80%] rounded-[20px] rounded-br-sm bg-[#6a3fd8] px-4 py-2.5 text-lg break-words whitespace-pre-wrap text-[#ffffff]" lang={t.from}>{t.en}</p>
                <div className="flex items-start gap-3">
                  <Image src="/cast/pip-happy.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized className="size-11 shrink-0 object-contain select-none" />
                  <div className="min-w-0 flex-1">
                    {t.reply ? <Result r={t.reply} saved={saved.cards} inChat />
                      : t.error ? <p role="alert" className={bubble}>{t.error}</p>
                      : <p className={cx(bubble, "animate-pulse")}>Translating…</p>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {/* Above the phone's tab bar; at the window's foot on a computer. */}
          <div className="sticky bottom-[calc(6.1rem+env(safe-area-inset-bottom))] z-10 bg-bg pt-2 lg:bottom-0 lg:pb-2">
            {composer}
            {fineprint}
          </div>
        </>
      ))}

      {view === "phrasebook" && (
        <section data-theme="light" className={box} style={purpleFill}>
          <div role="radiogroup" aria-label="Category" className="flex flex-wrap gap-2">{phrasebook.map((c) => <button key={c.id} type="button" role="radio" aria-checked={cat === c.id} onClick={() => { setCat(c.id); setPage(0); }} className={cx(tag, "h-9 px-3 text-[15px]", cat === c.id ? "bg-[#2e1a6b] text-[#ffffff] [--chin:#0f0730]" : "bg-surface text-ink [--chin:#3f2196]")}>{c.title}</button>)}</div>
          <div className="mt-3 flex items-center justify-between gap-3"><h2 className="font-display text-xl">{category.title}</h2><Button variant="secondary" onClick={() => category.phrases.forEach((x) => addToReview({ es: x.es, en: x.en }))}>Save all to review</Button></div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {slice(category.phrases).map((x) => (
              <li key={x.es} className={cx(card, "flex flex-col justify-between gap-2")}>
                <span><span lang={meta.htmlLang} className="block text-lg font-bold">{x.es}</span><span className="block text-sm text-ink-muted">{x.en}{x.note ? ` · ${x.note}` : ""}</span></span>
                <span className={cx(solid, "flex flex-wrap items-center gap-2 pb-1")}><AudioButtons text={x.es} /><SaveButton es={x.es} en={x.en} saved={saved.cards} /></span>
              </li>
            ))}
          </ul>
          <Pager page={at} pages={pages} onPage={setPage} />
        </section>
      )}

      {view === "history" && (reading ? (
        <div>
          <Result r={reading} saved={saved.cards} />
          {fineprint}
        </div>
      ) : (
        <section data-theme="light" className={box} style={purpleFill} aria-labelledby="hist">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="hist" className="font-display text-xl">Your translations</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-pressed={onlyStars} onClick={() => { setOnlyStars(!onlyStars); setPage(0); }} className={cx(tag, "h-9 px-3 text-[15px]", onlyStars ? "bg-[#2e1a6b] text-[#ffffff] [--chin:#0f0730]" : "bg-surface text-ink [--chin:#3f2196]")}>★ Starred ({stars.length})</button>
              {entries.length > stars.length && (confirmClear ? <><Button variant="ghost" size="md" onClick={() => setConfirmClear(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { clearHistory(); setConfirmClear(false); }}>Clear unstarred</Button></> : <button type="button" onClick={() => setConfirmClear(true)} className="text-sm font-bold text-ink-muted underline">Clear</button>)}
            </div>
          </div>
          {shownEntries.length === 0 ? <p className="mt-3 text-ink-muted">{onlyStars ? "Star a translation to keep it here." : "Nothing yet. Translate something and it will be saved here, even after you close the page."}</p> : (
            <ul className="mt-3 grid gap-2">
              {slice(shownEntries).map((x: Entry) => (
                <li key={x.en} className={cx(card, "flex flex-wrap items-center justify-between gap-3")}>
                  <button type="button" onClick={() => setOpen(x.en)} className="min-w-0 flex-1 text-left"><span lang={meta.htmlLang} className="block truncate text-lg font-bold">{x.es}</span><span className="block truncate text-sm text-ink-muted">{x.en}</span></button>
                  <span className="flex items-center gap-2 pb-1"><AudioButtons text={x.es} icons className={solid} />
                    <button type="button" aria-label={x.star ? "Remove star" : "Star"} aria-pressed={x.star} onClick={() => toggleStar(x.en)} className={cx("grid size-10 place-items-center rounded-full text-xl", x.star ? "text-[#6a3fd8]" : "text-ink-muted hover:bg-surface-2")}>{x.star ? "★" : "☆"}</button>
                    <button type="button" aria-label="Delete" onClick={() => removeEntry(x.en)} className="grid size-10 place-items-center rounded-full text-ink-muted hover:bg-surface-2">✕</button></span>
                </li>
              ))}
            </ul>
          )}
          <Pager page={at} pages={pages} onPage={setPage} />
        </section>
      ))}
      </div>
    </AppPage>
  );
}

type Cards = Record<string, unknown>;
type Part = "ways" | "words" | "verbs";

function SaveButton({ es, en, label = "Save", saved }: { es: string; en: string; label?: string; saved: Cards }) {
  return saved[es]
    ? <span className="inline-flex items-center gap-1.5 rounded-md bg-success-soft px-3 py-1 text-success"><Icon name="check" size={16} strokeWidth={2.75} /> Saved</span>
    : <Button variant="soft" size="md" onClick={() => addToReview({ es, en })}><Icon name="plus" size={16} /> {label}</Button>;
}

/**
 * One translation. The phrase stays on top; what it also teaches (other ways to say it, key words, verbs) sits
 * behind small tags, one at a time, so a reply stays short.
 */
function Result({ r, saved, inChat }: { r: Done; saved: Cards; /** In the chat the English is already above. */ inChat?: boolean }) {
  const { meta } = useActiveCourse();
  const lang = r.to ?? meta.htmlLang;
  // Only the course's language has a character's voice, and only English into it can go to review.
  const locale = r.to && r.to !== meta.htmlLang ? translateLangs[r.to].locale : undefined;
  const keep = !r.to || (r.from === "en" && r.to === meta.htmlLang);
  const l = r.lesson;
  const [form, setForm] = useState<"informal" | "formal">("informal");
  const [part, setPart] = useState<Part | null>(null);
  const main = l?.informal && l.formal ? l[form] ?? r.es : r.es;
  const parts: { id: Part; label: string }[] = [];
  if (l?.alternatives.length) parts.push({ id: "ways", label: "Other ways" });
  if (l?.words.length) parts.push({ id: "words", label: "Words" });
  if (l?.verbs.length) parts.push({ id: "verbs", label: "Verbs" });
  const open = part ?? parts[0]?.id;
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-2">
      {!inChat && <p className="text-ink-muted">{r.en}</p>}
      {l?.informal && l.formal && (
        <div role="radiogroup" aria-label="Who are you talking to?" className="inline-flex gap-1">
          {([["informal", `Friend (${meta.teach.informal})`], ["formal", `Polite (${meta.teach.formal})`]] as const).map(([v, label]) => (
            <button key={v} type="button" role="radio" aria-checked={form === v} onClick={() => setForm(v)} className={cx(tag, tagColor(form === v), "h-9 px-3 text-[14px]")}>{label}</button>
          ))}
        </div>
      )}
      </div>
      <p lang={lang} className="mt-2 font-display text-3xl text-balance">{main}</p>
      <div className={cx(solid, "mt-3 flex flex-wrap items-center gap-3")}>
        <AudioButtons text={main} locale={locale} />
        {keep && <SaveButton saved={saved} es={main} en={r.en} label="Save to review" />}
      </div>

      {parts.length > 0 && l && (
        <>
          <div role="tablist" aria-label="More about this phrase" className="mt-4 flex flex-wrap gap-2">
            {parts.map((x) => <button key={x.id} type="button" role="tab" aria-selected={open === x.id} onClick={() => setPart(x.id)} className={cx(tag, tagColor(open === x.id), "h-9 px-3 text-[15px]")}>{x.label}</button>)}
          </div>
          <div role="tabpanel" className="mt-3">
            {open === "ways" && (
              <ul className="grid gap-2">
                {l.alternatives.map((alt) => (
                  <li key={alt.es} data-theme="light" style={purpleFill} className={cx(replyCard, "flex flex-wrap items-center justify-between gap-2")}>
                    <span className="min-w-0"><span lang={lang} className="block font-bold">{alt.es}</span>{alt.note && <span className="block text-sm text-ink-muted">{alt.note}</span>}</span>
                    <span className={cx(onFill, "flex items-center gap-2 pb-1")}><AudioButtons text={alt.es} icons locale={locale} />{keep && <SaveButton saved={saved} es={alt.es} en={r.en} />}</span>
                  </li>
                ))}
              </ul>
            )}
            {open === "words" && (
              <ul className="grid gap-2 sm:grid-cols-2">
                {l.words.map((w) => (
                  <li key={w.es} data-theme="light" style={purpleFill} className={cx(replyCard, "flex items-center justify-between gap-2 py-1")}>
                    <span className="min-w-0"><span lang={lang} className="font-bold">{w.es}</span> <span className="text-sm text-ink-muted">{w.en}</span></span>
                    {!keep ? null : saved[w.es]
                      ? <span className="text-success"><Icon name="check" size={18} strokeWidth={2.75} /><span className="sr-only">Saved</span></span>
                      : <button type="button" aria-label={`Save ${w.es}`} onClick={() => addToReview({ es: w.es, en: `${w.en} · “${r.en}”` })} className={cx(chin, "grid size-9 shrink-0 place-items-center rounded-md bg-[#ffffff] text-[#4a24a6] [--chin:#2e1a6b]")}><Icon name="plus" size={16} /></button>}
                  </li>
                ))}
              </ul>
            )}
            {open === "verbs" && (
              <table data-theme="light" style={purpleFill} className={cx(replyCard, "w-full border-separate border-spacing-x-3 text-left text-sm")}>
                <caption className="sr-only">Present tense</caption>
                <thead>
                  <tr>
                    <th scope="col" className="font-normal text-ink-muted">Present</th>
                    {l.verbs.map((v) => <th key={v.infinitive} scope="col"><span lang={lang}>{v.infinitive}</span> <span className="font-normal text-ink-muted">· {v.en}</span></th>)}
                  </tr>
                </thead>
                <tbody>
                  {(["yo", "tu", "el", "nosotros", "vosotros", "ellos"] as const).map((k, n) => (
                    <tr key={k}>
                      <th scope="row" className="font-normal text-ink-muted">{meta.teach.persons[n]}</th>
                      {l.verbs.map((v) => <td key={v.infinitive} lang={lang} className="font-bold">{v.present[k]}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {l?.latam && <p className={cx(bubble, "mt-3")}>In {meta.teach.otherVariety} you’d say: <b lang={lang}>{l.latam}</b></p>}
      {l?.tip && <p className={cx(bubble, "mt-3")}><b>Good to know:</b> {l.tip}</p>}
    </section>
  );
}
