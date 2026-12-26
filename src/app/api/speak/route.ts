import type { BuddyKind } from "@/components/buddy/Buddy";
import { geminiSay } from "@/lib/geminiVoice";
import { clientAddress, rateLimiter } from "@/lib/rateLimit";
import { translateLangs } from "@/lib/translateLangs";
import { aiGate } from "@/lib/usage";
import { CAST } from "@/lib/voices";

/*
 * Speaks a line we have no recording of (an AI reply, a translation, the
 * learner's name) with Gemini, in the character's own voice.
 *
 *   POST { text, lang: "es-ES", who: "maya", slow } -> the sound as it is made (bare samples, see src/lib/pcm.ts)
 *   429 or 503 when it can't: the app uses the browser's voice instead
 *
 * Needs GEMINI_API_KEY (or GOOGLE_API_KEY). Counts towards a daily voice
 * allowance of its own, so listening never uses up the speaking checks.
 */
const MAX_CHARS = 400;
const LOCALES = new Set<string>(Object.values(translateLangs).map((l) => l.locale)); // includes every course's
const allowed = rateLimiter(300); // burst guard per server instance; the real cap is the daily allowance

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!key) return Response.json({ error: "Can’t speak that right now." }, { status: 503 });
  if (!allowed(clientAddress(request))) return Response.json({ error: "Too many lines in a short time." }, { status: 429 });

  const b = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const text = typeof b.text === "string" ? b.text.trim() : "";
  const locale = String(b.lang), who = String(b.who);
  if (!text || !LOCALES.has(locale) || !Object.hasOwn(CAST, who)) return Response.json({ error: "Send text, a language and a character." }, { status: 400 });
  if (text.length > MAX_CHARS) return Response.json({ error: "That line is too long." }, { status: 413 });

  const gate = await aiGate("voice");
  if (!gate.ok) return gate.response;
  const sound = await geminiSay(key, { text, locale, who: who as BuddyKind, slow: b.slow === true });
  if (!sound) return Response.json({ error: "Can’t speak that right now." }, { status: 502 });
  return new Response(sound, { headers: { "Content-Type": "audio/l16;rate=24000;channels=1", "Cache-Control": "private, no-store, no-transform", "X-Accel-Buffering": "no" } });
}
