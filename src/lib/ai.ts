import { ChatAnthropic } from "@langchain/anthropic";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { JsonOutputParser, StringOutputParser } from "@langchain/core/output_parsers";
import { toJsonSchema } from "@langchain/core/utils/json_schema";
import { transformJSONSchema } from "@anthropic-ai/sdk/lib/transform-json-schema";
import { SystemMessage } from "@langchain/core/messages";
import type { LLMResult } from "@langchain/core/outputs";
import type { z } from "zod";
import { logCall } from "@/lib/aiLog";
import { loadSettings, settings } from "@/lib/settings";

/*
 * One place for every AI call, built on LangChain.
 * - Every call returns a typed object that matches a zod schema (structured
 *   output), so routes never parse free text.
 * - Production: Claude goes first, Gemini is the backup (AI_PROVIDER=gemini swaps them).
 * - Development: the cheapest Gemini model only, so testing never bills Claude.
 *   AI_PROVIDER=claude (or =gemini) in .env.local turns the normal pair back on.
 *   A provider is used only if its key is set; if it fails (bad key, no credit,
 *   busy, broken output) the other one is tried.
 * Keys stay on the server and are never logged.
 */
export type AiKind = "not-configured" | "busy" | "refused" | "failed";
export class AiError extends Error {
  constructor(public kind: AiKind, message?: string) { super(message ?? kind); }
}

type Provider = "claude" | "gemini";
const geminiKey = () => process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const isDev = () => process.env.NODE_ENV !== "production";
const CLAUDE_MODEL = () => process.env.CLAUDE_MODEL || "claude-opus-5-5";
/** Development uses Gemini 3.1 Flash Lite, the model the team chose for dev. If Google retires it, set GEMINI_MODEL. */
const GEMINI_MODEL = () => process.env.GEMINI_MODEL || (isDev() ? "gemini-3.1-flash-lite" : "gemini-3.5-flash");

/** Which providers to try, in order, given the keys that are set. */
export function aiPlan() {
  const have: Record<Provider, boolean> = { claude: !!process.env.ANTHROPIC_API_KEY, gemini: !!geminiKey() };
  const pref = settings().aiProvider; // "auto" unless set in the console or AI_PROVIDER
  const wanted: Provider[] = pref === "gemini" ? ["gemini", "claude"] : pref === "claude" ? ["claude", "gemini"] : isDev() ? ["gemini"] : ["claude", "gemini"];
  return { order: wanted.filter((p) => have[p]), dev: isDev(), claudeModel: CLAUDE_MODEL(), geminiModel: GEMINI_MODEL(), have };
}

/** `fast`: no thinking (Claude), for simple yes/no checks where speed matters most. */
/** How hard Claude thinks. Live features stay on "low"; offline jobs such as drafting content can ask for more. */
type Effort = "low" | "medium" | "high";

function model(p: Provider, maxTokens: number, name = modelName(p), fast = false, effort: Effort = "low") {
  return p === "claude"
    ? new ChatAnthropic({ model: name, maxTokens, maxRetries: 1, outputConfig: { effort }, ...(fast ? { thinking: { type: "disabled" as const } } : {}) })
    : new ChatGoogleGenerativeAI({ model: name, apiKey: geminiKey(), maxOutputTokens: Math.max(maxTokens, 2000), maxRetries: 1, temperature: 0.6 });
}

const modelName = (p: Provider) => (p === "claude" ? CLAUDE_MODEL() : GEMINI_MODEL());

/** Counts tokens and time for one provider attempt, then writes it to the AI call log. */
function meter(feature: string, p: Provider, name = modelName(p)) {
  const start = Date.now();
  const tokens = { in: 0, out: 0, cacheRead: 0, cacheWrite: 0 };
  const callbacks = [{
    handleLLMEnd(out: LLMResult) {
      for (const g of out.generations.flat()) {
        const u = (g as { message?: { usage_metadata?: { input_tokens?: number; output_tokens?: number; input_token_details?: { cache_read?: number; cache_creation?: number } } } }).message?.usage_metadata;
        if (u) {
          tokens.in += u.input_tokens ?? 0; tokens.out += u.output_tokens ?? 0;
          tokens.cacheRead += u.input_token_details?.cache_read ?? 0; tokens.cacheWrite += u.input_token_details?.cache_creation ?? 0;
        }
      }
    },
  }];
  const done = (ok: boolean, error?: AiError) =>
    logCall({ feature, provider: p, model: name, inputTokens: tokens.in, outputTokens: tokens.out, cacheRead: tokens.cacheRead, cacheWrite: tokens.cacheWrite, ms: Date.now() - start, ok, error: error ? `${error.kind}: ${error.message}` : undefined });
  return { callbacks, done };
}

/**
 * The system prompt as the provider wants it. Claude is told to cache it: the same
 * long instructions (a language profile, the taught words, the rules) are sent on
 * every call of a feature, and a cached read costs a tenth of a normal input token.
 * Prompts under the model's minimum (about 4,000 tokens on Opus) simply aren't cached, which is harmless.
 */
function systemFor(p: Provider, system: string) {
  return p === "claude" ? new SystemMessage({ content: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }] }) : (["system", system] as ["system", string]);
}

/** Map any provider error onto the four kinds the routes understand. */
function classify(e: unknown): AiError {
  if (e instanceof AiError) return e;
  const err = e as { status?: number; lc_error_code?: string; message?: string; name?: string };
  const status = err.status ?? 0;
  const msg = String(err.message ?? "");
  if (status === 401 || status === 402 || status === 403 || status === 404 || err.lc_error_code === "MODEL_AUTHENTICATION") return new AiError("not-configured", `status ${status || err.lc_error_code}`);
  if (status === 429 || err.lc_error_code === "MODEL_RATE_LIMIT") return new AiError("busy", "rate limited");
  if (/refus|SAFETY|blocked/i.test(msg)) return new AiError("refused");
  return new AiError("failed", `${err.name ?? "error"}${msg ? `: ${msg.slice(0, 200)}` : ""}`);
}

/**
 * Ask for a structured answer. The model must return an object matching `schema`.
 * Throws AiError (not-configured / busy / refused / failed).
 * `claude` pins one feature to a specific Claude model, tried first even in
 * development (e.g. Haiku for fast speaking checks), with the usual plan as fallback.
 */
export async function generate<S extends z.ZodType>(schema: S, system: string, user: string, opts: { name: string; maxTokens?: number; claude?: string; fast?: boolean; effort?: Effort }): Promise<z.infer<S>> {
  await loadSettings();
  const plan = aiPlan();
  const order: Provider[] = opts.claude && plan.have.claude ? ["claude", ...plan.order.filter((p) => p !== "claude")] : plan.order;
  if (order.length === 0) throw new AiError("not-configured", "no AI key set");
  let first: AiError | null = null;
  for (const p of order) {
    const name = p === "claude" && opts.claude ? opts.claude : modelName(p);
    const m = meter(opts.name, p, name);
    try {
      const runnable = model(p, opts.maxTokens ?? 1500, name, opts.fast, opts.effort).withStructuredOutput(schema, { name: opts.name, ...(p === "claude" ? { method: "jsonSchema" as const } : {}) });
      const out = await runnable.invoke([systemFor(p, system), ["user", user]], { callbacks: m.callbacks });
      const parsed = schema.safeParse(out);
      if (parsed.success) { m.done(true); return parsed.data as z.infer<S>; }
      throw new AiError("failed", `${p} returned the wrong shape`);
    } catch (e) {
      const err = classify(e);
      m.done(false, err);
      if (err.kind === "refused") throw err; // a refusal isn't a provider problem
      console.error(`ai: ${p} failed on ${opts.name} (${err.kind}: ${err.message})`);
      first ??= err;
    }
  }
  throw first ?? new AiError("failed");
}

/**
 * Like generate, but yields the answer as it is written: partial objects first,
 * then the validated whole one. Falls back to the next provider only if the
 * first failed before sending anything (once text is on screen we can't switch).
 */
export async function* streamGenerate<S extends z.ZodType>(schema: S, system: string, user: string, opts: { name: string; maxTokens?: number }): AsyncGenerator<{ partial: Partial<z.infer<S>> } | { final: z.infer<S> }> {
  await loadSettings();
  const { order } = aiPlan();
  if (order.length === 0) throw new AiError("not-configured", "no AI key set");
  let first: AiError | null = null;
  for (const p of order) {
    let sent = false;
    const m = meter(opts.name, p);
    try {
      // Structured output only hands back the finished object, so stream the raw JSON
      // text instead and parse it as it grows. Claude is held to the schema natively;
      // Gemini gets JSON mode plus the schema in the prompt. Either way it's checked at the end.
      const json = toJsonSchema(schema) as Record<string, unknown>;
      const max = opts.maxTokens ?? 1500;
      const runnable = p === "claude"
        ? new ChatAnthropic({ model: CLAUDE_MODEL(), maxTokens: max, maxRetries: 1, outputConfig: { effort: "low", format: { type: "json_schema", schema: transformJSONSchema(json) } } }).pipe(new StringOutputParser()).pipe(new JsonOutputParser())
        : new ChatGoogleGenerativeAI({ model: GEMINI_MODEL(), apiKey: geminiKey(), maxOutputTokens: Math.max(max, 2000), maxRetries: 1, temperature: 0.6, json: true }).pipe(new StringOutputParser()).pipe(new JsonOutputParser());
      const sys = p === "claude" ? system : `${system}\n\nReply with ONE JSON object only, matching this JSON schema:\n${JSON.stringify(json)}`;
      let last: unknown = null;
      for await (const chunk of await runnable.stream([systemFor(p, sys), ["user", user]], { callbacks: m.callbacks })) {
        last = chunk;
        sent = true;
        yield { partial: chunk as Partial<z.infer<S>> };
      }
      const parsed = schema.safeParse(last);
      if (parsed.success) { m.done(true); yield { final: parsed.data as z.infer<S> }; return; }
      throw new AiError("failed", `${p} returned the wrong shape`);
    } catch (e) {
      const err = classify(e);
      m.done(false, err);
      if (err.kind === "refused" || sent) throw err;
      console.error(`ai: ${p} failed on ${opts.name} (${err.kind}: ${err.message})`);
      first ??= err;
    }
  }
  throw first ?? new AiError("failed");
}

/** The HTTP response for an AI failure, so every route answers the same way. */
export function aiFailure(e: unknown) {
  const kind = e instanceof AiError ? e.kind : "failed";
  if (kind === "not-configured") return Response.json({ error: "not-configured" }, { status: 503 });
  if (kind === "busy") return Response.json({ error: "busy" }, { status: 429 });
  if (kind === "refused") return Response.json({ error: "refused" }, { status: 422 });
  return Response.json({ error: "failed" }, { status: 502 });
}
