import { clientAddress, rateLimiter } from "@/lib/rateLimit";
import { askSpeechServer, hasSpeechServer, SPEECH_LANGS } from "@/lib/speechServer";

/*
 * Speaks a line we have no recording of (an AI reply, a translation, the
 * learner's name) in a character's voice, with our own speech server.
 *
 *   POST { text, lang: "es-ES", who: "maya", slow } -> an MP3
 *   204 when there is no speech server: the app then keeps to the browser's voice
 *   503 when it can't right now: the browser's voice says this one
 */
const MAX_CHARS = 400; // the speech server's own limit
const CAST = new Set(["maya", "pip", "sunny", "momo"]);
const allowed = rateLimiter(600); // per server instance; it costs us nothing per line, but others are waiting too

export async function POST(request: Request) {
  if (!hasSpeechServer()) return new Response(null, { status: 204 });
  if (!allowed(clientAddress(request))) return Response.json({ error: "Too many lines in a short time." }, { status: 429 });

  let b: Record<string, unknown> = {};
  try { b = await request.json(); } catch { /* below */ }
  const text = typeof b?.text === "string" ? b.text.trim() : "";
  const lang = String(b?.lang), who = String(b?.who);
  if (!text || !SPEECH_LANGS.has(lang) || !CAST.has(who)) return Response.json({ error: "Send text, a language and a character." }, { status: 400 });
  if (text.length > MAX_CHARS) return Response.json({ error: "That line is too long." }, { status: 413 });

  const spoken = await askSpeechServer("speak", "", "application/json", JSON.stringify({ text, lang, who, slow: b.slow === true }));
  if (!spoken.ok) return Response.json({ error: "Can’t speak that right now." }, { status: 503 });
  return new Response(spoken.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, no-store" } });
}
