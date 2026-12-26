import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { geminiSay } from "../src/lib/geminiVoice";
import { PCM_RATE, sampleReader, wavOf } from "../src/lib/pcm";
import { styleOf } from "../src/lib/voices";

/* Gemini is played by a stand-in here: no key, no cost. */
delete process.env.DATABASE_URL; // nothing is logged
let sent: { url: string; init: RequestInit } | null = null;
let answer: () => Response;
const event = (o: unknown) => `data: ${JSON.stringify(o)}\r\n\r\n`;
const piece = (bytes: number[]) => event({ candidates: [{ content: { parts: [{ inlineData: { data: Buffer.from(bytes).toString("base64") } }] } }] });
/** An answer that arrives cut up in the middle of its messages. */
const stream = (text: string, breaks = false) => () => new Response(new ReadableStream({
  start(c) { for (let i = 0; i < text.length; i += 37) c.enqueue(new TextEncoder().encode(text.slice(i, i + 37))); if (!breaks) c.close(); },
  pull(c) { if (breaks) c.error(new Error("cut off")); },
}));
const all = async (s: ReadableStream<Uint8Array> | null) => (s ? [...new Uint8Array(await new Response(s as BodyInit).arrayBuffer())] : null);
beforeEach((t) => {
  sent = null;
  if (!("mock" in t)) return;
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => { sent = { url, init }; return answer(); });
});
const say = (text = "Hola, Ana", slow = false) => geminiSay("secret", { text, locale: "es-ES", who: "pip", slow });

test("asks for the character's own voice, language and pace", async () => {
  answer = stream(piece([1, 2]));
  await all(await say("Hola, Ana", true));
  assert.ok(sent);
  assert.equal((sent.init.headers as Record<string, string>)["x-goog-api-key"], "secret");
  const body = JSON.parse(String(sent.init.body));
  assert.equal(body.contents[0].parts[0].text, "Hola, Ana");
  assert.match(body.contents[0].parts[0].speech_metadata.style, /^calm, slow/);
  assert.equal(body.generationConfig.speechConfig.languageCode, "es-ES");
  assert.equal(body.generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName, "Charon");
});

test("passes the sound on in order, whatever way the messages are cut up", async () => {
  answer = stream(piece([1, 2, 3]) + piece([4]) + event({ candidates: [{ content: { parts: [{ text: "" }] } }] }) + piece([5, 6]));
  assert.deepEqual(await all(await say()), [1, 2, 3, 4, 5, 6]);
});

test("a line that breaks off partway is reported as broken, not as finished", async () => {
  answer = stream(piece([1, 2]), true);
  await assert.rejects(async () => { await all(await say()); });
});

test("samples survive pieces that end in the middle of one", () => {
  const read = sampleReader();
  assert.deepEqual([...read(new Uint8Array([0x00, 0x40, 0x00])), ...read(new Uint8Array([0xc0]))], [0.5, -0.5]);
});

test("the kept copy is a proper WAV file", () => {
  const wav = Buffer.from(wavOf([new Uint8Array([1, 2]), new Uint8Array([3, 4])]));
  assert.equal(wav.toString("latin1", 0, 4), "RIFF");
  assert.equal(wav.readUInt32LE(24), PCM_RATE);
  assert.equal(wav.readUInt32LE(40), 4);
  assert.deepEqual([...wav.subarray(44)], [1, 2, 3, 4]);
});

test("an error, an answer without audio or no answer gives null, so the browser's voice is used", async () => {
  answer = () => Response.json({ error: { message: "no credit" } }, { status: 402 });
  assert.equal(await say(), null);
  answer = stream(event({ candidates: [] }));
  assert.equal(await say(), null);
  answer = () => { throw new Error("offline"); };
  assert.equal(await say(), null);
});

test("single words are read plainly, whoever says them", () => {
  assert.match(styleOf("sunny", "gato").normal, /dictionary/);
  assert.match(styleOf("sunny", "un gato").normal, /playful/);
});
