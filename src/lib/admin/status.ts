import { pool } from "@/lib/db";
import { loadSettings, settings } from "@/lib/settings";
import { aiPlan } from "@/lib/ai";
import { hasSpeechServer, speechServerHealth } from "@/lib/speechServer";

/*
 * Read-only health of everything the console depends on: the database and its
 * tables, sign-in and AI keys (present or not, never their values).
 */

export type Check = { label: string; ok: boolean | null; detail: string };

const TABLES: [string, string][] = [
  ["user", "Accounts (sign-in)"], ["session", "Sign-in sessions"], ["progress", "Learner progress"], ["learnerData", "Synced practice data"],
  ["entitlement", "Premium"], ["aiUsage", "Daily AI limits"], ["aiCall", "AI cost & error log"], ["adminAction", "Admin audit log"], ["adminAlert", "Alerts"], ["appSetting", "Console settings"],
  ["friendship", "Friends"], ["reminder", "Reminders"],
];


export async function getStatus(): Promise<{ database: Check[]; services: Check[] }> {
  await loadSettings();
  const database: Check[] = [];
  try {
    const t0 = Date.now();
    const { rows } = await pool.query<{ table_name: string }>(`select table_name from information_schema.tables where table_schema = 'public'`);
    const have = new Set(rows.map((r) => r.table_name));
    database.push({ label: "Database", ok: true, detail: `Connected in ${Date.now() - t0} ms` });
    for (const [t, label] of TABLES) database.push({ label, ok: have.has(t), detail: have.has(t) ? `Table "${t}" is there` : `Table "${t}" is missing; run its file in db/` });
  } catch (e) {
    database.push({ label: "Database", ok: false, detail: `Can’t connect: ${(e as Error).message}` });
  }

  const plan = aiPlan();
  const claude = plan.have.claude, gemini = plan.have.gemini;
  const name = (p: string) => (p === "claude" ? "Claude" : "Gemini");
  const orderText = plan.order.length === 0 ? "No AI available: features fall back to scripted versions"
    : `${plan.order.map(name).join(" first, then ")}${plan.order.length === 1 ? " only" : ""}${plan.dev && settings().aiProvider === "auto" ? " (development: cheapest Gemini only, Claude is never billed)" : ""}`;
  const services: Check[] = [
    { label: "Sign-in", ok: !!process.env.BETTER_AUTH_SECRET, detail: process.env.BETTER_AUTH_SECRET ? "Secret set; sessions are signed" : "BETTER_AUTH_SECRET is not set" },
    { label: "Claude", ok: claude, detail: !claude ? "No key: Claude is skipped" : plan.order.includes("claude") ? `Key set · model ${plan.claudeModel}` : "Key set, but not used in development" },
    { label: "Gemini", ok: gemini, detail: gemini ? `Key set · model ${plan.geminiModel}` : "No key: Gemini is skipped" },
    { label: "AI order", ok: plan.order.length > 0, detail: orderText },
    { label: "Speech server", ...(hasSpeechServer() ? await speechServerHealth() : { ok: null, detail: "Not set: Gemini listens and the browser’s voice speaks (see speech-server/README.md)" }) },
    { label: "Pronunciation scores (Azure)", ok: process.env.AZURE_SPEECH_KEY ? true : null, detail: process.env.AZURE_SPEECH_KEY ? "Key set" : "Not set: the free speech check is used" },
  ];

  return { database, services };
}
