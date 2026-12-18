"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useThemePreference, type ThemePreference } from "@/hooks/useTheme";
import { authClient } from "@/lib/auth-client";
import { setDefaultRange } from "@/lib/admin/actions";
import { cx } from "@/lib/cx";

function Choice<T extends string | number>({ label, value, options, onPick, name }: { label: string; value: T; options: { v: T; l: string }[]; onPick?: (v: T) => void; name?: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-xl border-2 border-line bg-surface p-1">
      {options.map((o) => (
        <button key={String(o.v)} type={name ? "submit" : "button"} name={name} value={String(o.v)} role="radio" aria-checked={o.v === value}
          onClick={onPick ? () => onPick(o.v) : undefined}
          className={cx("rounded-lg px-4 py-2 text-sm font-bold", o.v === value ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink")}>{o.l}</button>
      ))}
    </div>
  );
}

export function ThemeChooser() {
  const { preference, setPreference } = useThemePreference();
  return <Choice<ThemePreference> label="Theme" value={preference} onPick={setPreference} options={[{ v: "light", l: "Light" }, { v: "dark", l: "Dark" }, { v: "system", l: "System" }]} />;
}

export function RangeChooser({ value }: { value: number }) {
  const [state, run, pending] = useActionState(setDefaultRange, null);
  return (
    <form action={run} className="grid justify-items-end gap-1">
      <Choice label="Default time range" value={value} name="range" options={[{ v: 7, l: "7 days" }, { v: 30, l: "30 days" }, { v: 90, l: "90 days" }]} />
      {pending ? <p className="text-sm text-ink-muted">Saving…</p> : state && <p role="status" className={cx("text-sm", state.ok ? "text-success" : "text-warning")}>{state.message}</p>}
    </form>
  );
}

export function SignOut() {
  const router = useRouter();
  return <button type="button" onClick={async () => { await authClient.signOut(); router.push("/"); }} className="rounded-xl border-2 border-line px-4 py-2 font-bold">Sign out</button>;
}
