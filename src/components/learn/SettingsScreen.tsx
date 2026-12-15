"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { cx } from "@/lib/cx";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { authClient } from "@/lib/auth-client";
import { resetProgress, setPrefs, useSaved } from "@/lib/progressStore";
import { changeReminderHour, hourLabel, turnOffReminders, turnOnReminders, useHourNow, useReminder, type ReminderState } from "@/lib/reminders";
import { ReminderHourSelect } from "./gates";
import { AppPage, Banner, panel } from "./ui";

const sections = [
  ["account", "Account"],
  ["learning", "Learning"],
  ["reminders", "Reminders"],
  ["sound", "Sound"],
  ["appearance", "Appearance"],
  ["progress", "Progress"],
] as const;

function Row({ label, hint, children, stack }: { label: string; hint?: string; children: ReactNode; stack?: boolean }) {
  return (
    <div className={cx("flex gap-4 border-t border-rule py-4 first:border-t-0 first:pt-0 last:pb-0", stack ? "flex-col" : "flex-wrap items-center justify-between")}>
      <div className="min-w-0 flex-1" style={{ minWidth: 200 }}>
        <p className="text-lg">{label}</p>
        {hint && <p className="text-ink-muted">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

function Switch({ on, onChange, label, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={() => onChange(!on)} className={cx("relative shrink-0 rounded-full transition-colors disabled:opacity-60", on ? "bg-primary" : "bg-control")} style={{ width: 56, height: 32 }}>
      <span className="absolute top-1 rounded-full bg-surface transition-[left]" style={{ left: on ? 32 : 4, width: 24, height: 24 }} />
    </button>
  );
}

function Segmented<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-full bg-surface-2 p-1">
      {options.map((o) => (
        <button key={String(o.v)} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)} className={cx("h-10 rounded-full px-4 transition-colors", value === o.v ? "bg-surface text-ink shadow-sm ring-1 ring-line" : "text-ink-muted hover:text-ink")}>{o.l}</button>
      ))}
    </div>
  );
}

const field = "h-12 rounded-xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary";

/** The daily reminder on this device: on or off, and when. */
function ReminderRows({ signedIn }: { signedIn: boolean }) {
  const { state } = useReminder();
  const hourNow = useHourNow();
  const [picked, setPicked] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  if (state.status === "unknown") return <p className="text-ink-muted">Loading…</p>;
  const cannot: Partial<Record<ReminderState["status"], { hint: string; action: ReactNode }>> = {
    install: { hint: "On iPhone and iPad, reminders work once Talkly is on your Home Screen.", action: <Link href="/install" className={buttonClasses("secondary", "lg")}>Show me how</Link> },
    blocked: { hint: "Notifications are blocked for Talkly. Allow them in your browser’s site settings, then come back here.", action: <span className="text-ink-muted">Blocked</span> },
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

export function SettingsScreen() {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale } = useLocale();
  const { user, signedIn, pending } = useAccount();
  const router = useRouter();
  const saved = useSaved();
  const [didReset, setDidReset] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <AppPage current="settings" wide>
      <Banner title="Make it yours" kind="sunny" mood="smile" pose="wave" from="var(--tint-peach)" to="var(--tint-pink)" note={signedIn ? "Changes save as you make them, to your account." : "Changes save as you make them, on this device."} />
      <div className="mt-8 grid gap-6 lg:grid-cols-[180px_1fr]">
        <nav aria-label="Settings sections" className="hidden lg:block">
          <ul className="sticky top-8 grid gap-1">
            {sections.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="block rounded-xl px-4 py-2.5 text-[14px] uppercase tracking-[0.06em] text-ink-muted hover:bg-surface-2 hover:text-ink">{label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-4">
          <section id="account" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-account">
            <h2 id="h-account" className="mb-4 font-display text-2xl">Account</h2>
            {pending ? <p className="text-ink-muted">Loading…</p> : signedIn && user ? (
              <>
                <Row label="Name"><span className="text-lg">{user.name}</span></Row>
                <Row label="Email" hint="Used to sign in"><span className="text-lg">{user.email}</span></Row>
                <Row label="Log out" hint="Your progress stays saved in your account"><Button variant="secondary" size="lg" onClick={async () => { await authClient.signOut(); router.push("/"); }}>Log out</Button></Row>
              </>
            ) : (
              <Row label="You’re learning as a guest" hint="Create a free account to save your progress and use it on any device">
                <span className="flex flex-wrap gap-2">
                  <Link href="/sign-up?next=/settings" className={buttonClasses("primary", "lg")}>Create account</Link>
                  <Link href="/sign-in?next=/settings" className={buttonClasses("secondary", "lg")}>Sign in</Link>
                </span>
              </Row>
            )}
          </section>

          <section id="learning" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-learning">
            <h2 id="h-learning" className="mb-4 font-display text-2xl">Learning</h2>
            <Row label="Course" hint="Spanish · A1 beginner · you speak English. More languages are coming."><span className="text-ink-muted">Spanish</span></Row>
            <Row label="Goal" hint="Why you’re learning">
              <select aria-label="Goal" value={saved.goal} onChange={(e) => setPrefs({ goal: e.target.value })} className={field}>
                {[["travel", "Travel"], ["work", "Work"], ["exam", "An exam"], ["abroad", "Moving abroad"], ["family", "Family"], ["school", "School"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Row>
            <Row label="Daily goal" hint="A little each day beats a lot once a week">
              <Segmented label="Daily goal" value={saved.dailyGoal} onChange={(m) => setPrefs({ dailyGoal: m })} options={[{ v: 5, l: "5 min" }, { v: 10, l: "10 min" }, { v: 15, l: "15 min" }]} />
            </Row>
          </section>

          <section id="reminders" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-reminders">
            <h2 id="h-reminders" className="mb-4 font-display text-2xl">Reminders</h2>
            <ReminderRows signedIn={signedIn} />
          </section>

          <section id="sound" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-sound">
            <h2 id="h-sound" className="mb-4 font-display text-2xl">Sound</h2>
            <Row label="Sound effects" hint="The little chimes for right and wrong answers"><Switch on={saved.sounds} onChange={(v) => setPrefs({ sounds: v })} label="Sound effects" /></Row>
          </section>

          <section id="appearance" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-appearance">
            <h2 id="h-appearance" className="mb-4 font-display text-2xl">Appearance</h2>
            <Row label="Theme">
              <Segmented label="Theme" value={theme} onChange={setTheme} options={[{ v: "light", l: "Light" }, { v: "dark", l: "Dark" }]} />
            </Row>
            <Row label="App language" hint="The language of buttons and menus">
              <select aria-label="App language" value={locale} onChange={(e) => setLocale(e.target.value as Locale)} className={field}>
                {locales.map((l) => <option key={l} value={l}>{localeNames[l]}</option>)}
              </select>
            </Row>
          </section>

          <section id="progress" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-progress">
            <h2 id="h-progress" className="mb-4 font-display text-2xl">Progress</h2>
            <Row label="Start the course again" hint="Clears your lessons, streak, review phrases and unlocked units">
              {didReset ? <span className="text-success">Done. Open Learn to begin again.</span>
                : confirmReset ? (
                  <span className="flex gap-2">
                    <Button variant="ghost" size="lg" onClick={() => setConfirmReset(false)}>Cancel</Button>
                    <Button variant="danger" size="lg" onClick={() => { resetProgress(); setDidReset(true); }}>Yes, clear it</Button>
                  </span>
                ) : <Button variant="secondary" size="lg" onClick={() => setConfirmReset(true)}>Start again</Button>}
            </Row>
          </section>
        </div>
      </div>
    </AppPage>
  );
}
