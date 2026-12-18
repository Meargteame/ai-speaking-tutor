"use client";

import { useActionState, useState } from "react";
import { deleteAccount, grantPremium, removePremium, resetProgress, type ActionState } from "@/lib/admin/actions";
import { cx } from "@/lib/cx";

const btn = "rounded-xl px-4 py-2 font-bold disabled:opacity-50";
const input = "rounded-xl border-2 border-line bg-surface px-3 py-2 outline-none focus:border-primary";

function Note({ state }: { state: ActionState }) {
  if (!state) return null;
  return <p role="status" className={cx("mt-2 text-sm", state.ok ? "text-success" : "text-warning")}>{state.ok ? "✓ " : "⚠ "}{state.message}</p>;
}

/** Type-the-email confirmation for actions that can't be undone. */
function Dangerous({ userId, email, label, explain, action, disabled }: { userId: string; email: string; label: string; explain: string; action: (s: ActionState, f: FormData) => Promise<ActionState>; disabled?: string }) {
  const [state, run, pending] = useActionState(action, null);
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const match = typed.trim().toLowerCase() === email.toLowerCase();
  return (
    <div className="rounded-xl border-2 border-line p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">{label}</p>
          <p className="text-sm text-ink-muted">{disabled ?? explain}</p>
        </div>
        {!open && <button type="button" disabled={!!disabled} onClick={() => setOpen(true)} className={cx(btn, "border-2 border-warning text-warning")}>{label}…</button>}
      </div>
      {open && (
        <form action={run} className="mt-3 flex flex-wrap items-center gap-2">
          <input type="hidden" name="userId" value={userId} />
          <label className="sr-only" htmlFor={`c-${label}`}>Type the learner’s email to confirm</label>
          <input id={`c-${label}`} name="confirm" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={email} autoComplete="off" className={cx(input, "min-w-0 flex-1")} />
          <button disabled={!match || pending} className={cx(btn, "bg-warning text-on-primary")}>{pending ? "Working…" : `Yes, ${label.toLowerCase()}`}</button>
          <button type="button" onClick={() => { setOpen(false); setTyped(""); }} className="px-2 text-sm text-ink-muted underline">Cancel</button>
          <p className="w-full text-sm text-ink-muted">Type <strong>{email}</strong> to confirm.</p>
        </form>
      )}
      <Note state={state} />
    </div>
  );
}

export function LearnerActions({ userId, email, premium, isSelf }: { userId: string; email: string; premium: { plan: string; until: string | null } | null; isSelf: boolean }) {
  const [grantState, grant, granting] = useActionState(grantPremium, null);
  const [removeState, remove, removing] = useActionState(removePremium, null);
  return (
    <section className="rounded-2xl border-2 border-line bg-surface p-5">
      <h2 className="font-display text-xl">Actions</h2>
      <p className="text-sm text-ink-muted">Every action is recorded with your email.</p>

      <div className="mt-4 rounded-xl border-2 border-line p-4">
        <p className="font-bold">Premium</p>
        <p className="text-sm text-ink-muted">
          {premium ? `On the “${premium.plan}” plan${premium.until ? ` until ${premium.until.slice(0, 10)}` : " with no end date"}. Adding days extends from the current end date.` : "Not Premium. Give access for support, a partner, or a refund."}
        </p>
        <form action={grant} className="mt-3 flex flex-wrap items-end gap-2">
          <input type="hidden" name="userId" value={userId} />
          <label className="grid gap-1 text-sm text-ink-muted">How long
            <select name="days" defaultValue="30" className={input}>
              <option value="7">7 days</option><option value="30">30 days</option><option value="90">90 days</option><option value="365">1 year</option><option value="forever">No end date</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm text-ink-muted">Plan name
            <input name="plan" defaultValue={premium?.plan ?? "manual"} className={cx(input, "w-36")} />
          </label>
          <button disabled={granting} className={cx(btn, "bg-primary text-on-primary")}>{granting ? "Saving…" : premium ? "Extend Premium" : "Give Premium"}</button>
        </form>
        {premium && (
          <form action={remove} className="mt-3">
            <input type="hidden" name="userId" value={userId} />
            <button disabled={removing} className="text-sm font-bold text-warning underline">{removing ? "Removing…" : "Remove Premium now"}</button>
          </form>
        )}
        <Note state={grantState} />
        <Note state={removeState} />
      </div>

      <div className="mt-3 rounded-xl border-2 border-line p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-bold">Export their data</p>
            <p className="text-sm text-ink-muted">Everything stored about this learner, as a JSON file (for a data request). Passwords and login tokens are left out.</p>
          </div>
          <a href={`/admin/learners/${encodeURIComponent(userId)}/export`} className={cx(btn, "border-2 border-line")}>Download</a>
        </div>
      </div>

      <div className="mt-3 grid gap-3">
        <Dangerous userId={userId} email={email} label="Reset progress" action={resetProgress}
          explain="Clears lessons, streak, review, checkpoints, stories, sounds, free talk and what the tutor remembers. Their account and Premium stay." />
        <Dangerous userId={userId} email={email} label="Delete account" action={deleteAccount}
          disabled={isSelf ? "This is your own account; it can’t be deleted from here." : undefined}
          explain="Removes the account and everything stored with it, for good. Their friends lose them from their lists." />
      </div>
    </section>
  );
}
