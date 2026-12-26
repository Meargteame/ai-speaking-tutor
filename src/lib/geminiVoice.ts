import type { BuddyKind } from "@/components/buddy/Buddy";
import { logCall } from "@/lib/aiLog";
import { VOICE_MODEL, voiceRequest } from "@/lib/voices";

/*
 * Has Gemini say a line in a character's voice, passing the sound on while it
 * is still being made (bare samples, see pcm.ts). Server only.
 */

/** US dollars per audio token (25 a second): the price from January 2027, half that before. */
const USD_PER_TOKEN = 18 / 1_000_000;
const FIRST_SOUND_MS = 8_000; // measured: about 1 second
const WHOLE_LINE_MS = 40_000;

type Piece = { candidates?: { content?: { parts?: { inlineData?: { data?: string } }[] } }[]; usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number }; error?: { message?: string } };

/** The JSON messages in a server-sent event stream. */
async function* messages(body: ReadableStream<Uint8Array>): AsyncGenerator<Piece> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    text += done ? decoder.decode() + "\n" : decoder.decode(value, { stream: true });
    const lines = text.split(/\r?\n/);
    text = lines.pop() ?? "";
    for (const l of lines) if (l.startsWith("data:")) yield JSON.parse(l.slice(5)) as Piece;
    if (done) return;
  }
}

/** Resolves once the first sound is here, or to null if Gemini can't: the app then uses the browser's voice. */
export async function geminiSay(key: string, line: { text: string; locale: string; who: BuddyKind; slow: boolean }): Promise<ReadableStream<Uint8Array> | null> {
  const started = Date.now();
  const stop = new AbortController();
  let timer = setTimeout(() => stop.abort(new Error("no sound in time")), FIRST_SOUND_MS);
  let tokensIn = 0, tokensOut = 0;
  let over = false;
  const finish = (error?: string) => {
    if (over) return;
    over = true;
    clearTimeout(timer);
    if (error) console.error(`speak: ${error}`);
    logCall({ feature: "speak", provider: "gemini", model: VOICE_MODEL, inputTokens: tokensIn, outputTokens: tokensOut, ms: Date.now() - started, ok: !error, error, costUsd: tokensOut * USD_PER_TOKEN });
  };
  const why = (e: unknown) => `failed: ${e instanceof Error ? e.message : "no answer"}`;
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${VOICE_MODEL}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify(voiceRequest(line.who, line.text, line.slow ? "slow" : "normal", line.locale)),
      signal: stop.signal,
    });
    if (!res.ok || !res.body) {
      const data = (await res.json().catch(() => ({}))) as Piece;
      const kind = [401, 402, 403, 404].includes(res.status) ? "not-configured" : res.status === 429 ? "busy" : "failed";
      finish(`${kind}: HTTP ${res.status} ${data.error?.message ?? ""}`.trim());
      return null;
    }
    const all = messages(res.body);
    /** The next bit of sound, or null at the end. */
    const next = async (): Promise<Uint8Array | null> => {
      for (;;) {
        const { done, value } = await all.next();
        if (done) return null;
        if (value.error) throw new Error(value.error.message ?? "Gemini stopped");
        tokensIn = value.usageMetadata?.promptTokenCount ?? tokensIn;
        tokensOut = value.usageMetadata?.candidatesTokenCount ?? tokensOut;
        const sound = value.candidates?.[0]?.content?.parts?.flatMap((p) => (p.inlineData?.data ? [Buffer.from(p.inlineData.data, "base64")] : [])) ?? [];
        if (sound.length) return new Uint8Array(Buffer.concat(sound));
      }
    };
    let first = await next();
    if (!first) { finish("failed: no audio in the answer"); return null; }
    clearTimeout(timer);
    timer = setTimeout(() => stop.abort(new Error("the line took too long")), WHOLE_LINE_MS);
    return new ReadableStream<Uint8Array>({
      async pull(out) {
        try {
          const piece = first ?? (await next());
          first = null;
          if (piece) out.enqueue(piece);
          else { finish(); out.close(); }
        } catch (e) {
          finish(why(e));
          out.error(e);
        }
      },
      cancel() { finish(); stop.abort(); }, // the learner moved on
    });
  } catch (e) {
    finish(why(e));
    return null;
  }
}
