/*
 * Checks a running speech server (speech-server/): it speaks a line in every
 * language, then writes down what it hears in its own voice.
 *
 *   npm run speech:check
 *
 * Reads SPEECH_SERVER_URL and SPEECH_SERVER_KEY from .env.local or .env.
 */
import { scoreSpeech } from "@/lib/speechMatch";

const LINES: Record<string, string> = {
  "es-ES": "Hola, me llamo Ana. ¿Cómo estás hoy?",
  "fr-FR": "Bonjour, je m'appelle Anne. Comment ça va aujourd'hui ?",
  "it-IT": "Ciao, mi chiamo Anna. Come stai oggi?",
  "de-DE": "Hallo, ich heiße Anna. Wie geht es dir heute?",
  "pt-BR": "Oi, meu nome é Ana. Como você está hoje?",
  "pt-PT": "Olá, o meu nome é Ana. Como estás hoje?",
  "en-US": "Hello, my name is Anna. How are you today?",
  "ja-JP": "こんにちは、元気ですか。",
};

const url = process.env.SPEECH_SERVER_URL?.replace(/\/+$/, "");
const key = process.env.SPEECH_SERVER_KEY;
if (!url || !key) {
  console.error("Set SPEECH_SERVER_URL and SPEECH_SERVER_KEY in .env.local or .env first (see speech-server/README.md).");
  process.exit(1);
}

/** Ask the server something, and how long it took. */
async function ask(path: string, type?: string, body?: BodyInit) {
  const started = performance.now();
  const res = await fetch(url + path, { method: body ? "POST" : "GET", headers: { Authorization: `Bearer ${key}`, ...(type && { "Content-Type": type }) }, body, signal: AbortSignal.timeout(30_000) });
  const answer = await res.arrayBuffer();
  if (!res.ok) throw new Error(res.status === 401 ? "wrong key: SPEECH_SERVER_KEY must be the server's SPEECH_KEY" : `HTTP ${res.status} ${Buffer.from(answer).toString("utf8").slice(0, 100)}`);
  return { answer, ms: Math.round(performance.now() - started) };
}
const message = (e: unknown) => (e instanceof Error ? [e.message, (e.cause as Error | undefined)?.message].filter(Boolean).join(": ") : String(e));

try {
  const { ms } = await ask("/health");
  console.log(`${url} answers in ${ms} ms\n`);
} catch (e) {
  console.error(`No speech server at ${url}: ${message(e)}`);
  process.exit(1);
}

let failed = 0;
for (const [lang, line] of Object.entries(LINES)) {
  try {
    const spoken = await ask("/speak", "application/json", JSON.stringify({ text: line, lang, who: "maya", slow: false }));
    const written = await ask(`/transcribe?lang=${lang}`, "audio/mpeg", spoken.answer);
    const { text } = JSON.parse(Buffer.from(written.answer).toString("utf8")) as { text: string };
    // Scoring compares Latin letters, so Japanese is checked by its greeting.
    const ok = lang === "ja-JP" ? text.includes("こんにちは") : scoreSpeech(line, [text]).score >= 60;
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${lang}  spoke in ${spoken.ms} ms, listened in ${written.ms} ms, heard “${text}”`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${lang}  ${message(e)}`);
  }
}
console.log(failed ? `\n${failed} of ${Object.keys(LINES).length} languages failed.` : "\nEvery language works. (A voice's first line is slower: it has to load.)");
process.exit(failed ? 1 : 0);
