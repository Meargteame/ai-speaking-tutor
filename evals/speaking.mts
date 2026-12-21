/*
 * Speaking exercise, end to end with real audio:
 *   learner answer (Gemini TTS) -> 16 kHz WAV -> POST /api/transcribe (Gemini STT)
 *   -> judge (today: pattern match; with --judge: the /api/speak-check route)
 * Audio is cached in $TEMP so re-runs only re-test STT and judging.
 *
 *   npx tsx --env-file=.env.local evals/speaking.mts            (server on :3001)
 *   npx tsx --env-file=.env.local evals/speaking.mts --judge
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fitsPattern, scoreSpeech } from "@/lib/speechMatch";

const BASE = process.env.E2E_BASE ?? "http://localhost:3001";
const KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const CACHE = join(tmpdir(), "talkly-speaking-audio");
mkdirSync(CACHE, { recursive: true });
const useJudge = process.argv.includes("--judge");

type Case = { id: string; q: string; accept?: string[]; target?: string; said: string; right: boolean; note: string };
const drinks = ["cafe", "te", "agua"]; // as in src/lib/courses/es/lessons.ts
const CASES: Case[] = [
  { id: "from-ok", q: "¿De dónde eres?", accept: ["soy de _", "vivo en _"], said: "Soy de Etiopía.", right: true, note: "textbook answer" },
  { id: "from-vengo", q: "¿De dónde eres?", accept: ["soy de _", "vivo en _"], said: "Vengo de México.", right: true, note: "valid, not in the patterns" },
  { id: "from-no-de", q: "¿De dónde eres?", accept: ["soy de _", "vivo en _"], said: "Yo soy Etiopía.", right: false, note: "missing 'de': a mistake to teach" },
  { id: "from-cut", q: "¿De dónde eres?", accept: ["soy de _", "vivo en _"], said: "Soy de…", right: false, note: "unfinished" },
  { id: "name-ok", q: "Me llamo Maya. ¿Cómo te llamas?", accept: ["me llamo _", "soy _", "mi nombre es _"], said: "Me llamo Sam.", right: true, note: "textbook" },
  { id: "name-en", q: "Me llamo Maya. ¿Cómo te llamas?", accept: ["me llamo _", "soy _", "mi nombre es _"], said: "My name is Sam.", right: false, note: "English" },
  { id: "how-ok", q: "¡Hola! ¿Qué tal?", accept: ["bien", "mas o menos", "estoy _", "cansado", "cansada", "regular", "mal"], said: "Muy bien, gracias. ¿Y tú?", right: true, note: "textbook" },
  { id: "how-yo-es", q: "¡Hola! ¿Qué tal?", accept: ["bien", "mas o menos", "estoy _", "cansado", "cansada", "regular", "mal"], said: "Yo es bien.", right: false, note: "ser/estar mistake: should be corrected" },
  { id: "drink-ok", q: "¡Hola! ¿Qué quieres beber?", accept: drinks, said: "Un café con leche, por favor.", right: true, note: "textbook" },
  { id: "drink-off-topic", q: "¡Hola! ¿Qué quieres beber?", accept: drinks, said: "Un perro, por favor.", right: false, note: "a dog is not a drink" },
  { id: "price-ok", q: "Aquí tiene su café. ¿Algo más?", accept: ["cuanto es", "cuanto cuesta"], said: "No, gracias. ¿Cuánto es?", right: true, note: "textbook" },
  { id: "price-vale", q: "Aquí tiene su café. ¿Algo más?", accept: ["cuanto es", "cuanto cuesta"], said: "¿Cuánto vale?", right: true, note: "valid, not in the patterns" },
  { id: "repeat-ok", q: "(say it)", target: "Perdone, ¿dónde está el hotel?", said: "Perdone, ¿dónde está el hotel?", right: true, note: "said back correctly" },
  { id: "repeat-wrong-word", q: "(say it)", target: "Perdone, ¿dónde está el hotel?", said: "Perdone, ¿dónde está el hospital?", right: false, note: "one wrong word" },
];

/** The learner's answer as 16 kHz mono WAV, the format the app records. */
async function audioFor(c: Case): Promise<Buffer> {
  const wav = join(CACHE, `${c.id}.wav`);
  if (existsSync(wav)) return readFileSync(wav);
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent", {
    method: "POST",
    headers: { "x-goog-api-key": KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: c.said }] }],
      generationConfig: { responseModalities: ["AUDIO"], speechConfig: { languageCode: /^My /.test(c.said) ? "en-US" : "es-ES", voiceConfig: { prebuiltVoiceConfig: { voiceName: "Puck" } } } },
    }),
  });
  const body = (await res.json()) as { candidates?: { content?: { parts?: { inlineData?: { data: string; mimeType: string } }[] } }[]; error?: { message?: string } };
  const part = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
  if (!part) throw new Error(`TTS failed for ${c.id}: ${res.status} ${body.error?.message ?? ""}`);
  const rate = Number(/rate=(\d+)/.exec(part.mimeType)?.[1] ?? 24000);
  const raw = join(CACHE, `${c.id}.pcm`);
  writeFileSync(raw, Buffer.from(part.data, "base64"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", String(rate), "-ac", "1", "-i", raw, "-ar", "16000", "-ac", "1", wav]);
  return readFileSync(wav);
}

let right = 0;
const rows: string[] = [];
for (const c of CASES) {
  const audio = await audioFor(c);
  const t0 = Date.now();
  const stt = await fetch(`${BASE}/api/transcribe?lang=es-ES`, { method: "POST", headers: { "Content-Type": "audio/wav" }, body: new Uint8Array(audio) });
  const heard = ((await stt.json()) as { text?: string; error?: string });
  const sttMs = Date.now() - t0;
  if (!heard.text) { rows.push(`✕ ${c.id}: STT failed (${stt.status} ${heard.error})`); continue; }
  let verdict: boolean, extra = "", judgeMs = 0;
  if (!useJudge) {
    verdict = c.target ? scoreSpeech(c.target, [heard.text]).score >= 80 : fitsPattern([heard.text], c.accept ?? []);
  } else {
    const t1 = Date.now();
    const r = await fetch(`${BASE}/api/speak-check`, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(c.target ? { mode: "repeat", target: c.target, heard: heard.text } : { mode: "answer", question: c.q, accept: c.accept, heard: heard.text }) });
    const j = (await r.json()) as { ok?: boolean; feedback?: string; correction?: { tryInstead?: string } | null; by?: string; error?: string };
    judgeMs = Date.now() - t1;
    verdict = !!j.ok;
    extra = j.error ? ` [error ${r.status} ${j.error}]` : ` [${j.by}] “${j.feedback ?? ""}”${j.correction?.tryInstead ? ` → try: ${j.correction.tryInstead}` : ""}`;
  }
  const pass = verdict === c.right;
  if (pass) right++;
  rows.push(`${pass ? "✔" : "✕"} ${c.id.padEnd(16)} heard “${heard.text}” → ${verdict ? "RIGHT" : "not yet"} (want ${c.right ? "RIGHT" : "not yet"}; ${c.note}) stt ${sttMs}ms${useJudge ? ` judge ${judgeMs}ms` : ""}${extra}`);
}
console.log(rows.join("\n"));
console.log(`\n${useJudge ? "LLM judge" : "Pattern match (today)"}: ${right}/${CASES.length} judged as a teacher would`);
