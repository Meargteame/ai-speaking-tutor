/*
 * The settings an admin can change from the console, and how each one is read:
 * the console's saved value wins, then the .env variable, then the default.
 * Pure (no database), so it can be tested and imported anywhere.
 */

type Def =
  | { kind: "int"; env: string; def: number; min: number; max: number }
  | { kind: "money"; env: string; def: number | null; min: number; max: number }
  | { kind: "choice"; env: string; def: string; options: readonly string[] }
  | { kind: "onoff"; env: string; def: boolean }
  | { kind: "emails"; env: null; def: string[] };

export const SETTINGS = {
  aiLimitGuest: { kind: "int", env: "AI_LIMIT_GUEST", def: 40, min: 0, max: 100_000 },
  aiLimitFree: { kind: "int", env: "AI_LIMIT_FREE", def: 150, min: 0, max: 100_000 },
  aiLimitPremium: { kind: "int", env: "AI_LIMIT_PREMIUM", def: 1500, min: 0, max: 100_000 },
  aiProvider: { kind: "choice", env: "AI_PROVIDER", def: "auto", options: ["auto", "claude", "gemini"] },
  geminiPriceIn: { kind: "money", env: "GEMINI_PRICE_IN", def: null, min: 0, max: 1000 },
  geminiPriceOut: { kind: "money", env: "GEMINI_PRICE_OUT", def: null, min: 0, max: 1000 },
  dailyBudgetUsd: { kind: "money", env: "AI_DAILY_BUDGET_USD", def: 5, min: 0.01, max: 1_000_000 },
  budgetStopPercent: { kind: "int", env: "AI_BUDGET_STOP_PERCENT", def: 200, min: 100, max: 10_000 },
  freeTalkOpen: { kind: "onoff", env: "FREE_TALK_OPEN", def: false },
  extraAdmins: { kind: "emails", env: null, def: [] },
} as const satisfies Record<string, Def>;

export type SettingKey = keyof typeof SETTINGS;

export const SETTING_LABELS: Record<SettingKey, string> = {
  aiLimitGuest: "Guest limit", aiLimitFree: "Free account limit", aiLimitPremium: "Premium limit",
  aiProvider: "AI provider", geminiPriceIn: "Gemini input price", geminiPriceOut: "Gemini output price",
  dailyBudgetUsd: "Daily AI budget", budgetStopPercent: "Stop AI at", freeTalkOpen: "Free talk for everyone", extraAdmins: "Admins",
};
export type Values = {
  aiLimitGuest: number; aiLimitFree: number; aiLimitPremium: number;
  aiProvider: "auto" | "claude" | "gemini";
  geminiPriceIn: number | null; geminiPriceOut: number | null; dailyBudgetUsd: number; budgetStopPercent: number;
  freeTalkOpen: boolean; extraAdmins: string[];
};
export type Source = "console" | "env" | "default";

const EMAIL = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/;

/**
 * Turns raw input (a form field, an env string, or a stored JSON value) into a
 * valid value, or an error message. Empty input means "no value" (undefined).
 */
export function parseSetting(key: SettingKey, raw: unknown): { value?: unknown; error?: string } {
  const d: Def = SETTINGS[key];
  if (raw == null || (typeof raw === "string" && raw.trim() === "")) return {};
  switch (d.kind) {
    case "int":
    case "money": {
      const n = typeof raw === "number" ? raw : Number(String(raw).trim().replace(/^\$/, ""));
      if (!Number.isFinite(n)) return { error: "Must be a number." };
      if (d.kind === "int" && !Number.isInteger(n)) return { error: "Must be a whole number." };
      if (n < d.min || n > d.max) return { error: `Must be between ${d.min} and ${d.max.toLocaleString("en-US")}.` };
      return { value: n };
    }
    case "choice": {
      const s = String(raw).trim().toLowerCase();
      return d.options.includes(s) ? { value: s } : { error: `Must be one of: ${d.options.join(", ")}.` };
    }
    case "onoff": {
      if (typeof raw === "boolean") return { value: raw };
      const s = String(raw).trim().toLowerCase();
      return s === "on" || s === "true" ? { value: true } : s === "off" || s === "false" ? { value: false } : { error: "Must be on or off." };
    }
    case "emails": {
      const list = Array.isArray(raw) ? raw.map(String) : String(raw).split(/[\s,;]+/);
      const emails = [...new Set(list.map((s) => s.trim().toLowerCase()).filter(Boolean))];
      const bad = emails.find((e) => !EMAIL.test(e));
      if (bad) return { error: `“${bad}” isn’t an email address.` };
      if (emails.length > 50) return { error: "At most 50 emails." };
      return { value: emails };
    }
  }
}

/** Every setting's effective value and where it came from. Invalid stored or env values fall through to the next source. */
export function resolveSettings(saved: Partial<Record<string, unknown>>, env: Record<string, string | undefined>): { values: Values; source: Record<SettingKey, Source> } {
  const values = {} as Record<SettingKey, unknown>;
  const source = {} as Record<SettingKey, Source>;
  for (const key of Object.keys(SETTINGS) as SettingKey[]) {
    const d: Def = SETTINGS[key];
    const fromDb = key in saved ? parseSetting(key, saved[key]) : {};
    const fromEnv = d.env ? parseSetting(key, env[d.env]) : {};
    if (fromDb.value !== undefined) { values[key] = fromDb.value; source[key] = "console"; }
    else if (fromEnv.value !== undefined) { values[key] = fromEnv.value; source[key] = "env"; }
    else { values[key] = d.def; source[key] = "default"; }
  }
  return { values: values as Values, source };
}
