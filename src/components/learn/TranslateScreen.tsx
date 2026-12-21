"use client";

import { useState } from "react";
import type { Lesson } from "@/app/api/translate/route";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { listenMessage, scoreSpeech, useCanListen, useListen, type Score } from "@/lib/listen";
import { useActiveCourse, useCourseId } from "@/lib/courseStore";
import { addToReview, useSaved } from "@/lib/progressStore";
import { addEntry, clearHistory, removeEntry, toggleStar, useEntries, type Entry } from "@/lib/translateStore";
import { AppPage, AudioButtons, Banner, panel } from "./ui";

type Done = { en: string; es: string; lesson?: Lesson };
const MAX = 300;
type Tab = "translate" | "phrasebook" | "history" | "practice";
const tabs: { id: Tab; label: string }[] = [{ id: "translate", label: "Translate" }, { id: "phrasebook", label: "Phrasebook" }, { id: "history", label: "My translations" }, { id: "practice", label: "Practise" }];
const tabPill = (on: boolean) => cx("h-11 rounded-full border-2 px-5 font-bold transition-colors", on ? "border-primary bg-primary text-on-primary" : "border-line bg-surface text-ink-muted hover:bg-surface-2 hover:text-ink");
const tryThese = ["Where can I buy a train ticket?", "I’d like a table for two", "How much does this cost?", "I don’t eat meat", "Can you help me, please?", "What time does the museum open?"];

/** Practise saying your own translations (or the phrasebook) out loud. */
function Practice({ pool }: { pool: { en: string; es: string }[] }) {
  const { meta } = useActiveCourse();
  const can = useCanListen();
  const { listen, listening } = useListen();
  const [i, setI] = useState(0);
  const [res, setRes] = useState<Score | null>(null);
  const [shown, setShown] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [good, setGood] = useState(0);
  const cur = pool[i];
  if (pool.length === 0) return <section className={cx(panel, "mt-6")}><p className="text-ink-muted">Translate something or star a translation first, then come back to say it out loud.</p></section>;
  if (!cur) return (
    <section className={cx(panel, "mt-6 text-center")}>
      <h2 className="font-display text-3xl">{good} of {pool.length} sounded right</h2>
      <p className="mt-1 text-ink-muted">The mic check is lenient. Use Hear it to compare.</p>
      <Button size="lg" className="mt-4" onClick={() => { setI(0); setGood(0); setRes(null); setShown(false); }}>Go again</Button>
    </section>
  );
  const judge = (alts: string[]) => { const sc = scoreSpeech(cur.es, alts); setRes(sc); setShown(true); if (sc.score >= 70) setGood((n) => n + 1); };
  const go = async () => { setErr(null); const r = await listen(); if (!r.ok) { setErr(listenMessage[r.reason]); return; } judge(r.alternatives); };
  const next = () => { setI(i + 1); setRes(null); setShown(false); setTyped(""); setErr(null); };
  return (
    <section className={cx(panel, "mt-6")} aria-live="polite">
      <p className="text-sm text-ink-muted">{i + 1} of {pool.length} · say it in {meta.language}</p>
      <p className="mt-2 font-display text-3xl">{cur.en}</p>
      {can ? (
        <Button size="xl" className="mt-4" onClick={() => { void go(); }} disabled={listening}><Icon name="mic" size={20} /> {listening ? "Listening…" : "Say it"}</Button>
      ) : (
        <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (typed.trim()) judge([typed.trim()]); }}>
          <input lang={meta.htmlLang} value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={`Type it in ${meta.language}`} className="h-12 min-w-0 flex-1 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
          <Button type="submit" size="lg">Check</Button>
        </form>
      )}
      {err && <p className="mt-2 text-ink-muted">{err}</p>}
      {res && <p className="mt-3 text-lg">{res.words.map((w, k) => <span key={k} lang={meta.htmlLang} className={cx("mr-1.5", w.heard ? "text-success" : "text-warning underline")}>{w.word}</span>)}<strong>{res.score}%</strong></p>}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!shown && <Button variant="ghost" size="md" onClick={() => setShown(true)}>Show the answer</Button>}
        {shown && <><span lang={meta.htmlLang} className="font-display text-2xl text-accent-ink">{cur.es}</span><AudioButtons text={cur.es} /></>}
      </div>
      {shown && <div className="mt-4 flex justify-end"><Button size="lg" onClick={next}>{i + 1 >= pool.length ? "Finish" : "Next"}</Button></div>}
    </section>
  );
}

/** Type English, get Spanish, then keep, browse and practise everything you've translated. */
/** Starts afresh when the learner switches course: what was open may not exist in the other one. */
export function TranslateScreen() {
  return <TranslateScreenFor key={useCourseId()} />;
}

function TranslateScreenFor() {
  const { phrasebook, meta } = useActiveCourse();
  const saved = useSaved();
  const entries = useEntries();
  const [tab, setTab] = useState<Tab>("translate");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latest, setLatest] = useState<Done | null>(null);
  const [cat, setCat] = useState(phrasebook[0].id);
  const [open, setOpen] = useState<string | null>(null);
  const [onlyStars, setOnlyStars] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const translate = async (e: React.FormEvent, override?: string) => {
    e.preventDefault();
    const en = (override ?? text).trim();
    if (!en || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: en, course: meta.id }) });
      const body = (await res.json()) as { spanish?: string; lesson?: Lesson; error?: string; message?: string };
      if (!res.ok || !body.spanish) setError(body.message ?? body.error ?? "Something went wrong. Try again.");
      else { const d = { en, es: body.spanish, lesson: body.lesson }; setLatest(d); addEntry(d); }
    } catch {
      setError("Couldn’t reach the translator. Check your connection.");
    } finally {
      setBusy(false);
    }
  };

  const stars = entries.filter((x) => x.star);
  const shownEntries = onlyStars ? stars : entries;
  const category = phrasebook.find((c) => c.id === cat) ?? phrasebook[0];
  const pool = (stars.length >= 3 ? stars : entries).slice(0, 8).map((x) => ({ en: x.en, es: x.es }));
  const practicePool = pool.length ? pool : phrasebook[0].phrases.slice(0, 6).map((x) => ({ en: x.en, es: x.es }));

  return (
    <AppPage current="translate" wide>
      <Banner title="Translate" kind="pip" mood="talk" pose="wave" note={`Type something in English and see how to say it in ${meta.language}, with other ways to say it, key words and verbs. Keep your translations, browse the phrasebook, and practise saying them.`} />
      <div role="tablist" aria-label="Translator" className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} type="button" onClick={() => setTab(t.id)} className={tabPill(tab === t.id)}>{t.label}{t.id === "history" && entries.length > 0 ? ` (${entries.length})` : ""}</button>)}
      </div>

      {tab === "translate" && (
        <>
          <form onSubmit={(e) => { void translate(e); }} className={cx(panel, "mt-6")}>
            <label htmlFor="en" className="font-display text-xl">English</label>
            <textarea
              id="en"
              value={text}
              maxLength={MAX}
              rows={3}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }}
              placeholder="Where can I buy a train ticket?"
              className="mt-2 w-full resize-none rounded-2xl border border-control bg-surface px-4 py-3 text-xl outline-none focus:border-primary"
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <span className="text-sm text-ink-muted">{text.length}/{MAX}</span>
              <Button type="submit" size="xl" disabled={busy || !text.trim()}>{busy ? "Translating…" : "Translate"}</Button>
            </div>
            {error && <p role="alert" className="mt-3 rounded-xl bg-danger-soft px-4 py-2.5 text-danger">{error}</p>}
          </form>
          {!latest && (
            <section className="mt-5" aria-labelledby="try">
              <h2 id="try" className="text-[13px] uppercase tracking-[0.1em] text-ink-muted">Try one of these</h2>
              <div className="mt-2 flex flex-wrap gap-2">{tryThese.map((t) => <button key={t} type="button" onClick={(e) => { setText(t); void translate(e as unknown as React.FormEvent, t); }} className="rounded-full border-2 border-line bg-surface px-4 py-2 hover:bg-primary-soft">{t}</button>)}</div>
              <p className="mt-4 text-ink-muted">No internet or no translator? The <button type="button" onClick={() => setTab("phrasebook")} className="font-bold text-accent-ink underline">Phrasebook</button> has the phrases travellers need most.</p>
            </section>
          )}
          {latest && <Result r={latest} big saved={saved.cards} />}
        </>
      )}

      {tab === "phrasebook" && (
        <>
          <div role="radiogroup" aria-label="Category" className="mt-6 flex flex-wrap gap-2">{phrasebook.map((c) => <button key={c.id} type="button" role="radio" aria-checked={cat === c.id} onClick={() => setCat(c.id)} className={cx(tabPill(cat === c.id), "h-10 text-[15px]")}>{c.title}</button>)}</div>
          <section className={cx(panel, "mt-4")}>
            <div className="flex items-center justify-between gap-3"><h2 className="font-display text-2xl">{category.title}</h2><Button variant="secondary" size="md" onClick={() => category.phrases.forEach((x) => addToReview({ es: x.es, en: x.en }))}>Save all to review</Button></div>
            <ul className="mt-4 grid gap-2">
              {category.phrases.map((x) => (
                <li key={x.es} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                  <span><span lang={meta.htmlLang} className="block text-xl text-accent-ink">{x.es}</span><span className="block text-ink-muted">{x.en}</span>{x.note && <span className="block text-sm text-ink-muted">{x.note}</span>}</span>
                  <span className="flex items-center gap-2"><AudioButtons text={x.es} />{saved.cards[x.es] ? <span className="inline-flex items-center gap-1.5 text-success"><Icon name="check" size={16} strokeWidth={2.75} /> Saved</span> : <Button variant="soft" size="md" onClick={() => addToReview({ es: x.es, en: x.en })}><Icon name="plus" size={16} /> Save</Button>}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {tab === "history" && (
        <section className="mt-6" aria-labelledby="hist">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="hist" className="font-display text-2xl">Your translations</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-pressed={onlyStars} onClick={() => setOnlyStars(!onlyStars)} className={cx(tabPill(onlyStars), "h-10 text-[15px]")}>★ Starred ({stars.length})</button>
              {entries.length > stars.length && (confirmClear ? <><Button variant="ghost" size="md" onClick={() => setConfirmClear(false)}>Cancel</Button><Button variant="danger" size="md" onClick={() => { clearHistory(); setConfirmClear(false); }}>Clear unstarred</Button></> : <button type="button" onClick={() => setConfirmClear(true)} className="text-sm font-bold text-ink-muted underline">Clear</button>)}
            </div>
          </div>
          {shownEntries.length === 0 ? <p className="mt-4 text-ink-muted">{onlyStars ? "Star a translation to keep it here." : "Nothing yet. Translate something and it will be saved here, even after you close the page."}</p> : (
            <ul className="mt-4 grid gap-3">
              {shownEntries.map((x: Entry) => (
                <li key={x.en}>
                  {open === x.en ? <div><Result r={x} big saved={saved.cards} /><button type="button" onClick={() => setOpen(null)} className="mt-2 text-sm font-bold text-accent-ink underline">Close</button></div> : (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-line bg-surface px-4 py-3">
                      <button type="button" onClick={() => setOpen(x.en)} className="min-w-0 flex-1 text-left"><span className="block text-ink-muted">{x.en}</span><span lang={meta.htmlLang} className="block font-display text-2xl text-accent-ink">{x.es}</span></button>
                      <span className="flex items-center gap-2"><AudioButtons text={x.es} />
                        <button type="button" aria-label={x.star ? "Remove star" : "Star"} aria-pressed={x.star} onClick={() => toggleStar(x.en)} className={cx("grid size-10 place-items-center rounded-full text-xl", x.star ? "text-warning" : "text-ink-muted hover:bg-surface-2")}>{x.star ? "★" : "☆"}</button>
                        <button type="button" aria-label="Delete" onClick={() => removeEntry(x.en)} className="grid size-10 place-items-center rounded-full text-ink-muted hover:bg-surface-2">✕</button></span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "practice" && (
        <>
          <p className="mt-6 text-ink-muted">{stars.length >= 3 ? "Practising your starred translations." : entries.length ? "Practising your latest translations. Star 3 or more to choose your own set." : "No translations yet, so here are some basics from the phrasebook."}</p>
          <Practice key={practicePool.map((x) => x.en).join("|")} pool={practicePool} />
        </>
      )}
    </AppPage>
  );
}

type Cards = Record<string, unknown>;

function SaveButton({ es, en, label = "Save", saved }: { es: string; en: string; label?: string; saved: Cards }) {
  return saved[es]
    ? <span className="inline-flex items-center gap-1.5 text-success"><Icon name="check" size={16} strokeWidth={2.75} /> Saved</span>
    : <Button variant="soft" size="md" onClick={() => addToReview({ es, en })}><Icon name="plus" size={16} /> {label}</Button>;
}

/** One translation. On the big card it also teaches: informal/formal you, other ways to say it, key words, verbs. */
function Result({ r, big, saved }: { r: Done; big?: boolean; saved: Cards }) {
  const { meta } = useActiveCourse();
  const lang = meta.htmlLang;
  const l = r.lesson;
  const [form, setForm] = useState<"informal" | "formal">("informal");
  const main = l?.informal && l.formal ? l[form] ?? r.es : r.es;
  return (
    <section aria-live={big ? "polite" : undefined} className={cx(panel, big ? "mt-4" : "p-5")}>
      <p className="text-ink-muted">{r.en}</p>
      {l?.informal && l.formal && (
        <div role="radiogroup" aria-label="Who are you talking to?" className="mt-3 inline-flex gap-1 rounded-full bg-surface-2 p-1">
          {([["informal", `Friend (${meta.teach.informal})`], ["formal", `Polite (${meta.teach.formal})`]] as const).map(([v, label]) => (
            <button key={v} type="button" role="radio" aria-checked={form === v} onClick={() => setForm(v)} className={cx("h-9 rounded-full px-4 text-[15px] font-bold transition-colors", form === v ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}>{label}</button>
          ))}
        </div>
      )}
      <p lang={lang} className={cx("mt-1 font-display text-accent-ink", big ? "text-4xl" : "text-2xl")}>{main}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <AudioButtons text={main} />
        <SaveButton saved={saved} es={main} en={r.en} label="Save to review" />
      </div>

      {big && l && (
        <div className="mt-6 grid gap-5 border-t border-line pt-5">
          {l.latam && (
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.08em] text-ink-muted">In {meta.teach.otherVariety}</h3>
              <p lang={lang} className="mt-1 font-display text-2xl">{l.latam}</p>
            </div>
          )}
          {l.alternatives.length > 0 && (
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.08em] text-ink-muted">Other ways to say it</h3>
              <ul className="mt-2 grid gap-2">
                {l.alternatives.map((alt) => (
                  <li key={alt.es} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                    <span><span lang={lang} className="block text-lg text-accent-ink">{alt.es}</span>{alt.note && <span className="block text-sm text-ink-muted">{alt.note}</span>}</span>
                    <span className="flex items-center gap-2"><AudioButtons text={alt.es} /><SaveButton saved={saved} es={alt.es} en={r.en} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {l.words.length > 0 && (
            <div>
              <h3 className="text-[13px] uppercase tracking-[0.08em] text-ink-muted">Word by word</h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {l.words.map((w) => (
                  <li key={w.es} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 px-4 py-3">
                    <span><span lang={lang} className="block text-lg text-accent-ink">{w.es}</span><span className="block text-sm text-ink-muted">{w.en}</span></span>
                    <SaveButton saved={saved} es={w.es} en={`${w.en} · “${r.en}”`} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          {l.verbs.map((v) => (
            <details key={v.infinitive} className="rounded-xl border border-line px-4 py-3">
              <summary className="cursor-pointer font-bold"><span lang={lang} className="text-accent-ink">{v.infinitive}</span> <span className="font-normal text-ink-muted">· {v.en} · present tense</span></summary>
              <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
                {(["yo", "tu", "el", "nosotros", "vosotros", "ellos"] as const).map((k, n) => [k, meta.teach.persons[n]] as const).map(([k, label]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-rule py-1"><dt className="text-ink-muted">{label}</dt><dd lang={lang} className="font-bold">{v.present[k]}</dd></div>
                ))}
              </dl>
            </details>
          ))}
          {l.tip && <p className="rounded-xl bg-primary-soft px-4 py-3 text-ink"><strong className="font-display">Good to know:</strong> {l.tip}</p>}
          <p className="text-sm text-ink-muted">Translations come from an AI and can be wrong. Check anything important.</p>
        </div>
      )}
    </section>
  );
}
