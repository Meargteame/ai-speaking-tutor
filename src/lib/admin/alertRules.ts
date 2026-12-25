/*
 * Alert rules. Pure: give it the current numbers and the thresholds, get back
 * every alert that should be open right now. Anything not returned is resolved.
 */

export type Level = "critical" | "warning";
export type Firing = { key: string; level: Level; title: string; detail: string };

export type Metrics = {
  spendToday: number;
  hour: { calls: number; failed: number; p90Ms: number | null };
  /** Last 30 minutes, per provider. `lastError` is the most recent error kind. */
  providers: { provider: string; calls: number; failed: number; lastError: string | null }[];
  /** Server errors: distinct errors first seen in the last hour, and distinct errors seen at all in the last hour. */
  errors?: { newLastHour: number; activeLastHour: number; latest: string | null };
  /** Learners and guests who used up today’s AI allowance. */
  atLimit: number;
};

export type Thresholds = {
  dailyBudgetUsd: number;
  failRateWarn: number; // %
  failRateCritical: number; // %
  minCallsForRate: number;
  slowP90Ms: number;
  atLimitWarn: number;
};

export const DEFAULT_THRESHOLDS: Thresholds = {
  dailyBudgetUsd: 5,
  failRateWarn: 20,
  failRateCritical: 50,
  minCallsForRate: 10,
  slowP90Ms: 10_000,
  atLimitWarn: 3,
};

const usd = (n: number) => (n > 0 && n < 0.01 ? `$${n.toFixed(4)}` : `$${n.toFixed(2)}`);

export function evaluateAlerts(m: Metrics, t: Thresholds): Firing[] {
  const out: Firing[] = [];

  if (m.spendToday >= t.dailyBudgetUsd) {
    out.push({ key: "spend", level: "critical", title: "AI spend is over today’s budget", detail: `${usd(m.spendToday)} spent today; the budget is ${usd(t.dailyBudgetUsd)}.` });
  } else if (m.spendToday >= t.dailyBudgetUsd * 0.8) {
    out.push({ key: "spend", level: "warning", title: "AI spend is close to today’s budget", detail: `${usd(m.spendToday)} of ${usd(t.dailyBudgetUsd)} spent today (${Math.round((m.spendToday / t.dailyBudgetUsd) * 100)}%).` });
  }

  if (m.hour.calls >= t.minCallsForRate) {
    const rate = (m.hour.failed / m.hour.calls) * 100;
    if (rate >= t.failRateWarn) {
      out.push({ key: "errors", level: rate >= t.failRateCritical ? "critical" : "warning", title: "Many AI calls are failing", detail: `${m.hour.failed} of ${m.hour.calls} calls failed in the last hour (${Math.round(rate)}%).` });
    }
    if (m.hour.p90Ms !== null && m.hour.p90Ms >= t.slowP90Ms) {
      out.push({ key: "slow", level: "warning", title: "AI replies are slow", detail: `The slowest 10% of replies took over ${(m.hour.p90Ms / 1000).toFixed(1)}s in the last hour.` });
    }
  }

  for (const p of m.providers) {
    if (p.calls >= 3 && p.failed === p.calls) {
      const ours = p.provider === "speech"; // our own speech server (src/lib/speechServer.ts)
      const name = p.provider === "claude" ? "Claude" : p.provider === "gemini" ? "Gemini" : ours ? "The speech server" : p.provider;
      const why = p.lastError?.startsWith("not-configured") ? (ours ? "its address or key looks wrong" : "the key or account looks broken (bad key, no credit, or model retired)")
        : p.lastError?.startsWith("busy") ? (ours ? "more people are speaking at once than it can handle" : "it is rate-limiting us") : "every call errored";
      const meanwhile = ours ? " Until it’s back, Gemini listens (that costs money) and the browser’s voice speaks." : "";
      out.push({ key: `down:${p.provider}`, level: "critical", title: `${name} is down for us`, detail: `All ${p.calls} calls in the last 30 minutes failed: ${why}.${meanwhile}` });
    }
  }

  if (m.errors && m.errors.activeLastHour >= 10) {
    out.push({ key: "errors", level: "critical", title: "Many different server errors", detail: `${m.errors.activeLastHour} different server errors in the last hour. Something may be broken. See Errors.` });
  } else if (m.errors && m.errors.newLastHour > 0) {
    out.push({ key: "errors", level: "warning", title: m.errors.newLastHour === 1 ? "A new server error" : `${m.errors.newLastHour} new server errors`, detail: `First seen in the last hour${m.errors.latest ? `: “${m.errors.latest}”` : ""}. See Errors.` });
  }

  if (m.atLimit >= t.atLimitWarn) {
    out.push({ key: "limits", level: "warning", title: "Learners are hitting the daily AI limit", detail: `${m.atLimit} learners or guests used up today’s AI allowance. The limit may be too low, or someone is abusing it.` });
  }

  return out;
}
