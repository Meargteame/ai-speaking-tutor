"use client";

import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Cast } from "@/components/buddy/Cast";
import { Button, buttonClasses } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { useInstall } from "@/lib/install";
import { GUEST_LESSON_LIMIT } from "@/lib/progressStore";
import { dismissReminderOffer, hourLabel, turnOnReminders, useHourNow, useReminder, type TurnOnResult } from "@/lib/reminders";
import { panel } from "./ui";

/** Shown to a guest who has used up the free lessons. */
export function SignUpWall({ next = "/lesson" }: { next?: string }) {
  const q = `?next=${encodeURIComponent(next)}`;
  return (
    <section className={cx(panel, "text-center")}>
      <Buddy kind="maya" mood="grin" pose="wave" className="mx-auto w-32" />
      <h1 className="mt-4 font-display text-4xl text-balance">You’ve finished your {GUEST_LESSON_LIMIT} free lessons</h1>
      <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">Create a free account to keep going. Your streak, your phrases and your place in the course come with you.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={`/sign-up${q}`} className={buttonClasses("primary", "xl")}>Create a free account</Link>
        <Link href={`/sign-in${q}`} className={buttonClasses("secondary", "xl")}>I have an account</Link>
      </div>
    </section>
  );
}

/** A time picker for the daily reminder: every hour of the day, in the learner's own clock format. */
export function ReminderHourSelect({ value, onChange, disabled, className }: { value: number; onChange: (hour: number) => void; disabled?: boolean; className?: string }) {
  return (
    <select aria-label="Reminder time" value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))} className={cx("h-12 rounded-xl border border-control bg-surface px-3 text-lg outline-none focus:border-primary", className)}>
      {Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{hourLabel(h)}</option>)}
    </select>
  );
}

const offerNotes: Record<Exclude<TurnOnResult, "on">, string> = {
  blocked: "Notifications are blocked for Voquilo. To get reminders, allow them in your browser’s settings, then turn them on in Settings.",
  dismissed: "No problem. You can turn reminders on in Settings any time.",
  failed: "Couldn’t turn reminders on just now. Try again, or later from Settings.",
};

/**
 * At the end of a lesson: offer one reminder a day, at the hour the learner
 * is practising now unless they pick another. Hidden once reminders are on,
 * after Not now, and where this browser can't show them.
 */
export function ReminderOffer({ className }: { className?: string }) {
  const { state, offerDismissed } = useReminder();
  const hourNow = useHourNow();
  const [picked, setPicked] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<TurnOnResult | null>(null);
  const hour = picked ?? hourNow ?? 19;
  if (offerDismissed || (!result && state.status !== "off")) return null;

  const turnOn = async () => {
    setBusy(true);
    setResult(await turnOnReminders(hour));
    setBusy(false);
  };

  return (
    <section className={cx(panel, "flex flex-wrap items-center gap-4 p-5 text-left", className)} aria-labelledby="reminder-offer">
      <Cast kind="maya" mood={result === "on" ? "happy" : "talk"} className="w-16 shrink-0" />
      <div className="min-w-[12rem] flex-1" aria-live="polite">
        <h2 id="reminder-offer" className="font-display text-xl">{result === "on" ? "Reminder on" : "Want a nudge tomorrow?"}</h2>
        <p className="text-ink-muted">
          {result === "on" ? `Maya will remind you around ${hourLabel(hour)}, only on days you haven’t practised yet. You can change it in Settings.`
            : result ? offerNotes[result]
            : "Maya can remind you once a day, at the time you pick, if you haven’t practised yet."}
        </p>
      </div>
      {result === "on" || result === "blocked" ? (
        <Button variant="ghost" size="lg" onClick={dismissReminderOffer}>OK</Button>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <ReminderHourSelect value={hour} onChange={setPicked} disabled={busy} />
          <Button size="lg" disabled={busy} onClick={() => { void turnOn(); }}>Remind me</Button>
          <Button variant="ghost" size="lg" disabled={busy} onClick={dismissReminderOffer}>Not now</Button>
        </div>
      )}
    </section>
  );
}

/** A small card offering to install the app. Hidden once installed, dismissed, or when the browser can't install. */
export function InstallCard({ className }: { className?: string }) {
  const { state, dismissed, install, dismiss } = useInstall();
  if (dismissed || state === "installed" || state === "unavailable") return null;
  return (
    <section className={cx(panel, "flex flex-wrap items-center gap-4 p-5 text-left", className)}>
      <Cast kind="maya" mood="happy" className="w-20 shrink-0" />
      <div className="min-w-[12rem] flex-1">
        <h2 className="font-display text-xl">Put Voquilo on your home screen</h2>
        <p className="text-ink-muted">One tap to your daily lesson, full screen, like any other app.</p>
      </div>
      <div className="flex gap-2">
        {state === "ready"
          ? <Button size="lg" onClick={() => { void install(); }}>Install</Button>
          : <Link href="/install" className={buttonClasses("primary", "lg")}>Show me how</Link>}
        <Button variant="ghost" size="lg" onClick={dismiss}>Not now</Button>
      </div>
    </section>
  );
}
