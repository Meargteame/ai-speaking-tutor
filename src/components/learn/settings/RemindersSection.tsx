"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { useAccount } from "@/lib/account";
import { changeReminderHour, hourLabel, turnOffReminders, turnOnReminders, useHourNow, useReminder, type ReminderState } from "@/lib/reminders";
import { ReminderHourSelect } from "../gates";
import { Row, Section, Switch } from "./shared";

/** The daily reminder on this device: on or off, and when. */
function ReminderRows({ signedIn }: { signedIn: boolean }) {
  const { state } = useReminder();
  const hourNow = useHourNow();
  const [picked, setPicked] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  if (state.status === "unknown") return <p className="text-ink-muted">Loading…</p>;
  const cannot: Partial<Record<ReminderState["status"], { hint: string; action: ReactNode }>> = {
    install: { hint: "On iPhone and iPad, reminders work once Voquilo is on your Home Screen.", action: <Link href="/install" className={buttonClasses("secondary", "lg")}>Show me how</Link> },
    blocked: { hint: "Notifications are blocked for Voquilo. Allow them in your browser’s site settings, then come back here.", action: <span className="text-ink-muted">Blocked</span> },
    unsupported: { hint: "This browser can’t show reminders. Chrome, Edge, Firefox and Safari can.", action: <span className="text-ink-muted">Not available</span> },
    unavailable: { hint: "Reminders aren’t set up on this server yet.", action: <span className="text-ink-muted">Not available</span> },
  };
  const cant = cannot[state.status];
  if (cant) return <Row label="Daily reminder" hint={cant.hint}>{cant.action}</Row>;

  const on = state.status === "on";
  const hour = on ? state.hour : (picked ?? hourNow ?? 19);
  const run = async (work: () => Promise<string | null>) => {
    setBusy(true);
    setNote(null);
    setNote(await work());
    setBusy(false);
  };
  const toggle = (next: boolean) => run(async () => {
    if (!next) { await turnOffReminders(); return null; }
    const result = await turnOnReminders(hour);
    if (result === "dismissed") return "Reminders need your OK to show notifications.";
    if (result === "failed") return "Couldn’t turn reminders on just now. Try again.";
    return null; // on, or blocked (the row above explains)
  });
  const pickHour = (h: number) => {
    if (!on) { setPicked(h); return; }
    void run(async () => ((await changeReminderHour(h)) ? null : "Couldn’t change the time just now. Try again."));
  };

  return (
    <>
      <Row label="Daily reminder" hint={on ? `Around ${hourLabel(hour)}, only on days you haven’t practised yet.` : "One notification a day at the time you pick, only if you haven’t practised yet."}>
        <Switch on={on} disabled={busy} onChange={(v) => { void toggle(v); }} label="Daily reminder" />
      </Row>
      <Row label="Time" hint={signedIn ? "Set on each device. With reminders on more than one, you still get one a day." : undefined}>
        <ReminderHourSelect value={hour} onChange={pickHour} disabled={busy} />
      </Row>
      {note && <p role="status" className="pt-4 text-ink-muted">{note}</p>}
    </>
  );
}

export function RemindersSection() {
  const { signedIn } = useAccount();
  return <Section id="reminders" title="Reminders"><ReminderRows signedIn={signedIn} /></Section>;
}
