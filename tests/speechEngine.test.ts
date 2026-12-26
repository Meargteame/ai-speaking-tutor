import { after, test } from "node:test";
import assert from "node:assert/strict";
import { setSpeechEngine, speechEngine } from "../src/lib/listen";

/* Which way each browser listens. The browsers are made up here from what they tell a page about themselves. */
const saved = ["window", "navigator", "localStorage"].map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)] as const);
after(() => { for (const [k, d] of saved) { if (d) Object.defineProperty(globalThis, k, d); else delete (globalThis as Record<string, unknown>)[k]; } });

type Browser = { brands?: string[]; ua?: string; recogniser?: boolean; records?: boolean; standalone?: boolean };
function visit({ brands, ua = "", recogniser = true, records = true, standalone }: Browser) {
  const store = new Map<string, string>();
  const put = (k: string, value: unknown) => Object.defineProperty(globalThis, k, { value, configurable: true, writable: true });
  class Fake {}
  put("window", { ...(recogniser ? { webkitSpeechRecognition: Fake } : {}), MediaRecorder: Fake, AudioContext: Fake });
  put("navigator", { userAgent: ua, maxTouchPoints: 0, standalone, ...(records ? { mediaDevices: { getUserMedia() {} } } : {}), ...(brands ? { userAgentData: { brands: brands.map((brand) => ({ brand })) } } : {}) });
  put("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) });
}

test("Chrome and Edge listen with their own recogniser", () => {
  visit({ brands: ["Not A Brand", "Chromium", "Google Chrome"] });
  assert.equal(speechEngine(), "browser");
  visit({ brands: ["Chromium", "Microsoft Edge"] });
  assert.equal(speechEngine(), "browser");
});

test("other browsers use Gemini, even when they have a recogniser", () => {
  for (const b of [{ brands: ["Chromium", "Brave"] }, { brands: ["Chromium", "Android WebView"] }, { ua: "Macintosh Safari" }, { ua: "Firefox" }, { ua: "iPhone CriOS" }, { ua: "iPhone", standalone: true }]) {
    visit(b);
    assert.equal(speechEngine(), "server", JSON.stringify(b));
  }
});

test("once Chrome's recogniser has failed on a device, Gemini listens there", () => {
  visit({ brands: ["Google Chrome"] });
  setSpeechEngine("server");
  assert.equal(speechEngine(), "server");
});

test("whichever way is missing, the other is used, and with neither it says so", () => {
  visit({ brands: ["Google Chrome"], recogniser: false });
  assert.equal(speechEngine(), "server");
  visit({ ua: "Macintosh Safari", records: false });
  assert.equal(speechEngine(), "browser");
  visit({ recogniser: false, records: false });
  assert.equal(speechEngine(), null);
});

test("on an iPhone or iPad the browser never listens, not even where we can't record", () => {
  visit({ ua: "iPhone Safari" });
  assert.equal(speechEngine(), "server");
  visit({ ua: "iPhone Safari", records: false });
  assert.equal(speechEngine(), null);
  visit({ ua: "iPhone", standalone: true, records: false });
  assert.equal(speechEngine(), null);
});
