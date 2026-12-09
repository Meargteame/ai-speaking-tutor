import { en, type Dictionary } from "./en";
import { es } from "./es";
import { id } from "./id";
import { pt } from "./pt";
import { vi } from "./vi";

export type { Dictionary };

export const locales = ["en", "pt", "es", "id", "vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Names shown in language pickers, written in their own language. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  pt: "Português",
  es: "Español",
  id: "Bahasa Indonesia",
  vi: "Tiếng Việt",
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt, es, id, vi };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
