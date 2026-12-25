"use client";

import { useLocale } from "@/hooks/useLocale";
// Dark mode is switched off for now.
// import { useThemePreference } from "@/hooks/useTheme";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { Chips, Row, Section } from "./shared";

export function AppearanceSection() {
  // const themePref = useThemePreference(); // dark mode switched off
  const { locale, setLocale } = useLocale();
  return (
    <Section id="appearance" title="Appearance">
      {/* Dark mode is switched off for now.
      <Row label="Theme">
        <Segmented label="Theme" value={themePref.preference} onChange={themePref.setPreference} options={[{ v: "light", l: "Light" }, { v: "dark", l: "Dark" }, { v: "system", l: "System" }]} />
      </Row>
      */}
      <Row label="App language" hint="The language of buttons and menus" stack>
        <Chips label="App language" value={locale} onChange={(l) => setLocale(l as Locale)} options={locales.map((l) => ({ v: l as string, l: localeNames[l] }))} />
      </Row>
    </Section>
  );
}
