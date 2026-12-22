import { settings } from "@/lib/settings";
import { pool } from "@/lib/db";

/*
 * Cost and error log for AI calls (table "aiCall", db/ai_log.sql).
 * Never blocks or breaks a request: if the table is missing or the DB is down,
 * the row is dropped (and a warning printed once).
 */

/** US dollars per million tokens. Claude from Anthropic's price list; Gemini set in the console Settings or .env.local. */
const PRICES: Record<string, { in: number; out: number }> = {
  "claude-opus-5-5": { in: 4, out: 20 },
  "claude-sonnet-5-5": { in: 2, out: 10 },
  "claude-haiku-5-5": { in: 0.1, out: 0.5 },
};

export function priceOf(model: string): { in: number; out: number } | null {
  if (PRICES[model]) return PRICES[model];
  if (model.startsWith("gemini")) {
    const { geminiPriceIn: i, geminiPriceOut: o } = settings();
    return i != null && o != null ? { in: i, out: o } : null;
  }
  return null;
}

/**
 * Dollars for one call. `inputTokens` counts every input token, cached ones included.
 * Claude bills a cached read at a tenth of the input price and a cache write at 1.25 times.
 */
export function costOf(model: string, inputTokens: number, outputTokens: number, cacheRead = 0, cacheWrite = 0): number | null {
  const p = priceOf(model);
  if (!p) return null;
  const plain = Math.max(0, inputTokens - cacheRead - cacheWrite);
  return (plain * p.in + cacheRead * p.in * 0.1 + cacheWrite * p.in * 1.25 + outputTokens * p.out) / 1_000_000;
}

export type CallRow = { feature: string; provider: string; model: string; inputTokens: number; outputTokens: number; /** Input tokens read from or written to the prompt cache (already counted in inputTokens). */ cacheRead?: number; cacheWrite?: number; ms: number; ok: boolean; error?: string; /** For services billed by time, not tokens. */ costUsd?: number | null };

/** Azure pronunciation assessment, US dollars per audio hour (standard speech-to-text rate; check it against your Azure bill). */
export const AZURE_SPEECH_PER_HOUR = 1;

let warned = false;
/** Writes not yet finished, so a script can wait for them before it exits (flushAiLog). */
const pending = new Set<Promise<unknown>>();

export function logCall(r: CallRow) {
  const cost = r.costUsd !== undefined ? r.costUsd : costOf(r.model, r.inputTokens, r.outputTokens, r.cacheRead, r.cacheWrite);
  if (process.env.AI_LOG_DEBUG) console.log("aiLog", JSON.stringify({ ...r, costUsd: cost }));
  if (!process.env.DATABASE_URL) return;
  const write = pool.query(
    'insert into "aiCall" ("feature","provider","model","inputTokens","outputTokens","ms","ok","error","costUsd") values ($1,$2,$3,$4,$5,$6,$7,$8,$9)',
    [r.feature, r.provider, r.model, r.inputTokens, r.outputTokens, Math.round(r.ms), r.ok, r.error?.slice(0, 200) ?? null, cost],
  ).catch((e: unknown) => {
    if (!warned) { warned = true; console.warn(`aiLog: not recording AI calls (${(e as Error).message}). Run db/ai_log.sql.`); }
  });
  pending.add(write);
  void write.finally(() => pending.delete(write));
}

/** Waits for every AI call record still being written. For scripts, before they exit. */
export async function flushAiLog() {
  await Promise.allSettled([...pending]);
}
