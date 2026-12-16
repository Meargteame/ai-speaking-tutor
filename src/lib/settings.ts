import { pool } from "@/lib/db";
import { resolveSettings, type SettingKey, type Source, type Values } from "@/lib/settingsRules";

/*
 * Live app settings: console values from "appSetting", over .env, over defaults.
 * Kept in memory and re-read at most every 15 seconds, so a change made in the
 * console reaches every server within about that long. If the table is missing
 * or the database is down, .env and defaults are used.
 */

const TTL = 15_000;
type Cache = { at: number; saved: Record<string, unknown>; ok: boolean };
const g = globalThis as unknown as { talklySettings?: Cache; talklySettingsLoad?: Promise<void> };

/** Re-reads saved settings if the copy in memory is old. Call (await) before using settings() in a request. */
export async function loadSettings(force = false): Promise<void> {
  if (!force && g.talklySettings && Date.now() - g.talklySettings.at < TTL) return;
  if (!force && g.talklySettingsLoad) return g.talklySettingsLoad;
  g.talklySettingsLoad = pool
    .query<{ key: string; value: unknown }>(`select "key", "value" from "appSetting"`)
    .then(({ rows }) => { g.talklySettings = { at: Date.now(), saved: Object.fromEntries(rows.map((r) => [r.key, r.value])), ok: true }; })
    .catch(() => { g.talklySettings = { at: Date.now(), saved: g.talklySettings?.saved ?? {}, ok: false }; })
    .finally(() => { g.talklySettingsLoad = undefined; });
  return g.talklySettingsLoad;
}

/** The current settings (from the last load; .env and defaults if none yet). */
export function settings(): Values {
  return resolveSettings(g.talklySettings?.saved ?? {}, process.env).values;
}

/** Settings plus where each value came from, and whether the table could be read. */
export async function settingsReport(): Promise<{ values: Values; source: Record<SettingKey, Source>; tableOk: boolean }> {
  await loadSettings(true);
  return { ...resolveSettings(g.talklySettings?.saved ?? {}, process.env), tableOk: g.talklySettings?.ok ?? false };
}
