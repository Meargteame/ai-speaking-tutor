import learnerJson from "./learner.json";
import pricesJson from "./prices.json";
import reportJson from "./report.json";
import scenariosJson from "./scenarios.json";
import type { Learner, Scenario } from "./types";

/** Typed access to the mock JSON, shared by every screen. */
export const learner = learnerJson as Learner;
export const scenarios = scenariosJson as Scenario[];
export const report = reportJson;
export const prices = pricesJson;

/** Today's free minutes (the report is from today's session). */
export const minutesToday = {
  limit: report.minutesLimitToday,
  used: report.minutesUsedToday,
  left: report.minutesLimitToday - report.minutesUsedToday,
};

export const todayScenario = scenarios.find((s) => s.id === learner.todayScenarioId) ?? scenarios[0];
