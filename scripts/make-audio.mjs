/*
 * Records the course audio with one Gemini voice, so the tutor sounds the
 * same on every device and lessons can work offline.
 *
 *   npm run audio -- --dry       list what would be recorded, with time and cost
 *   npm run audio -- --sample    record a handful of clips to listen to first
 *   npm run audio                record everything that is missing (safe to re-run)
 *   npm run audio -- --voice=Kore    try another Gemini voice
 *
 * Needs GOOGLE_API_KEY (or GEMINI_API_KEY) in .env. Writes MP3s to
 * public/audio/es/ and the list the app plays from to src/lib/audio/clips.json.
 * Anything without a recording (translator results, the learner's own name)
 * is still read by the browser's voice.
 */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Mp3Encoder } from "@breezystack/lamejs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (p) => import(pathToFileURL(join(root, p)).href);
const { units } = await load("src/lib/mock/course.ts");
const { lessonContent } = await load("src/lib/mock/lessons.ts");
const { guideFor } = await load("src/lib/mock/guidebook.ts");
const { checkpointFor } = await load("src/lib/mock/checkpoints.ts");
const { clipKey } = await load("src/lib/audioKey.ts");

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];

const MODEL = "gemini-3.8-flash-tts";
const VOICE = option("voice") ?? "Sulafat";
const KBPS = 48;
const OUT_DIR = join(root, "public", "audio", "es");
const MANIFEST = join(root, "src", "lib", "audio", "clips.json");
const STYLE = {
  normal: "Say in a warm, friendly voice with a Castilian (Spain) Spanish accent, clearly and at a relaxed, natural pace",
  slow: "Say slowly and very clearly, with a short pause between words, in a warm, friendly voice with a Castilian (Spain) Spanish accent, the way a teacher helps a beginner repeat it",
};
// Changing the model, voice or style gives every clip a new file name, so everything is recorded again.
const VOICE_ID = `${MODEL}/${VOICE}/${createHash("sha1").update(JSON.stringify(STYLE)).digest("hex").slice(0, 6)}`;

/* ---------- 1. What the app speaks ---------- */

/** key → { text, normal, slow, units } */
const want = new Map();
const NORMAL = { normal: true }, SLOW = { slow: true }, BOTH = { normal: true, slow: true };
function add(raw, speeds, unit) {
  const text = raw.trim();
  if (!text) return;
  const key = clipKey(text);
  const w = want.get(key) ?? { key, text, normal: false, slow: false, units: new Set() };
  w.normal ||= !!speeds.normal;
  w.slow ||= !!speeds.slow;
  w.units.add(unit);
  want.set(key, w);
}
const bare = (w) => w.replace(/[¿?¡!,.]/g, ""); // as the Learn step speaks a tapped word

for (const u of units) {
  for (let i = 0; i < u.lessons.length; i++) {
    const c = lessonContent(u.id, i);
    for (const p of [...c.warmUp, ...c.phrases]) add(p.es, BOTH, u.id); // Listen and Slow buttons
    for (const p of c.phrases) for (const w of p.es.split(" ")) add(bare(w), NORMAL, u.id);
    add(c.speak.es, BOTH, u.id);
    add(c.ask.q, BOTH, u.id);
    add(c.ask.reply, SLOW, u.id);
    for (const ex of c.exercises) {
      if (ex.t === "listen" || ex.t === "type") add(ex.audio, BOTH, u.id);
      if (ex.t === "choose") add(ex.prompt, BOTH, u.id);
      // Match cards drop ¿?¡!; the app finds those under the question's own recording.
    }
  }
  const g = guideFor(u.id);
  for (const n of g?.notes ?? []) for (const x of n.examples) add(x.es, NORMAL, u.id);
  for (const s of g?.sounds ?? []) add(s.word, NORMAL, u.id);
  const cp = checkpointFor(u.id);
  for (const t of cp.turns) add(t.waiter, SLOW, u.id);
  add(cp.closing.waiter, SLOW, u.id);
}

const fileOf = (text, speed) => createHash("sha1").update(`${VOICE_ID}|${speed}|${text}`).digest("hex").slice(0, 12);
const jobs = [...want.values()].flatMap((w) =>
  ["normal", "slow"].filter((s) => w[s]).map((speed) => ({ ...w, speed, file: fileOf(w.text, speed) })),
);
const pathOf = (file) => join(OUT_DIR, `${file}.mp3`);

/* ---------- 2. Dry run: size, time and cost ---------- */

const secondsOf = (j) => (j.speed === "slow" ? j.text.length / 6 + 0.6 : j.text.length / 12 + 0.3);
const totalSeconds = jobs.reduce((n, j) => n + secondsOf(j), 0);
const missing = jobs.filter((j) => !existsSync(pathOf(j.file)));
// An upper bound: 32 audio tokens a second at $18 per million (Google's listed 2027 price; it is $9 until the end of 2026).
const usd = (s) => `$${((s * 32 * 18) / 1e6).toFixed(2)}`;
console.log(`Voice: ${VOICE_ID}`);
console.log(`${want.size} texts → ${jobs.length} clips (${jobs.filter((j) => j.speed === "slow").length} slow), about ${Math.round(totalSeconds / 60)} min of audio, ~${Math.round((totalSeconds * KBPS) / 8 / 1024)} MB as MP3.`);
console.log(`Missing: ${missing.length} clips, at most about ${usd(missing.reduce((n, j) => n + secondsOf(j), 0))} to record.`);
if (flag("dry")) {
  for (const u of units) console.log(`  Unit ${u.id}: ${jobs.filter((j) => j.units.has(u.id)).length} clips`);
  process.exit(0);
}

/* ---------- 3. Recording ---------- */

function apiKey() {
  const fromEnv = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (fromEnv) return fromEnv;
  const env = existsSync(join(root, ".env")) ? readFileSync(join(root, ".env"), "utf8") : "";
  for (const name of ["GEMINI_API_KEY", "GOOGLE_API_KEY"]) {
    const line = env.split(/\r?\n/).find((l) => l.startsWith(`${name}=`));
    if (line) return line.slice(name.length + 1).trim().replace(/^["']|["']$/g, "");
  }
  return null;
}

class Stop extends Error {}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** One clip from Gemini: 16-bit PCM samples and their rate. */
async function tts(key, text, speed) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${STYLE[speed]}: ${text}` }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { languageCode: "es-ES", voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
        },
      }),
    }).catch(() => null);
    const body = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      const part = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
      if (part) {
        const rate = Number(/rate=(\d+)/.exec(part.inlineData.mimeType ?? "")?.[1] ?? 24000);
        const bytes = Buffer.from(part.inlineData.data, "base64");
        const pcm = new Int16Array(bytes.length >> 1);
        for (let i = 0; i < pcm.length; i++) pcm[i] = bytes.readInt16LE(i * 2);
        return { pcm, rate };
      }
    }
    const status = res?.status ?? 0;
    const message = body.error?.message ?? (res ? "no audio in the answer" : "network error");
    if (status === 402 || status === 401 || status === 403) throw new Stop(`Gemini refused (${status}): ${message}`);
    if (status === 400 || status === 404) throw new Stop(`Gemini rejected the request (${status}): ${message}`);
    if (attempt >= 6) throw new Error(`gave up after ${attempt} tries: ${status} ${message}`);
    const retryAfter = Number(res?.headers.get("retry-after")) || 0;
    await wait(Math.max(retryAfter * 1000, 2000 * 2 ** (attempt - 1)));
  }
}

/** Cut the silence the voice leaves at either end, keeping a short margin. */
function trim(pcm, rate) {
  const loud = (v) => Math.abs(v) > 400;
  let a = 0, b = pcm.length - 1;
  while (a < b && !loud(pcm[a])) a++;
  while (b > a && !loud(pcm[b])) b--;
  const pad = Math.round(rate * 0.08);
  return pcm.subarray(Math.max(0, a - pad), Math.min(pcm.length, b + pad + 1));
}

function mp3(pcm, rate) {
  const enc = new Mp3Encoder(1, rate, KBPS);
  const out = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const chunk = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (chunk.length) out.push(Buffer.from(chunk));
  }
  const end = enc.flush();
  if (end.length) out.push(Buffer.from(end));
  return Buffer.concat(out);
}

function writeManifest() {
  const clips = {};
  const byUnit = {};
  for (const j of jobs) {
    if (!existsSync(pathOf(j.file))) continue;
    (clips[j.key] ??= [null, null])[j.speed === "slow" ? 1 : 0] = j.file;
    for (const u of j.units) (byUnit[u] ??= []).push(j.file);
  }
  const sorted = Object.fromEntries(Object.entries(clips).sort(([a], [b]) => a.localeCompare(b)));
  mkdirSync(dirname(MANIFEST), { recursive: true });
  writeFileSync(MANIFEST, `${JSON.stringify({ voice: VOICE_ID, clips: sorted, units: byUnit }, null, 1)}\n`);
  return Object.keys(sorted).length;
}

const key = apiKey();
if (!key) {
  console.error("Add GOOGLE_API_KEY (or GEMINI_API_KEY) to .env first.");
  process.exit(1);
}
mkdirSync(OUT_DIR, { recursive: true });

const SAMPLE = ["Hola", "¿Cómo te llamas?", "Perdone, ¿dónde está el hotel?", "Gire a la derecha"];
const todo = flag("sample")
  ? missing.filter((j) => SAMPLE.includes(j.text))
  : missing;
let done = 0, failed = 0;
let stopped = null; // a problem that ends the whole run (billing, a rejected request)
const queue = [...todo];
async function worker() {
  for (let j = queue.shift(); j && !stopped; j = queue.shift()) {
    try {
      const { pcm, rate } = await tts(key, j.text, j.speed);
      writeFileSync(pathOf(j.file), mp3(trim(pcm, rate), rate));
      done++;
      if (flag("sample")) console.log(`  ${j.speed.padEnd(6)} ${j.text}  →  public/audio/es/${j.file}.mp3`);
      else if (done % 25 === 0) console.log(`  ${done} of ${todo.length} recorded…`);
    } catch (e) {
      if (e instanceof Stop) { stopped = e; return; }
      failed++;
      console.error(`  failed: ${j.speed} “${j.text}”: ${e.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

if (stopped) {
  console.error(stopped.message);
  console.error(/prepayment|billing|credit/i.test(stopped.message)
    ? "Top up the AI Studio project's credits, then run this again: it continues where it stopped."
    : "Fix the problem above and run this again: it continues where it stopped.");
  process.exitCode = 1;
} else if (!flag("sample") && !failed) {
  // A full, clean run: remove recordings of text the course no longer has (or of an older voice).
  const keep = new Set(jobs.map((j) => `${j.file}.mp3`));
  const stale = readdirSync(OUT_DIR).filter((f) => f.endsWith(".mp3") && !keep.has(f));
  for (const f of stale) rmSync(join(OUT_DIR, f));
  if (stale.length) console.log(`Removed ${stale.length} old recordings.`);
}
const count = writeManifest();
console.log(`Recorded ${done} new clip${done === 1 ? "" : "s"}${failed ? `, ${failed} failed (run again to retry)` : ""}. The app now has recordings for ${count} of ${want.size} texts.`);
if (flag("sample") && done) console.log("Listen to the files above. Happy with the voice? Run `npm run audio` for the rest, or try --voice=<name>.");
