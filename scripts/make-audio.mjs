/*
 * Records the course audio with Gemini, one voice per character, so they sound
 * the same on every device and lessons can work offline. Maya's voice covers
 * everything; the others only what they say in the lessons and checkpoints.
 *
 *   npm run audio -- --dry       list what would be recorded, with time and cost
 *   npm run audio -- --sample    record a handful of clips to listen to first
 *   npm run audio -- --only=maya:y,sunny:está
 *                                record just these lines at normal speed, to listen to; the app's list stays as it is
 *   npm run audio                record everything that is missing (safe to re-run)
 *   npm run audio -- --course fr --dry    the same for another course (Spanish by default)
 *   npm run audio -- --drafts    also record the draft units in content/drafts/<course>/ (they join the app's list when applied)
 *
 * Needs GOOGLE_API_KEY (or GEMINI_API_KEY) in .env.local. Writes MP3s to
 * public/audio/<course>/ and the list the app plays from to
 * src/lib/audio/clips.json (Spanish) or clips.<course>.json.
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
// Run with tsx (npm run audio), which reads the TypeScript course files and their @/ imports.
const { getDraftCourse, getCourseWithDrafts, isCourseId, DEFAULT_COURSE, speakerOf } = await load("src/lib/course/index.ts");
const { clipKey } = await load("src/lib/audioKey.ts");
const { spokenText } = await load("src/lib/textNorm.ts");

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const courseId = args.includes("--course") ? args[args.indexOf("--course") + 1] : DEFAULT_COURSE;
if (!isCourseId(courseId)) { console.error(`Unknown course “${courseId}”.`); process.exit(1); }
// Draft units in content/drafts/<course>/ that follow the live ones. Always read, so a normal run never deletes their
// recordings; recorded only with --drafts, so their audio is ready when they go live. The app's clip list stays live-only.
const liveUnits = getDraftCourse(courseId).units.length;
const draftUnits = [];
{
  for (let id = getDraftCourse(courseId).units.length + 1; existsSync(join(root, "content", "drafts", courseId, `unit-${id}.json`)); id++) {
    draftUnits.push(JSON.parse(readFileSync(join(root, "content", "drafts", courseId, `unit-${id}.json`), "utf8")));
  }
}
const { meta, units, lessonContent, lessonPractice, guideFor, checkpointFor, stories, storyVoices, pictureWords } = getCourseWithDrafts(courseId, draftUnits);

const MODEL = "gemini-3.8-flash-tts";
const KBPS = 48;
const OUT_DIR = join(root, "public", "audio", courseId);
const MANIFEST = join(root, "src", "lib", "audio", courseId === DEFAULT_COURSE ? "clips.json" : `clips.${courseId}.json`);
// How to say it. Sent beside the text, never in it: this model reads everything in the text aloud.
const styled = (how, slowly) => ({
  normal: `${how}, clear, at a relaxed natural pace`,
  slow: `${slowly}slow and very clear, like a teacher helping a beginner repeat it`,
});
const CAST = {
  maya: { voice: "Sulafat", style: styled("warm and friendly", "") },
  pip: { voice: "Charon", style: styled("deep, calm and good-natured", "calm, ") },
  sunny: { voice: "Puck", style: styled("bright, bubbly and playful", "cheerful, ") },
  momo: { voice: "Aoede", style: styled("light, confident and friendly", "friendly, ") },
};
// A single word gives the voice too little to say: asked to be "playful", it can fill the gap with a laugh. So words are read plainly.
const PLAIN = "neutral and even, like a dictionary recording: only the word itself, no laughing, breathing or other sounds";
const WORD_STYLE = { normal: `${PLAIN}, at a natural pace`, slow: `${PLAIN}, slow and very clear` };
const isWord = (text) => !/\s/.test(text);
// Phrases the voice acts out (a sigh on "I am tired") are read plainly too.
const ACTED_OUT = new Set(["Estoy cansado", "Estoy cansada"]);
const PHRASE_STYLE = { normal: "neutral and even, only the words given, no sighing, laughing or other sounds, at a natural pace", slow: "neutral and even, only the words given, no sighing, laughing or other sounds, slow and very clear" };
const styleOf = (who, text) => (isWord(text) ? WORD_STYLE : ACTED_OUT.has(text) ? PHRASE_STYLE : CAST[who].style);
// Changing the model, or a voice or style, gives the clips that use it new file names, so those are recorded again.
const voiceId = (who, style) => `${MODEL}/${CAST[who].voice}/${createHash("sha1").update(JSON.stringify(style)).digest("hex").slice(0, 6)}`;

/* ---------- 1. What the app speaks ---------- */

/** who|key → { who, key, text, normal, slow, units } */
const want = new Map();
const NORMAL = { normal: true }, SLOW = { slow: true }, BOTH = { normal: true, slow: true };
function add(raw, speeds, unit, who = "maya") {
  const text = raw.trim();
  if (!text) return;
  const key = clipKey(text);
  const w = want.get(`${who}|${key}`) ?? { who, key, text, normal: false, slow: false, units: new Set(), at: { normal: new Set(), slow: new Set() } };
  w.normal ||= !!speeds.normal;
  w.slow ||= !!speeds.slow;
  w.units.add(unit);
  for (const s of ["normal", "slow"]) if (speeds[s]) w.at[s].add(unit); // which units need this speed
  want.set(`${who}|${key}`, w);
}
const bare = (w) => w.replace(/[¿?¡!,.]/g, ""); // as the Learn step speaks a tapped word

for (const u of units) {
  for (let i = 0; i < u.lessons.length; i++) {
    const c = lessonContent(u.id, i);
    for (const p of [...c.warmUp, ...c.phrases]) add(p.es, BOTH, u.id); // Listen and Slow buttons
    for (const p of c.phrases) for (const w of p.es.split(" ")) add(bare(w), NORMAL, u.id);
    add(c.speak.es, BOTH, u.id);
    add(c.speak.es, BOTH, u.id, "pip"); // he leads the "say it" step
    add(c.ask.q, BOTH, u.id);
    add(c.ask.reply, SLOW, u.id);
    for (const [n, ex] of lessonPractice(u.id, i).entries()) {
      // Maya's voice has every line as well: it stands in if another recording is missing.
      for (const who of new Set(["maya", speakerOf(n)])) {
        if (ex.t === "listen") add(ex.audio, BOTH, u.id, who);
        if (ex.t === "build" && ex.heard) add(ex.es, BOTH, u.id, who);
        if (ex.t === "choose") add(ex.prompt, BOTH, u.id, who);
      }
      const who = speakerOf(n);
      if (ex.t === "build") for (const es of [ex.es, ...ex.tiles]) add(es, NORMAL, u.id, who);
      if (ex.t === "gap") for (const es of [ex.before + ex.answer + ex.after, ...ex.options]) add(es, NORMAL, u.id, who);
      if (ex.t === "pick") for (const o of ex.options) add(o.es, NORMAL, u.id, who);
      if (ex.t === "match") for (const [es] of ex.pairs) add(es, NORMAL, u.id, who);
    }
  }
  const g = guideFor(u.id);
  for (const n of g?.notes ?? []) for (const x of n.examples) add(x.es, NORMAL, u.id);
  for (const s of g?.sounds ?? []) add(s.word, NORMAL, u.id);
  const cp = checkpointFor(u.id);
  for (const t of cp.turns) add(t.waiter, SLOW, u.id, cp.kind);
  add(cp.closing.waiter, SLOW, u.id, cp.kind);
}

// Stories: every line in its character's voice (normal and slow), and every word in Maya's for tap-a-word.
for (const s of stories) {
  for (const l of s.lines) {
    add(l.es, BOTH, s.unit, storyVoices[l.who] ?? "maya");
    for (const w of l.es.split(" ")) add(bare(w), NORMAL, s.unit);
  }
}

// Picture recall: the word is spoken when a learner misses it, and after a right answer.
for (const [unit, words] of Object.entries(pictureWords)) for (const w of words) add(w.es, BOTH, Number(unit));

const fileOf = (who, text, speed) => createHash("sha1").update(`${voiceId(who, styleOf(who, text))}|${speed}|${text}`).digest("hex").slice(0, 12);
const allJobs = [...want.values()].flatMap((w) =>
  ["normal", "slow"].filter((s) => w[s]).map((speed) => ({ ...w, need: w.at[speed], speed, file: fileOf(w.who, w.text, speed) })),
);
const isLive = (j) => [...j.need].some((u) => u <= liveUnits);
const jobs = flag("drafts") ? allJobs : allJobs.filter(isLive);
const liveLines = [...want.values()].filter((w) => [...w.units].some((u) => u <= liveUnits)).length;
const pathOf = (file) => join(OUT_DIR, `${file}.mp3`);

/* ---------- 2. Dry run: size, time and cost ---------- */

const secondsOf = (j) => (j.speed === "slow" ? j.text.length / 6 + 0.6 : j.text.length / 12 + 0.3);
const totalSeconds = jobs.reduce((n, j) => n + secondsOf(j), 0);
const missing = jobs.filter((j) => !existsSync(pathOf(j.file)));
// 25 audio tokens a second at $18 per million: Google's 2027 price. It is half that until the end of 2026.
const usd = (s) => `$${((s * 25 * 18) / 1e6).toFixed(2)}`;
console.log(`${meta.language}: ${new Set(jobs.map((j) => `${j.who}|${j.key}`)).size} lines → ${jobs.length} clips (${jobs.filter((j) => j.speed === "slow").length} slow), about ${Math.round(totalSeconds / 60)} min of audio, ~${Math.round((totalSeconds * KBPS) / 8 / 1024)} MB as MP3.`);
console.log(`Missing: ${missing.length} clips, at most about ${usd(missing.reduce((n, j) => n + secondsOf(j), 0))} to record.`);
if (flag("dry")) {
  for (const [who, c] of Object.entries(CAST)) console.log(`  ${who} (${c.voice}): ${jobs.filter((j) => j.who === who).length} clips`);
  for (const u of units) console.log(`  Unit ${u.id}: ${jobs.filter((j) => j.need.has(u.id)).length} clips`);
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

/** 16-bit samples and their rate, from a WAV file or bare PCM. */
function samples(bytes, mimeType = "") {
  let rate = Number(/rate=(\d+)/.exec(mimeType)?.[1] ?? 24000);
  let from = 0, to = bytes.length;
  if (bytes.toString("latin1", 0, 4) === "RIFF") {
    for (let at = 12; at + 8 <= bytes.length; ) {
      const id = bytes.toString("latin1", at, at + 4), size = bytes.readUInt32LE(at + 4);
      if (id === "fmt ") rate = bytes.readUInt32LE(at + 12);
      if (id === "data") { from = at + 8; to = Math.min(to, from + size); break; }
      at += 8 + size + (size % 2);
    }
  }
  const pcm = new Int16Array((to - from) >> 1);
  for (let i = 0; i < pcm.length; i++) pcm[i] = bytes.readInt16LE(from + i * 2);
  return { pcm, rate };
}

/** One clip from Gemini: 16-bit PCM samples and their rate. */
async function tts(key, { who, text, speed }) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: spokenText(text, meta.locale), speech_metadata: { style: styleOf(who, text)[speed] } }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { languageCode: meta.locale, voiceConfig: { prebuiltVoiceConfig: { voiceName: CAST[who].voice } } },
        },
      }),
    }).catch(() => null);
    const body = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      const part = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
      if (part) {
        return samples(Buffer.from(part.inlineData.data, "base64"), part.inlineData.mimeType);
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
  const lines = { maya: {}, pip: {}, sunny: {}, momo: {} };
  const byUnit = {};
  for (const j of allJobs) {
    if (!isLive(j) || !existsSync(pathOf(j.file))) continue;
    (lines[j.who][j.key] ??= [null, null])[j.speed === "slow" ? 1 : 0] = j.file;
    for (const u of j.units) if (u <= liveUnits) (byUnit[u] ??= []).push(j.file);
  }
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));
  const { maya, ...cast } = lines;
  mkdirSync(dirname(MANIFEST), { recursive: true });
  writeFileSync(MANIFEST, `${JSON.stringify({ voice: voiceId("maya", CAST.maya.style), clips: sorted(maya), cast: Object.fromEntries(Object.entries(cast).map(([who, l]) => [who, sorted(l)])), units: byUnit }, null, 1)}\n`);
  return Object.values(lines).reduce((n, l) => n + Object.keys(l).length, 0);
}

const key = apiKey();
if (!key) {
  console.error("Add GOOGLE_API_KEY (or GEMINI_API_KEY) to .env first.");
  process.exit(1);
}
mkdirSync(OUT_DIR, { recursive: true });

// A few lines to hear in Maya's voice first: each course's first phrases.
const SAMPLE = [...new Set(units.slice(0, 3).flatMap((u) => lessonContent(u.id, 0).phrases.slice(0, 2).map((p) => p.es.trim())))].slice(0, 4);
const perVoice = Object.keys(CAST).filter((who) => who !== "maya").flatMap((who) => {
  const own = jobs.filter((j) => j.who === who && j.text.length > 12);
  return [own.find((j) => j.speed === "normal"), own.find((j) => j.speed === "slow")];
});
const only = args.find((a) => a.startsWith("--only="))?.slice("--only=".length).split(",").map((x) => x.split(":"));
const todo = only
  ? missing.filter((j) => j.speed === "normal" && only.some(([who, text]) => j.who === who && j.key === clipKey(text ?? "")))
  : flag("sample")
  ? missing.filter((j) => (j.who === "maya" ? SAMPLE.includes(j.text) : perVoice.includes(j)))
  : missing;
let done = 0, failed = 0;
let stopped = null; // a problem that ends the whole run (billing, a rejected request)
const queue = [...todo];
async function worker() {
  for (let j = queue.shift(); j && !stopped; j = queue.shift()) {
    try {
      const { pcm, rate } = await tts(key, j);
      const clip = trim(pcm, rate);
      // Far too long means it says more than the text. Stop before paying for hundreds like it.
      const seconds = clip.length / rate;
      if (seconds > secondsOf(j) * 3 + 1.5) throw new Stop(`The ${j.speed} clip of “${j.text}” is ${seconds.toFixed(1)} seconds long, so it must say more than that.`);
      writeFileSync(pathOf(j.file), mp3(clip, rate));
      done++;
      if (only || flag("sample")) console.log(`  ${j.who.padEnd(5)} ${j.speed.padEnd(6)} ${j.text}  →  public/audio/${courseId}/${j.file}.mp3`);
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
} else if (!only && !flag("sample") && !failed) {
  // A full, clean run: remove recordings of text the course no longer has (or of an older voice).
  const keep = new Set(allJobs.map((j) => `${j.file}.mp3`));
  const stale = readdirSync(OUT_DIR).filter((f) => f.endsWith(".mp3") && !keep.has(f));
  for (const f of stale) rmSync(join(OUT_DIR, f));
  if (stale.length) console.log(`Removed ${stale.length} old recordings.`);
}
if (only) {
  console.log(`Recorded ${done} of ${only.length} lines to listen to${failed ? `, ${failed} failed` : ""}. The app's list is unchanged.`);
  process.exit();
}
const count = writeManifest();
console.log(`Recorded ${done} new clip${done === 1 ? "" : "s"}${failed ? `, ${failed} failed (run again to retry)` : ""}. The app now has recordings for ${count} of ${liveLines} lines${draftUnits.length ? ` (draft Units ${liveUnits + 1}–${liveUnits + draftUnits.length} are recorded with --drafts and join the app's list when they go live)` : ""}.`);
if (flag("sample") && done) console.log("Listen to the files above. Happy with the voices? Run `npm run audio` for the rest, or change one in CAST above.");
