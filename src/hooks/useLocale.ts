"use client";

import { useSyncExternalStore } from "react";
import { createHtmlAttributeStore, STORAGE_KEYS } from "@/lib/htmlAttributeStore";
import { defaultLocale, dictionaries, isLocale, type Locale } from "@/lib/i18n";

const localeStore = createHtmlAttributeStore<Locale>({
  attribute: "lang",
  storageKey: STORAGE_KEYS.locale,
  fallback: defaultLocale,
  isValid: isLocale,
});

/**
 * Current locale (from <html lang>, so screen readers pick the right voice)
 * plus its dictionary. Usage: `const { t } = useLocale(); t.screens.home`.
 */
export function useLocale() {
  const locale = useSyncExternalStore(
    localeStore.subscribe,
    localeStore.get,
    localeStore.getServerSnapshot,
  );
  return { locale, setLocale: localeStore.set, t: dictionaries[locale] };
}
