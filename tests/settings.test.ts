import { test } from "node:test";
import assert from "node:assert/strict";
import { parseSetting, resolveSettings } from "../src/lib/settingsRules";

test("defaults when nothing is set", () => {
  const { values, source } = resolveSettings({}, {});
  assert.equal(values.aiLimitFree, 150);
  assert.equal(values.aiProvider, "auto");
  assert.equal(values.geminiPriceIn, null);
  assert.equal(values.freeTalkOpen, false);
  assert.deepEqual(values.extraAdmins, []);
  assert.equal(source.aiLimitFree, "default");
});

test("console beats env beats default", () => {
  const { values, source } = resolveSettings({ aiLimitFree: 300 }, { AI_LIMIT_FREE: "200", AI_LIMIT_GUEST: "10", FREE_TALK_OPEN: "on" });
  assert.equal(values.aiLimitFree, 300);
  assert.equal(source.aiLimitFree, "console");
  assert.equal(values.aiLimitGuest, 10);
  assert.equal(source.aiLimitGuest, "env");
  assert.equal(values.freeTalkOpen, true);
});

test("a bad stored or env value falls through instead of breaking", () => {
  const { values } = resolveSettings({ aiLimitFree: "lots", aiProvider: "openai" }, { AI_LIMIT_FREE: "-3" });
  assert.equal(values.aiLimitFree, 150);
  assert.equal(values.aiProvider, "auto");
});

test("form input is checked", () => {
  assert.deepEqual(parseSetting("aiLimitGuest", "12"), { value: 12 });
  assert.ok(parseSetting("aiLimitGuest", "1.5").error);
  assert.ok(parseSetting("aiLimitGuest", "999999").error);
  assert.deepEqual(parseSetting("geminiPriceIn", "$0.10"), { value: 0.1 });
  assert.deepEqual(parseSetting("geminiPriceIn", ""), {});
  assert.ok(parseSetting("dailyBudgetUsd", "0").error);
  assert.deepEqual(parseSetting("aiProvider", "Gemini"), { value: "gemini" });
  assert.deepEqual(parseSetting("freeTalkOpen", "off"), { value: false });
});

test("admin emails are cleaned, de-duplicated and checked", () => {
  assert.deepEqual(parseSetting("extraAdmins", " A@x.com, b@y.org\na@x.com "), { value: ["a@x.com", "b@y.org"] });
  assert.ok(parseSetting("extraAdmins", "a@x.com, nope").error);
});
