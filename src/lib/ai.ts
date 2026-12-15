import Anthropic from "@anthropic-ai/sdk";

/*
 * One place for every AI call. Claude is the default; Gemini is the backup, and
 * either can be first (AI_PROVIDER=gemini). A provider is used only if its key
 * is set, and if it fails (bad key, no credit, busy) the other one is tried.
 * Keys stay on the server and are never logged.
 */
export type AiKind = "not-configured" | "busy" | "refused" | "failed";
export class AiError extends Error {
  constructor(public kind: AiKind, message?: string) { super(message ?? kind); }
}

let claude: Anthropic | null = null;

async function askClaude(system: string, user: string, maxTokens: number): Promise<string> {
  try {
    claude ??= new Anthropic();
    const r = await claude.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: maxTokens,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system,
      messages: [{ role: "user", content: user }],
    });
    if (r.stop_reason === "refusal") throw new AiError("refused");
    return r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
  } catch (e) {
    if (e instanceof AiError) throw e;
    if (e instanceof Anthropic.CredentialsError || e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) throw new AiError("not-configured", "anthropic credential rejected");
    if (e instanceof Anthropic.RateLimitError) throw new AiError("busy", "anthropic rate limited");
    throw new AiError("failed", `anthropic: ${e instanceof Anthropic.APIError ? e.status : "error"}`);
  }
}

async function askGemini(system: string, user: string, maxTokens: number): Promise<string> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  let res: Response;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: user }] }],
        generationConfig: { maxOutputTokens: Math.max(maxTokens, 2000), responseMimeType: "application/json", temperature: 0.6 },
      }),
    });
  } catch { throw new AiError("failed", "gemini unreachable"); }
  if (res.status === 401 || res.status === 402 || res.status === 403) throw new AiError("not-configured", `gemini ${res.status}`);
  if (res.status === 429) throw new AiError("busy", "gemini rate limited");
  if (!res.ok) throw new AiError("failed", `gemini ${res.status}`);
  const j = (await res.json()) as { promptFeedback?: { blockReason?: string }; candidates?: { content?: { parts?: { text?: string }[] } }[] };
  if (j.promptFeedback?.blockReason) throw new AiError("refused");
  return (j.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").trim();
}

/** Ask the model for text (our prompts ask for a single JSON object). Throws AiError. */
export async function ask(system: string, user: string, maxTokens = 1500): Promise<string> {
  const have = { claude: !!process.env.ANTHROPIC_API_KEY, gemini: !!process.env.GEMINI_API_KEY };
  const order = (process.env.AI_PROVIDER === "gemini" ? ["gemini", "claude"] : ["claude", "gemini"]).filter((p) => have[p as "claude" | "gemini"]);
  if (order.length === 0) throw new AiError("not-configured", "no AI key set");
  let first: AiError | null = null;
  for (const p of order) {
    try {
      const text = p === "claude" ? await askClaude(system, user, maxTokens) : await askGemini(system, user, maxTokens);
      if (text) return text;
      first ??= new AiError("failed", `${p} returned nothing`);
    } catch (e) {
      const err = e instanceof AiError ? e : new AiError("failed");
      if (err.kind === "refused") throw err; // a refusal isn't a provider problem
      console.error(`ai: ${p} failed (${err.message})`);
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
