import type { Phrase } from "@/lib/course/types";

/*
 * The learner's base language: the language the English course explains itself
 * in. Only the English course uses it (every other course is taught in
 * English). See content/outlines/base-language.md.
 *
 * Pure, with no browser code, so the drafter scripts and the tests can import it.
 */

/** The first supported base languages. `en` is the fallback: the course's own `en` text. */
export const BASE_LANGS = ["es", "fr", "it", "de", "pt-br"] as const;
export type BaseLang = (typeof BASE_LANGS)[number];

export const BASE_NAMES: Record<BaseLang, { name: string; own: string }> = {
  es: { name: "Spanish", own: "Español" },
  fr: { name: "French", own: "Français" },
  it: { name: "Italian", own: "Italiano" },
  de: { name: "German", own: "Deutsch" },
  "pt-br": { name: "Portuguese (Brazil)", own: "Português do Brasil" },
};

export const DEFAULT_BASE: BaseLang = "es";

/** Where this device remembers the learner's base language. */
export const BASE_STORAGE_KEY = "talkly-base";

export const isBaseLang = (v: unknown): v is BaseLang => typeof v === "string" && (BASE_LANGS as readonly string[]).includes(v);

/**
 * A phrase's meaning for a learner. A phrase may carry `tr`, its meaning in each
 * base language; with no translation yet (or no base language: every course but
 * English) the `en` text is used. That is why the existing courses need no change.
 */
export type WithMeaning = Phrase & { tr?: Partial<Record<BaseLang, string>> };
export const meaningOf = (p: WithMeaning, base?: BaseLang | null): string => (base && p.tr?.[base]) || p.en;
