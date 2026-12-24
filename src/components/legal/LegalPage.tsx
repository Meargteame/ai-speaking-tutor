import Link from "next/link";
import type { ReactNode } from "react";

/** A plain, readable page for the privacy policy and terms. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-[720px] px-5 py-10 sm:py-14">
      <Link href="/" className="text-ink-muted underline hover:text-ink">← Voquilo</Link>
      <h1 className="mt-6 font-display text-4xl text-accent-ink">{title}</h1>
      <p className="mt-2 text-ink-muted">Last updated {updated}</p>
      <p role="note" className="mt-4 rounded-2xl bg-warning-soft px-4 py-3 text-warning">
        Draft: this text has not been reviewed by a lawyer yet. It describes what the app actually does today.
      </p>
      <div className="mt-8 grid gap-6 text-lg leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:grid [&_ul]:gap-1">
        {children}
      </div>
      <p className="mt-10 text-ink-muted">
        <Link href="/privacy" className="underline hover:text-ink">Privacy policy</Link>
        {" · "}
        <Link href="/terms" className="underline hover:text-ink">Terms of use</Link>
      </p>
    </main>
  );
}
