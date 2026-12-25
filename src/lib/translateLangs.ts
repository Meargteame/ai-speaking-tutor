/*
 * The languages the translator offers: every language with a course or a course outline (content/outlines),
 * then the app's other interface languages.
 */
export const translateLangs = {
  en: { name: "English", locale: "en-US" },
  es: { name: "Spanish", locale: "es-ES" },
  fr: { name: "French", locale: "fr-FR" },
  de: { name: "German", locale: "de-DE" },
  it: { name: "Italian", locale: "it-IT" },
  pt: { name: "Portuguese", locale: "pt-BR" },
  ja: { name: "Japanese", locale: "ja-JP" },
  id: { name: "Indonesian", locale: "id-ID" },
  vi: { name: "Vietnamese", locale: "vi-VN" },
} as const;

export type TranslateLang = keyof typeof translateLangs;

export const isTranslateLang = (v: unknown): v is TranslateLang => typeof v === "string" && Object.hasOwn(translateLangs, v);
