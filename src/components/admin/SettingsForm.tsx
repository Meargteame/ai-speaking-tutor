"use client";

import { useActionState } from "react";
import { saveSettings, type ActionState } from "@/lib/admin/actions";
import { SETTINGS, type SettingKey, type Source, type Values } from "@/lib/settingsRules";
import { cx } from "@/lib/cx";

const input = "w-40 rounded-xl border-2 border-line bg-surface px-3 py-2 tabular-nums outline-none focus:border-primary";
const FROM: Record<Source, string> = { console: "set here", env: ".env", default: "default" };

type Props = { values: Values; source: Record<SettingKey, Source>; owners: string[]; tableOk: boolean; dev: boolean };

function show(v: unknown): string {
  if (v === null || v === undefined) return "not set";
  if (typeof v === "boolean") return v ? "on" : "off";
  if (Array.isArray(v)) return v.length ? v.join(", ") : "none";
  return String(v);
}

/** What applies if the field is left blank: the .env value or the default. */
function inherited(key: SettingKey, p: Props): string {
  const d = SETTINGS[key];
  if (p.source[key] !== "console") return `${show(p.values[key])} (${FROM[p.source[key]]})`;
  return d.env ? `.env or default (${show(d.def)})` : "none";
}

function Field({ k, label, hint, p, children }: { k: SettingKey; label: string; hint?: string; p: Props; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-3 last:border-0">
      <div className="min-w-0">
        <label htmlFor={k} className="font-bold">{label}</label>
        <p className="text-sm text-ink-muted">{hint ? `${hint} ` : ""}Blank = {inherited(k, p)}.</p>
      </div>
      {children}
    </div>
  );
}

const saved = (p: Props, k: SettingKey) => (p.source[k] === "console" ? show(p.values[k]) : "");

export function SettingsForm(p: Props) {
  const [state, run, pending] = useActionState<ActionState, FormData>(saveSettings, null);
  const num = (k: SettingKey, step: string) => <input id={k} name={k} type="number" min={0} step={step} defaultValue={saved(p, k)} placeholder={show(p.values[k])} className={input} />;
  const pick = (k: SettingKey, options: [string, string][]) => (
    <select id={k} name={k} defaultValue={saved(p, k)} className={input}>
      <option value="">Blank ({show(p.values[k])})</option>
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </select>
  );

  return (
    <form action={run}>
      {!p.tableOk && <p className="mb-3 rounded-xl bg-warning-soft px-4 py-2.5 text-sm">The settings table is missing, so these show .env and defaults and can’t be saved yet. Run db/settings.sql.</p>}
      <div className="grid gap-x-8 xl:grid-cols-2">
        <div>
          <h3 className="mt-2 font-bold">Daily AI limits (calls a day)</h3>
          <Field k="aiLimitGuest" label="Guest" hint="Not signed in, counted per IP." p={p}>{num("aiLimitGuest", "1")}</Field>
          <Field k="aiLimitFree" label="Free account" p={p}>{num("aiLimitFree", "1")}</Field>
          <Field k="aiLimitPremium" label="Premium" hint="0 turns AI off for a tier." p={p}>{num("aiLimitPremium", "1")}</Field>
          <h3 className="mt-5 font-bold">Features</h3>
          <Field k="freeTalkOpen" label="Free talk for everyone" hint="On lets every signed-in learner use it (testing); off is Premium only." p={p}>
            {pick("freeTalkOpen", [["on", "On"], ["off", "Off"]])}
          </Field>
        </div>
        <div>
          <h3 className="mt-2 font-bold">AI provider & cost</h3>
          <Field k="aiProvider" label="Provider order" hint={p.dev ? "Auto in development = Gemini only, so Claude is never billed." : "Auto = Claude first, Gemini as backup."} p={p}>
            {pick("aiProvider", [["auto", "Auto"], ["claude", "Claude first"], ["gemini", "Gemini first"]])}
          </Field>
          <Field k="geminiPriceIn" label="Gemini input price" hint="US$ per million tokens, so Gemini spend is counted." p={p}>{num("geminiPriceIn", "0.0001")}</Field>
          <Field k="geminiPriceOut" label="Gemini output price" p={p}>{num("geminiPriceOut", "0.0001")}</Field>
          <Field k="dailyBudgetUsd" label="Daily AI budget (US$)" hint="Alerts at 80% and when it’s passed." p={p}>{num("dailyBudgetUsd", "0.01")}</Field>
          <Field k="budgetStopPercent" label="Stop AI at (% of budget)" hint="AI calls pause for the rest of the day at this share of the budget; lessons and review keep working." p={p}>{num("budgetStopPercent", "1")}</Field>
        </div>
      </div>

      <h3 className="mt-5 font-bold">Admins</h3>
      <p className="text-sm text-ink-muted">Owners (in ADMIN_EMAILS, can’t be removed here): {p.owners.join(", ") || "none"}.</p>
      <label htmlFor="extraAdmins" className="mt-3 block text-sm font-bold">Also give console access to (one email per line)</label>
      <textarea id="extraAdmins" name="extraAdmins" rows={3} defaultValue={p.values.extraAdmins.join("\n")}
        className="mt-1 w-full max-w-xl rounded-xl border-2 border-line bg-surface px-3 py-2 outline-none focus:border-primary" />
      <p className="text-sm text-ink-muted">They sign in with that email. Admins can see every learner’s data and change these settings.</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button disabled={pending || !p.tableOk} className="rounded-xl bg-primary px-5 py-2 font-bold text-on-primary disabled:opacity-50">{pending ? "Saving…" : "Save settings"}</button>
        {state && <p role="status" className={cx("text-sm", state.ok ? "text-success" : "text-warning")}>{state.ok ? "✓ " : "⚠ "}{state.message}</p>}
      </div>
    </form>
  );
}
