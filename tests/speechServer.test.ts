import { after, before, beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { askSpeechServer, speechServerHealth } from "../src/lib/speechServer";
import { POST as speakRoute } from "../src/app/api/speak/route";

/* A stand-in for the speech server that answers as each test says, and remembers what it was asked. */
type Ask = { method?: string; path?: string; key?: string; type?: string; body: string };
const asked: Ask[] = [];
let answer: (res: ServerResponse) => void;
const json = (status: number, body: unknown) => (res: ServerResponse) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
const mp3 = (res: ServerResponse) => { res.writeHead(200, { "Content-Type": "audio/mpeg" }); res.end("sound"); };
const server = createServer(async (req: IncomingMessage, res) => {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  asked.push({ method: req.method, path: req.url, key: req.headers.authorization, type: req.headers["content-type"], body: Buffer.concat(chunks).toString() });
  answer(res);
});
let url = "";
let now = Date.now(); // after a failure the server is left alone for a while, so each test starts an hour later

before(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => { server.close(); server.closeAllConnections(); });
beforeEach((t) => {
  asked.length = 0;
  process.env.SPEECH_SERVER_URL = `${url}/`;
  process.env.SPEECH_SERVER_KEY = "secret";
  if ("mock" in t) {
    t.mock.method(Date, "now", () => now);
    t.mock.method(console, "error", () => {});
  }
  now += 3_600_000;
});
const hear = () => askSpeechServer("transcribe", "?lang=es-ES", "audio/wav", "recording");

test("sends the recording with the key, and gives back the answer", async () => {
  answer = json(200, { text: "hola" });
  const got = await hear();
  assert.ok(got.ok);
  assert.deepEqual(JSON.parse(Buffer.from(got.body).toString()), { text: "hola" });
  assert.deepEqual(asked, [{ method: "POST", path: "/transcribe?lang=es-ES", key: "Bearer secret", type: "audio/wav", body: "recording" }]);
});

test("without a server, the backup is used and nothing is sent", async () => {
  delete process.env.SPEECH_SERVER_KEY;
  assert.deepEqual(await hear(), { ok: false, why: "down" });
  assert.equal(asked.length, 0);
});

test("a recording it can’t read isn’t the server’s fault", async () => {
  answer = json(422, {});
  assert.deepEqual(await hear(), { ok: false, why: "unusable" });
  answer = json(200, { text: "hola" });
  assert.ok((await hear()).ok);
});

test("when it is busy we ask again next time; when it fails we leave it alone for half a minute", async () => {
  answer = json(503, {});
  assert.deepEqual(await hear(), { ok: false, why: "down" });
  answer = json(500, {});
  assert.deepEqual(await hear(), { ok: false, why: "down" });
  assert.equal(asked.length, 2);

  answer = json(200, { text: "hola" });
  now += 29_000;
  assert.deepEqual(await hear(), { ok: false, why: "down" });
  assert.equal(asked.length, 2, "not asked while resting");
  now += 2_000;
  assert.ok((await hear()).ok);
});

test("a wrong key, a wrong address or no answer also mean the backup", async () => {
  for (const wrong of [json(401, {}), mp3]) {
    answer = wrong;
    assert.deepEqual(await hear(), { ok: false, why: "down" });
    now += 60_000;
  }
  process.env.SPEECH_SERVER_URL = "http://127.0.0.1:1";
  assert.deepEqual(await hear(), { ok: false, why: "down" });
  assert.equal((await speechServerHealth()).ok, false);
});

test("the console sees whether it is up", async () => {
  answer = json(200, { ok: true, voicesLoaded: ["es-ES", "fr-FR"] });
  const up = await speechServerHealth();
  assert.ok(up.ok);
  assert.match(up.detail, /es-ES, fr-FR/);
  answer = json(401, {});
  assert.match((await speechServerHealth()).detail, /KEY is wrong/);
});

const speak = (body: unknown) => speakRoute(new Request("http://app/api/speak", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));
const line = { text: " Hola, Ana ", lang: "es-ES", who: "pip", slow: true };

test("/api/speak passes a line on and returns the sound", async () => {
  answer = mp3;
  const res = await speak(line);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "audio/mpeg");
  assert.equal(await res.text(), "sound");
  assert.deepEqual(JSON.parse(asked[0].body), { ...line, text: "Hola, Ana" });
});

test("/api/speak says when there is no server, when it can’t, and when the request makes no sense", async () => {
  answer = json(500, {});
  assert.equal((await speak(line)).status, 503);
  for (const bad of ["not json", null, [], {}, { ...line, text: " " }, { ...line, lang: "xx" }, { ...line, who: "nobody" }, { ...line, text: 5 }]) assert.equal((await speak(bad)).status, 400, JSON.stringify(bad));
  assert.equal((await speak({ ...line, text: "a".repeat(401) })).status, 413);
  delete process.env.SPEECH_SERVER_URL;
  assert.equal((await speak(line)).status, 204);
});
