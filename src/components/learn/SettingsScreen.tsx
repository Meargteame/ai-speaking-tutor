"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { useLocale } from "@/hooks/useLocale";
// Dark mode is switched off for now.
// import { useThemePreference } from "@/hooks/useTheme";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { BASE_LANGS, BASE_NAMES } from "@/lib/baseLanguage";
import { setBase, useBase } from "@/lib/baseStore";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { useRouter } from "next/navigation";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { authClient } from "@/lib/auth-client";
import { forgetAll, forgetFact, useFacts } from "@/lib/memory";
import { clearDevice, resetProgress, setPaused, setPrefs, useSaved } from "@/lib/progressStore";
import { clearLearner } from "@/lib/learnerSync";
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

/** A wrapped row of pill buttons: pick one. Replaces dropdowns, so every option is visible at a glance. */
function Chips<T extends string | number>({ value, options, onChange, label }: { value: T; options: { v: T; l: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex w-full flex-wrap gap-2">
      {options.map((o) => (
        <button key={String(o.v)} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)} className={cx("h-11 rounded-full border-2 px-5 font-bold transition-colors duration-fast", value === o.v ? "border-primary bg-primary text-on-primary" : "border-line bg-surface text-ink-muted hover:bg-surface-2 hover:text-ink")}>{o.l}</button>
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

/** Download or delete the signed-in learner's account (the server does both; see /api/account). */
function YourData({ email }: { email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const match = typed.trim().toLowerCase() === email.toLowerCase();

  const remove = async () => {
    setBusy(true);
    setProblem(null);
    const res = await fetch("/api/account", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ confirm: typed }) }).catch(() => null);
    if (!res?.ok) {
      const b = (await res?.json().catch(() => ({}))) as { error?: string } | undefined;
      setProblem(b?.error ?? "Couldn’t reach Talkly. Check your connection and try again.");
      setBusy(false);
      return;
    }
    clearDevice();
    clearLearner();
    await authClient.signOut().catch(() => {});
    router.push("/?deleted=1");
  };

  return (
    <>
      <Row label="Download my data" hint="Everything Talkly stores about you, as a file you can keep">
        <a href="/api/account" download className={buttonClasses("secondary", "lg")}>Download</a>
      </Row>
      <Row label="Delete my account" hint="Removes your account, progress, friends and Premium for good. This can’t be undone." stack={open}>
        {!open ? <Button variant="secondary" size="lg" onClick={() => setOpen(true)}>Delete account…</Button> : (
          <div className="grid w-full max-w-md gap-2">
            <label htmlFor="confirm-delete" className="text-ink-muted">Type your email, <strong className="text-ink">{email}</strong>, to confirm</label>
            <input id="confirm-delete" type="email" autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} className="h-12 rounded-2xl border border-control bg-surface px-4 text-lg outline-none focus:border-primary" />
            {problem && <p role="alert" className="text-warning">{problem}</p>}
            <span className="flex gap-2">
              <Button variant="ghost" size="lg" disabled={busy} onClick={() => { setOpen(false); setTyped(""); setProblem(null); }}>Cancel</Button>
              <Button variant="danger" size="lg" disabled={!match || busy} onClick={() => void remove()}>{busy ? "Deleting…" : "Delete forever"}</Button>
            </span>
          </div>
        )}
      </Row>
    </>
  );
}

export function SettingsScreen() {
  const { meta } = useActiveCourse();
  // const themePref = useThemePreference(); // dark mode switched off
  const { locale, setLocale } = useLocale();
  const { user, signedIn, pending } = useAccount();
  const premium = usePremium();
  const router = useRouter();
  const saved = useSaved();
  const base = useBase();
  const facts = useFacts();
  const [didReset, setDidReset] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <AppPage current="settings" wide>
      <Banner title="Make it yours" kind="sunny" mood="smile" pose="wave" note={signedIn ? "Changes save as you make them, to your account." : "Changes save as you make them, on this device."} />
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
                <Row label="Plan"><span className={premium ? "inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 font-bold text-warning" : "text-lg text-ink-muted"}>{premium ? "★ Premium" : "Free"}</span></Row>
                <Row label="Email" hint="Used to sign in"><span className="text-lg">{user.email}</span></Row>
                <Row label="Log out" hint="Your progress stays saved in your account"><Button variant="secondary" size="lg" onClick={async () => { await authClient.signOut(); router.push("/"); }}>Log out</Button></Row>
                <YourData email={user.email} />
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
            <Row label="Course" hint={`${meta.language} · ${meta.level} beginner · you speak ${meta.forSpeakers}. More languages are coming.`}><span className="text-ink-muted">{meta.language}</span></Row>
            {meta.id === "en" && <Row label="Explained in" hint="The language the English course explains things in" stack><Segmented label="Explained in" value={base} onChange={setBase} options={BASE_LANGS.map((b) => ({ v: b, l: BASE_NAMES[b].own }))} /></Row>}
            <Row label="Goal" hint="Why you’re learning" stack>
              <Chips label="Goal" value={saved.goal} onChange={(g) => setPrefs({ goal: g })} options={[["travel", "Travel"], ["work", "Work"], ["exam", "An exam"], ["abroad", "Moving abroad"], ["family", "Family"], ["school", "School"]].map(([v, l]) => ({ v, l }))} />
            </Row>
            <Row label="Daily goal" hint="A little each day beats a lot once a week">
              <Segmented label="Daily goal" value={saved.dailyGoal} onChange={(m) => setPrefs({ dailyGoal: m })} options={[{ v: 5, l: "5 min" }, { v: 10, l: "10 min" }, { v: 15, l: "15 min" }]} />
            </Row>
            <Row label="Rest day" hint="One day a week that never breaks your streak" stack>
              <Chips label="Rest day" value={saved.restDay} onChange={(d) => setPrefs({ restDay: d })} options={[{ v: -1, l: "None" }, ...["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((l, v) => ({ v, l }))]} />
            </Row>
            <Row label="Pause my streak" hint="Away or unwell? While this is on, missed days never break your streak."><Switch on={saved.paused} onChange={setPaused} label="Pause my streak" /></Row>
            <Row label="Show my streak" hint="Turn it off if streaks add pressure. Your daily goal stays."><Switch on={saved.showStreak} onChange={(v) => setPrefs({ showStreak: v })} label="Show my streak" /></Row>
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
            {/* Dark mode is switched off for now.
            <Row label="Theme">
              <Segmented label="Theme" value={themePref.preference} onChange={themePref.setPreference} options={[{ v: "light", l: "Light" }, { v: "dark", l: "Dark" }, { v: "system", l: "System" }]} />
            </Row>
            */}
            <Row label="App language" hint="The language of buttons and menus" stack>
              <Chips label="App language" value={locale} onChange={(l) => setLocale(l as Locale)} options={locales.map((l) => ({ v: l as string, l: localeNames[l] }))} />
            </Row>
          </section>

          <section id="memory" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-memory">
            <h2 id="h-memory" className="mb-1 font-display text-2xl">What {meta.partner} remembers</h2>
            <p className="mb-4 text-ink-muted">Small things you mention in a checkpoint, so she can ask about them next time. They stay on this device.</p>
            {facts.length === 0 ? <p className="text-ink-muted">Nothing yet.</p> : (
              <>
                <ul className="flex flex-wrap gap-2">
                  {facts.map((f) => (
                    <li key={f} className="flex items-center gap-2 rounded-full bg-surface-2 py-1.5 pl-4 pr-2">
                      {f}
                      <button type="button" aria-label={`Forget: ${f}`} onClick={() => forgetFact(f)} className="grid size-8 place-items-center rounded-full hover:bg-primary-soft">✕</button>
                    </li>
                  ))}
                </ul>
                <div className="mt-4"><Button variant="secondary" size="lg" onClick={forgetAll}>Forget everything</Button></div>
              </>
            )}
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

          <p className="px-2 text-ink-muted">
            <Link href="/privacy" className="underline hover:text-ink">Privacy policy</Link>
            {" · "}
            <Link href="/terms" className="underline hover:text-ink">Terms of use</Link>
          </p>
        </div>
      </div>
    </AppPage>
  );
}
