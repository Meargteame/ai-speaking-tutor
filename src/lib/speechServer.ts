import { logCall } from "@/lib/aiLog";

/*
 * Our own speech server (the speech-server/ folder, run on a VPS): open models
 * that write down what a learner says and speak the lines we have no recording
 * of, for the same monthly price however much learners speak. On when
 * SPEECH_SERVER_URL and SPEECH_SERVER_KEY are set. When it is busy or down the
 * caller uses its backup: Gemini for listening, the browser's voice for speaking.
 */

/** What it hears and speaks: the courses we have and the ones we plan. */
export const SPEECH_LANGS = new Set(["es-ES", "fr-FR", "it-IT", "de-DE", "pt-BR", "pt-PT", "en-US", "ja-JP"]);

const JOBS = {
  transcribe: { model: "cohere-transcribe-2-nano", answers: "application/json", patienceMs: 8_000 },
  speak: { model: "piper", answers: "audio/mpeg", patienceMs: 5_000 },
};

/** Once it fails, everyone goes straight to the backup for this long instead of each waiting for it. */
const REST_MS = 30_000;
let restUntil = 0;

export const hasSpeechServer = () => !!(process.env.SPEECH_SERVER_URL && process.env.SPEECH_SERVER_KEY);

const call = (path: string, init: RequestInit) =>
  fetch(`${process.env.SPEECH_SERVER_URL?.replace(/\/+$/, "")}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${process.env.SPEECH_SERVER_KEY}` } });

/** "down": use the backup. "unusable": it works, but there is nothing to hear or say in what we sent. */
export type SpeechAnswer = { ok: true; body: ArrayBuffer } | { ok: false; why: "down" | "unusable" };

export async function askSpeechServer(job: keyof typeof JOBS, query: string, type: string, body: BodyInit): Promise<SpeechAnswer> {
  if (!hasSpeechServer() || Date.now() < restUntil) return { ok: false, why: "down" };
  const { model, answers, patienceMs } = JOBS[job];
  const started = Date.now();
  const log = (ok: boolean, error?: string) => logCall({ feature: job, provider: "speech", model, inputTokens: 0, outputTokens: 0, ms: Date.now() - started, ok, error, costUsd: 0 });
  const down = (error: string, rest: boolean): SpeechAnswer => {
    console.error(`speech server: ${job} ${error}`);
    if (rest) restUntil = Date.now() + REST_MS;
    log(false, error);
    return { ok: false, why: "down" };
  };
  try {
    const res = await call(`/${job}${query}`, { method: "POST", headers: { "Content-Type": type }, body, signal: AbortSignal.timeout(patienceMs) });
    const answer = await res.arrayBuffer();
    if (res.status === 422) { log(true); return { ok: false, why: "unusable" }; }
    if (res.status === 503) return down("busy: too many at once", false);
    if (res.status === 401) return down("not-configured: SPEECH_SERVER_KEY is wrong", true);
    if (!res.ok) return down(`failed: HTTP ${res.status}`, res.status >= 500);
    if (!res.headers.get("content-type")?.startsWith(answers)) return down("not-configured: SPEECH_SERVER_URL isn’t the speech server", true);
    log(true);
    return { ok: true, body: answer };
  } catch (e) {
    return down(`failed: ${e instanceof Error ? e.message : "no answer"}`, true);
  }
}

/** For the admin console: is it there, and which voices has it loaded? */
export async function speechServerHealth(): Promise<{ ok: boolean; detail: string }> {
  const started = Date.now();
  try {
    const res = await call("/health", { signal: AbortSignal.timeout(4_000) });
    if (!res.ok) return { ok: false, detail: res.status === 401 ? "It answers, but SPEECH_SERVER_KEY is wrong" : `It answers with an error (HTTP ${res.status})` };
    const { voicesLoaded } = (await res.json()) as { voicesLoaded: string[] };
    return { ok: true, detail: `Answered in ${Date.now() - started} ms · voices loaded: ${voicesLoaded.join(", ") || "none yet"}` };
  } catch {
    return { ok: false, detail: "No answer. Gemini listens and the browser’s voice speaks until it’s back" };
  }
}
