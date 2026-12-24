import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_THRESHOLDS as T, evaluateAlerts, type Metrics } from "../src/lib/admin/alertRules";

const calm: Metrics = { spendToday: 0.5, hour: { calls: 40, failed: 1, p90Ms: 3000 }, providers: [{ provider: "claude", calls: 20, failed: 0, lastError: null }], atLimit: 0 };
const keys = (m: Metrics) => evaluateAlerts(m, T).map((a) => `${a.key}:${a.level}`);

test("a calm day raises nothing", () => {
  assert.deepEqual(keys(calm), []);
});

test("spend: warning from 80% of budget, critical at the budget", () => {
  assert.deepEqual(keys({ ...calm, spendToday: 4 }), ["spend:warning"]);
  assert.deepEqual(keys({ ...calm, spendToday: 5 }), ["spend:critical"]);
});

test("failure rate needs enough calls, then warns or goes critical", () => {
  assert.deepEqual(keys({ ...calm, hour: { calls: 5, failed: 5, p90Ms: 1000 } }), []);
  assert.deepEqual(keys({ ...calm, hour: { calls: 20, failed: 5, p90Ms: 1000 } }), ["errors:warning"]);
  assert.deepEqual(keys({ ...calm, hour: { calls: 20, failed: 12, p90Ms: 1000 } }), ["errors:critical"]);
});

test("slow replies", () => {
  assert.deepEqual(keys({ ...calm, hour: { calls: 20, failed: 0, p90Ms: 12_000 } }), ["slow:warning"]);
});

test("a provider is down only when all of 3+ recent calls failed, and says why", () => {
  assert.deepEqual(keys({ ...calm, providers: [{ provider: "claude", calls: 2, failed: 2, lastError: "busy: x" }] }), []);
  assert.deepEqual(keys({ ...calm, providers: [{ provider: "claude", calls: 4, failed: 3, lastError: "failed: x" }] }), []);
  const a = evaluateAlerts({ ...calm, providers: [{ provider: "gemini", calls: 3, failed: 3, lastError: "not-configured: status 402" }] }, T);
  assert.equal(a[0].key, "down:gemini");
  assert.match(a[0].detail, /key or account/);
});

test("our own speech server being down says what learners get meanwhile", () => {
  const [a] = evaluateAlerts({ ...calm, providers: [{ provider: "speech", calls: 3, failed: 3, lastError: "busy: too many at once" }] }, T);
  assert.equal(a.title, "The speech server is down for us");
  assert.match(a.detail, /more people are speaking at once.*Gemini listens/);
});

test("many learners at the AI limit", () => {
  assert.deepEqual(keys({ ...calm, atLimit: 2 }), []);
  assert.deepEqual(keys({ ...calm, atLimit: 3 }), ["limits:warning"]);
});

test("server errors: a new one warns, many at once is critical", () => {
  const base: Metrics = { spendToday: 0, hour: { calls: 0, failed: 0, p90Ms: null }, providers: [], atLimit: 0 };
  assert.equal(evaluateAlerts({ ...base, errors: { newLastHour: 0, activeLastHour: 3, latest: null } }, T).length, 0);
  const one = evaluateAlerts({ ...base, errors: { newLastHour: 1, activeLastHour: 1, latest: "boom" } }, T);
  assert.deepEqual(one.map((f) => [f.key, f.level]), [["errors", "warning"]]);
  assert.match(one[0].detail, /boom/);
  assert.equal(evaluateAlerts({ ...base, errors: { newLastHour: 2, activeLastHour: 12, latest: null } }, T)[0].level, "critical");
});
