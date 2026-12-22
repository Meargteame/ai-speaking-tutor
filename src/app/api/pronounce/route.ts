import { AZURE_SPEECH_PER_HOUR, logCall } from "@/lib/aiLog";
import { aiGate } from "@/lib/usage";

/*
 * Sound scores. The browser sends a short 16 kHz WAV of the learner saying a
 * word; Azure Speech's pronunciation assessment scores it against the word and
 * returns a score per sound. Audio is forwarded and never stored.
 * Needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION; without them it answers
 * "not-configured" and the Sound clinic quietly stays on its basic check.
 */
const MAX_BYTES = 600 * 1024;
const LANGS = new Set(["es-ES", "fr-FR"]); // the courses' locales

type Phoneme = { Phoneme?: string; PronunciationAssessment?: { AccuracyScore?: number } };
type Word = { Word?: string; PronunciationAssessment?: { AccuracyScore?: number }; Phonemes?: Phoneme[] };

export async function POST(request: Request) {
  const key = process.env.AZURE_SPEECH_KEY, region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region || !/^[a-z0-9-]+$/i.test(region)) return Response.json({ error: "not-configured" }, { status: 503 });

  const params = new URL(request.url).searchParams;
  const text = params.get("text")?.trim().slice(0, 60);
  const lang = params.get("lang") ?? "es-ES";
  if (!LANGS.has(lang)) return Response.json({ error: "Unsupported language" }, { status: 400 });
  if (!text) return Response.json({ error: "Missing text" }, { status: 400 });
  const audio = await request.arrayBuffer();
  if (audio.byteLength < 2000 || audio.byteLength > MAX_BYTES) return Response.json({ error: "Bad audio" }, { status: 400 });
  const gate = await aiGate("speech"); // daily speaking allowance, counted in the database
  if (!gate.ok) return gate.response;

  const config = Buffer.from(JSON.stringify({ ReferenceText: text, GradingSystem: "HundredMark", Granularity: "Phoneme", Dimension: "Comprehensive" })).toString("base64");
  const started = Date.now();
  // 16 kHz, 16-bit mono WAV: 32,000 bytes a second. Azure bills by audio time.
  const log = (ok: boolean, error?: string) => logCall({ feature: "pronounce", provider: "azure", model: "pronunciation-assessment", inputTokens: 0, outputTokens: 0, ms: Date.now() - started, ok, error, costUsd: (audio.byteLength / 32_000 / 3600) * AZURE_SPEECH_PER_HOUR });
  try {
    const res = await fetch(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${lang}&format=detailed`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": key, "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000", "Pronunciation-Assessment": config, Accept: "application/json" },
      body: audio,
    });
    if (res.status === 401 || res.status === 403) { log(false, `not configured (${res.status})`); return Response.json({ error: "not-configured" }, { status: 503 }); }
    if (!res.ok) { log(false, `HTTP ${res.status}`); return Response.json({ error: "failed" }, { status: 502 }); }
    log(true);
    const data = (await res.json()) as { RecognitionStatus?: string; NBest?: { PronunciationAssessment?: { AccuracyScore?: number }; Words?: Word[] }[] };
    const best = data.NBest?.[0];
    if (data.RecognitionStatus !== "Success" || !best) return Response.json({ error: "no-speech" }, { status: 422 });
    const words = (best.Words ?? []).map((w) => ({
      word: w.Word ?? "",
      score: Math.round(w.PronunciationAssessment?.AccuracyScore ?? 0),
      sounds: (w.Phonemes ?? []).map((p) => ({ sound: p.Phoneme ?? "", score: Math.round(p.PronunciationAssessment?.AccuracyScore ?? 0) })),
    }));
    return Response.json({ score: Math.round(best.PronunciationAssessment?.AccuracyScore ?? 0), words });
  } catch (e) {
    log(false, e instanceof Error ? e.message : "request failed");
    return Response.json({ error: "failed" }, { status: 502 });
  }
}
