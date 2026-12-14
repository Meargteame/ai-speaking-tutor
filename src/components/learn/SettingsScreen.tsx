"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { cx } from "@/lib/cx";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { prices } from "@/lib/mock/data";
import { learner } from "@/lib/mock/data";
import { resetProgress, setPrefs, useSaved } from "@/lib/progressStore";
import { AppPage, Banner, panel } from "./ui";

const sections = [
  ["account", "Account"],
  ["learning", "Learning"],
  ["speaking", "Speaking"],
  ["appearance", "Appearance"],
  ["privacy", "Privacy"],
  ["plan", "Plan"],
  ["prototype", "Prototype"],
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

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cx("relative shrink-0 rounded-full transition-colors", on ? "bg-primary" : "bg-control")} style={{ width: 56, height: 32 }}>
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

export function SettingsScreen() {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale } = useLocale();
  const [name, setName] = useState(learner.name);
  const [email, setEmail] = useState("ana@example.com");
  const saved = useSaved();
  const goal = saved.goal;
  const mins = saved.dailyGoal;
  const setGoal = (g: string) => setPrefs({ goal: g });
  const setMins = (m: number) => setPrefs({ dailyGoal: m });
  const [didReset, setDidReset] = useState(false);
  const [remind, setRemind] = useState(true);
  const [time, setTime] = useState("19:00");
  const [speed, setSpeed] = useState("slow");
  const [translations, setTranslations] = useState(true);
  const [hints, setHints] = useState(true);
  const sounds = saved.sounds;
  const setSounds = (v: boolean) => setPrefs({ sounds: v });
  const streak = saved.showStreak;
  const setStreak = (v: boolean) => setPrefs({ showStreak: v });
  const [deleted, setDeleted] = useState(false);

  return (
    <AppPage current="settings" wide>
      <Banner title="Make it yours" kind="sunny" mood="smile" pose="wave" from="var(--tint-peach)" to="var(--tint-pink)" note="Changes save as you make them. This prototype keeps them on this device only." />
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
            <Row label="Name"><input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} className={field} /></Row>
            <Row label="Email" hint="Used to sign in and for reminders"><input aria-label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} /></Row>
            <Row label="Password"><Button variant="secondary" size="lg">Change password</Button></Row>
            <Row label="Log out"><Link href="/" className={buttonClasses("secondary", "lg")}>Log out</Link></Row>
          </section>

          <section id="learning" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-learning">
            <h2 id="h-learning" className="mb-4 font-display text-2xl">Learning</h2>
            <Row label="Course" hint="Spanish · A1 beginner · you speak English"><Link href="/onboarding" className={buttonClasses("secondary", "lg")}>Change</Link></Row>
            <Row label="Goal" hint="Decides which situations come first">
              <select aria-label="Goal" value={goal} onChange={(e) => setGoal(e.target.value)} className={field}>
                {[["travel", "Travel"], ["work", "Work"], ["exam", "An exam"], ["abroad", "Moving abroad"], ["family", "Family"], ["school", "School"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Row>
            <Row label="Daily goal" hint="A little each day beats a lot once a week">
              <Segmented label="Daily goal" value={mins} onChange={setMins} options={[{ v: 5, l: "5 min" }, { v: 10, l: "10 min" }, { v: 15, l: "15 min" }]} />
            </Row>
            <Row label="Daily reminder" hint="One gentle nudge a day">
              <span className="flex items-center gap-3">
                <input aria-label="Reminder time" type="time" value={time} onChange={(e) => setTime(e.target.value)} disabled={!remind} className={cx(field, !remind && "opacity-50")} />
                <Switch on={remind} onChange={setRemind} label="Daily reminder" />
              </span>
            </Row>
          </section>

          <section id="speaking" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-speaking">
            <h2 id="h-speaking" className="mb-4 font-display text-2xl">Speaking</h2>
            <Row label="How fast Maya talks" hint="Slow is best while you are learning">
              <Segmented label="Speaking speed" value={speed} onChange={setSpeed} options={[{ v: "slow", l: "Slow" }, { v: "normal", l: "Normal" }, { v: "natural", l: "Natural" }]} />
            </Row>
            <Row label="Show translations" hint="Under each new phrase"><Switch on={translations} onChange={setTranslations} label="Show translations" /></Row>
            <Row label="Hints in my language" hint="Explanations in English at A1–A2"><Switch on={hints} onChange={setHints} label="Hints in my language" /></Row>
            <Row label="Sound effects"><Switch on={sounds} onChange={setSounds} label="Sound effects" /></Row>
            <Row label="Rest day" hint="One day a week that never breaks your streak">
              <select aria-label="Rest day" value={saved.restDay} onChange={(e) => setPrefs({ restDay: Number(e.target.value) })} className={field}>
                <option value={-1}>No rest day</option>
                {["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"].map((d, i) => <option key={d} value={i}>{d}</option>)}
              </select>
            </Row>
            <Row label="Pause my streak" hint="Away or unwell? While this is on, missed days never break your streak."><Switch on={saved.paused} onChange={(v) => setPrefs({ paused: v })} label="Pause my streak" /></Row>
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

          <section id="privacy" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-privacy">
            <h2 id="h-privacy" className="mb-4 font-display text-2xl">Privacy</h2>
            <Row label="Show my streak" hint="Turn it off if streaks add pressure. Your daily goal stays."><Switch on={streak} onChange={setStreak} label="Show my streak" /></Row>
            <Row label="My recordings" hint="Used only to give you feedback on your speaking"><Button variant="secondary" size="lg">Delete my recordings</Button></Row>
            <Row label="Delete my account" hint="Removes your progress and what Maya remembers">
              {deleted ? <span className="text-warning">Not available in this prototype</span> : <Button variant="danger" size="lg" onClick={() => setDeleted(true)}>Delete account</Button>}
            </Row>
          </section>

          <section id="plan" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-plan">
            <h2 id="h-plan" className="mb-4 font-display text-2xl">Plan</h2>
            <Row label="Free" hint={`${prices.freeMinutesPerDay} free minutes a day, refilled every night`}><Link href="/paywall" className={buttonClasses("primary", "lg")}>See Plus</Link></Row>
          </section>

          <section id="prototype" className={cx(panel, "scroll-mt-8")} aria-labelledby="h-proto">
            <h2 id="h-proto" className="mb-4 font-display text-2xl">Prototype</h2>
            <Row label="Start the story again" hint="Clears the lessons, streak and unlocked units saved on this device">
              {didReset ? <span className="text-success">Reset. Open Learn to begin again.</span> : <Button variant="secondary" size="lg" onClick={() => { resetProgress(); setDidReset(true); }}>Reset my progress</Button>}
            </Row>
          </section>
        </div>
      </div>
    </AppPage>
  );
}
