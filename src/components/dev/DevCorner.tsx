"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
// import { themes, useTheme } from "@/hooks/useTheme"; // dark mode switched off
import { useLocale } from "@/hooks/useLocale";
import { isLocale, localeNames, locales } from "@/lib/i18n";
import { cx } from "@/lib/cx";
import { useSpeechEngine } from "@/lib/listen";

/**
 * Which way speaking answers are heard on this device. "Browser" forces the
 * browser's own recogniser, e.g. to test it in the installed iPhone app;
 * "Gemini" records and sends answers to /api/transcribe.
 */
function SpeechSwitch() {
  const { engine, choice, setEngine } = useSpeechEngine();
  const options = [[null, "Auto"], ["browser", "Browser"], ["server", "Gemini"]] as const;
  return (
    <fieldset className="mt-3">
      <legend className="mb-1 font-semibold text-ink-muted">Speech · now: {engine === "server" ? "Gemini" : engine === "browser" ? "browser" : "none"}</legend>
      <div className="flex gap-1 rounded-full bg-surface-2 p-1">
        {options.map(([value, label]) => (
          <button key={label} type="button" aria-pressed={choice === value} onClick={() => setEngine(value)} className={cx("min-h-tap flex-1 rounded-full font-medium transition-colors duration-fast", choice === value ? "bg-surface text-ink shadow-sm" : "text-ink-muted")}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Development-only quick switchers for theme and language. On a phone it's
 * pinned to the right edge, vertically centred: every real corner is taken by
 * app UI (back button, header actions, mic dock). On desktop it drops to the
 * lower right, clear of side-panel content. Off by default: theme and language
 * live in Settings. Turn it on while developing with NEXT_PUBLIC_DEV_CORNER=on.
 */
export function DevCorner() {
  const [open, setOpen] = useState(false);
  // const { theme, setTheme } = useTheme(); // dark mode switched off
  const { locale, setLocale, t } = useLocale();

  if (process.env.NEXT_PUBLIC_DEV_CORNER !== "on") return null;

  return (
    <div
      className="fixed top-1/2 right-[var(--safe-right)] z-50 flex -translate-y-1/2 flex-row-reverse items-center gap-2 lg:top-auto lg:bottom-6 lg:translate-y-0 lg:items-end"
    >
      {open && (
        <div
          id="dev-corner-panel"
          className="w-64 rounded-lg border border-line bg-surface p-3 text-sm shadow-lg"
        >
          {/* Dark mode is switched off for now.
          <fieldset>
            <legend className="mb-1 font-semibold text-ink-muted">{t.dev.theme}</legend>
            <div className="flex gap-1 rounded-full bg-surface-2 p-1">
              {themes.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={theme === option}
                  onClick={() => setTheme(option)}
                  className={cx(
                    "min-h-tap flex-1 rounded-full font-medium transition-colors duration-fast",
                    theme === option ? "bg-surface text-ink shadow-sm" : "text-ink-muted",
                  )}
                >
                  {t.dev[option]}
                </button>
              ))}
            </div>
          </fieldset>
          */}

          <label className="mt-0 block">
            <span className="mb-1 block font-semibold text-ink-muted">{t.dev.language}</span>
            <select
              value={locale}
              onChange={(e) => isLocale(e.target.value) && setLocale(e.target.value)}
              className="min-h-tap w-full rounded-md border border-line bg-surface px-3 text-ink"
            >
              {locales.map((code) => (
                <option key={code} value={code}>
                  {localeNames[code]} ({code})
                </option>
              ))}
            </select>
          </label>

          <SpeechSwitch />

          <nav aria-label={t.index.screensHeading} className="mt-3">
            <p className="mb-1 font-semibold text-ink-muted">{t.index.screensHeading}</p>
            <div className="grid grid-cols-2 gap-1">
              {[["/welcome","welcome"],["/level-test","levelTest"],["/home","home"],["/conversation","conversation"],["/report","report"],["/paywall","paywall"],["/install","install"],["/open-in-browser","openInBrowser"]].map(([href,key]) => (
                <Link key={href} href={href} className="flex min-h-tap items-center rounded-md bg-surface-2 px-2 text-xs font-semibold text-ink hover:bg-primary-soft">
                  {t.screens[key as keyof typeof t.screens]}
                </Link>
              ))}
              {[["/onboarding","Onboarding"],["/course","Course"],["/lesson","Lesson"],["/checkpoint","Checkpoint"],["/review","Review"],["/progress","Progress"]].map(([href,label]) => (
                <Link key={href} href={href} className="flex min-h-tap items-center rounded-md bg-primary-soft px-2 text-xs font-semibold text-ink hover:bg-surface-2">{label}</Link>
              ))}
              <Link href="/gallery" className="col-span-2 flex min-h-tap items-center rounded-md bg-surface-2 px-2 text-xs font-semibold text-ink hover:bg-primary-soft">
                {t.gallery.title}
              </Link>
            </div>
          </nav>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="dev-corner-panel"
        aria-label={open ? t.dev.close : t.dev.open}
        className="grid size-tap place-items-center rounded-l-full border border-r-0 border-line bg-surface text-ink opacity-80 shadow-md hover:opacity-100"
      >
        <Icon name={open ? "close" : "settings"} />
      </button>
    </div>
  );
}
