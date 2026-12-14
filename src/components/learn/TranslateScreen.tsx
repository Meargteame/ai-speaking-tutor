"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { addToReview, useSaved } from "@/lib/progressStore";
import { AppPage, AudioButtons, Banner, panel } from "./ui";

type Done = { en: string; es: string };
const MAX = 300;

/** Type English, get Spanish. Any result can be saved to the review deck. */
export function TranslateScreen() {
  const saved = useSaved();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<Done[]>([]);

  const translate = async (e: React.FormEvent) => {
    e.preventDefault();
    const en = text.trim();
    if (!en || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/translate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: en }) });
      const body = (await res.json()) as { spanish?: string; error?: string };
      if (!res.ok || !body.spanish) setError(body.error ?? "Something went wrong. Try again.");
      else setHistory((h) => [{ en, es: body.spanish! }, ...h.filter((x) => x.en !== en)].slice(0, 10));
    } catch {
      setError("Couldn’t reach the translator. Check your connection.");
    } finally {
      setBusy(false);
    }
  };

  const [latest, ...older] = history;
  return (
    <AppPage current="translate">
      <Banner title="Translate" kind="pip" mood="talk" pose="wave" from="var(--tint-green)" to="var(--tint-blue)" note="Type something in English and see how to say it in Spanish. Save it and it joins your review." />
      <form onSubmit={translate} className={cx(panel, "mt-8")}>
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

      {latest && <Result r={latest} big saved={!!saved.cards[latest.es]} />}
      {older.length > 0 && (
        <section className="mt-6" aria-labelledby="recent">
          <h2 id="recent" className="text-[13px] uppercase tracking-[0.1em] text-ink-muted">Earlier</h2>
          <div className="mt-3 grid gap-3">{older.map((r) => <Result key={r.en} r={r} saved={!!saved.cards[r.es]} />)}</div>
        </section>
      )}
    </AppPage>
  );
}

function Result({ r, big, saved }: { r: Done; big?: boolean; saved: boolean }) {
  return (
    <section aria-live={big ? "polite" : undefined} className={cx(panel, big ? "mt-4" : "p-5")}>
      <p className="text-ink-muted">{r.en}</p>
      <p lang="es" className={cx("mt-1 font-display text-accent-ink", big ? "text-4xl" : "text-2xl")}>{r.es}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <AudioButtons text={r.es} />
        {saved
          ? <span className="inline-flex items-center gap-1.5 text-success"><Icon name="check" size={16} strokeWidth={2.75} /> In your review</span>
          : <Button variant="soft" size="md" onClick={() => addToReview({ es: r.es, en: r.en })}><Icon name="plus" size={16} /> Save to review</Button>}
      </div>
    </section>
  );
}
