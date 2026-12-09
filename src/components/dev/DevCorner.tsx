"use client";

import { useState } from "react";
import { themes, useTheme } from "@/hooks/useTheme";
import { useLocale } from "@/hooks/useLocale";
import { isLocale, localeNames, locales } from "@/lib/i18n";
import { cx } from "@/lib/cx";

/**
 * Development-only quick switchers for theme and language. Pinned to the
 * right edge, vertically centred: every real corner of a phone screen is
 * taken by app UI (back button, header actions, mic dock, bottom nav).
 * Hide it by setting NEXT_PUBLIC_DEV_CORNER=off.
 */
export function DevCorner() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();

  if (process.env.NEXT_PUBLIC_DEV_CORNER === "off") return null;

  return (
    <div
      className="fixed top-1/2 right-[var(--safe-right)] z-50 flex -translate-y-1/2 flex-row-reverse items-center gap-2"
    >
      {open && (
        <div
          id="dev-corner-panel"
          className="w-64 rounded-lg border border-line bg-surface p-3 text-sm shadow-lg"
        >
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

          <label className="mt-3 block">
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
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="dev-corner-panel"
        aria-label={open ? t.dev.close : t.dev.open}
        className="size-tap rounded-l-full border border-r-0 border-line bg-surface text-lg text-ink opacity-80 shadow-md hover:opacity-100"
      >
        <span aria-hidden="true">{open ? "✕" : "⚙"}</span>
      </button>
    </div>
  );
}
