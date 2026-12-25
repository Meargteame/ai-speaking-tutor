/** The sections of Settings, each with its own page: /settings/<id>. */
export const SETTINGS_SECTIONS = [
  { id: "account", label: "Account", title: "Account" },
  { id: "learning", label: "Learning", title: "Learning" },
  { id: "reminders", label: "Reminders", title: "Reminders" },
  { id: "sound", label: "Sound", title: "Sound" },
  { id: "appearance", label: "Appearance", title: "Appearance" },
  { id: "memory", label: "Memory", title: "What Maya remembers" },
  { id: "progress", label: "Progress", title: "Start the course again" },
] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTIONS)[number]["id"];

export const settingsHref = (id: SettingsSectionId) => `/settings/${id}`;

/** Old links such as /settings#reminders: the page that section now lives on, or null. */
export function routeForHash(hash: string): string | null {
  const id = hash.replace(/^#/, "").toLowerCase();
  const s = SETTINGS_SECTIONS.find((x) => x.id === id);
  return s ? settingsHref(s.id) : null;
}

/** The section a pathname belongs to (/settings/learning -> "learning"), or null for /settings itself. */
export function sectionOfPath(pathname: string | null): SettingsSectionId | null {
  const m = /^\/settings\/([^/]+)\/?$/.exec(pathname ?? "");
  return SETTINGS_SECTIONS.find((s) => s.id === m?.[1])?.id ?? null;
}
