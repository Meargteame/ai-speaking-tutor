import { clientAddress, rateLimiter } from "@/lib/rateLimit";
import { logCall } from "@/lib/aiLog";
import { askSpeechServer, hasSpeechServer, SPEECH_LANGS } from "@/lib/speechServer";
import { aiGate } from "@/lib/usage";

/*
 * Speech to text, for when the browser can't recognise speech itself (the
 * installed iPhone app, browsers without a recogniser). The app records the
 * learner's answer and sends it here, as a short 16 kHz WAV or, if the browser
 * couldn't convert it, in the browser's own format. Two models can write down
 * what was said, both word for word, mistakes included ("verbatim"), so the app
 * can check it the same way as the browser's own recogniser:
 *   1. our own speech server, if we have one. It costs nothing per answer, so
 *      learners can speak as much as they like: no daily allowance;
 *   2. Gemini, without a speech server or while it's busy or down. Needs
 *      GEMINI_API_KEY (or GOOGLE_API_KEY) and counts towards the allowance.
 */

const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";
const MODEL = "gemini-transcribe-1";
const MAX_BYTES = 1024 * 1024; // ~30 s of 16 kHz mono WAV; the app stops recording at 15 s

/** Formats we accept: how to recognise the file, and the type Gemini knows it by. */
const FORMATS: Record<string, { looksRight: (b: Buffer) => boolean; gemini: string }> = {
  "audio/wav": { looksRight: (b) => b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WAVE", gemini: "audio/wav" },
  "audio/webm": { looksRight: (b) => b.readUInt32BE(0) === 0x1a45dfa3, gemini: "audio/webm" },
  "audio/ogg": { looksRight: (b) => b.toString("ascii", 0, 4) === "OggS", gemini: "audio/ogg" },
  "audio/mp4": { looksRight: (b) => b.toString("ascii", 4, 8) === "ftyp", gemini: "audio/m4a" }, // Safari's recordings
};
// Burst guards per server instance. Gemini's real cap is the daily speech allowance (aiGate).
const allowed = rateLimiter(1500);
const allowedGemini = rateLimiter(300);
const tooMany = () => Response.json({ error: "Too many answers in a short time. Try again later." }, { status: 429 });

type Interaction = {
  status?: string;
  output_text?: string;
  steps?: { type?: string; content?: { type?: string; text?: string }[] }[];
  error?: { message?: string; code?: string };
};

/** The transcript in an Interaction: the text of its model output steps. */
function transcriptOf(data: Interaction): string {
  if (typeof data.output_text === "string") return data.output_text.trim();
  const steps = data.steps ?? [];
  const outputs = steps.some((s) => s.type === "model_output") ? steps.filter((s) => s.type === "model_output") : steps;
  return outputs.flatMap((s) => s.content ?? []).flatMap((c) => (c.type === "text" && typeof c.text === "string" ? [c.text] : [])).join(" ").trim();
}

export async function POST(request: Request) {
  if (!allowed(clientAddress(request))) return tooMany();

  const lang = new URL(request.url).searchParams.get("lang") ?? "es-ES";
  if (!SPEECH_LANGS.has(lang)) return Response.json({ error: "That language isn’t supported." }, { status: 400 });
  const type = request.headers.get("content-type")?.split(";")[0].trim() ?? "";
  const format = FORMATS[type];
  if (!format) return Response.json({ error: "Send the answer as WAV, WebM, Ogg or MP4 audio." }, { status: 415 });

  const audio = Buffer.from(await request.arrayBuffer());
  if (audio.length > MAX_BYTES) return Response.json({ error: "That answer is too long." }, { status: 413 });
  if (audio.length < 44 || !format.looksRight(audio)) return Response.json({ error: "That isn’t an audio recording." }, { status: 400 });

  const ours = await askSpeechServer("transcribe", `?lang=${lang}`, type, audio);
  if (ours.ok) return Response.json({ text: (JSON.parse(Buffer.from(ours.body).toString("utf8")) as { text: string }).text });
  if (ours.why === "unusable") return Response.json({ error: "Couldn’t hear that recording. Try again." }, { status: 422 });

  // Google's SDKs read either name; accept both.
  const key = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!key) {
    if (!hasSpeechServer()) console.error("transcribe: no speech server, and neither GEMINI_API_KEY nor GOOGLE_API_KEY is set");
    return Response.json({ error: "Speech checking isn’t available right now." }, { status: 503 });
  }
  if (!allowedGemini(clientAddress(request))) return tooMany();
  const gate = await aiGate("speech"); // daily speaking allowance, counted in the database
  if (!gate.ok) return gate.response;

  const started = Date.now();
  // Counted and timed in the AI log; the cost is left blank because this API's usage isn't reported in tokens here.
  const log = (ok: boolean, error?: string) => logCall({ feature: "transcribe", provider: "gemini", model: MODEL, inputTokens: 0, outputTokens: 0, ms: Date.now() - started, ok, error, costUsd: null });
  let res: Response;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        model: MODEL,
        input: [{ type: "audio", data: audio.toString("base64"), mime_type: format.gemini }],
        generation_config: { transcription_config: { language_codes: [lang] } },
      }),
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.error("transcribe: request to Gemini failed", error);
    log(false, error instanceof Error ? error.message : "request failed");
    return Response.json({ error: "Speech checking had a problem. Try again." }, { status: 502 });
  }

  const data = (await res.json().catch(() => ({}))) as Interaction;
  if (!res.ok) {
    console.error(`transcribe: Gemini returned ${res.status}`, data.error?.code, data.error?.message);
    log(false, `HTTP ${res.status}`);
    if (res.status === 401 || res.status === 402 || res.status === 403) return Response.json({ error: "Speech checking isn’t set up yet." }, { status: 503 });
    if (res.status === 429) return Response.json({ error: "Speech checking is busy. Try again in a minute." }, { status: 429 });
    if (res.status === 400) return Response.json({ error: "Couldn’t hear that recording. Try again." }, { status: 422 });
    return Response.json({ error: "Speech checking had a problem. Try again." }, { status: 502 });
  }
  const text = transcriptOf(data);
  if (data.status && data.status !== "completed" && !(data.status === "incomplete" && text)) {
    console.error(`transcribe: interaction ended as ${data.status}`);
    return Response.json({ error: "Speech checking had a problem. Try again." }, { status: 502 });
  }
  log(true);
  return Response.json({ text });
}
