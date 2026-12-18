"use client";

import { useActionState } from "react";
import { checkAlertsNow } from "@/lib/admin/actions";
import { cx } from "@/lib/cx";

export function CheckNow() {
  const [state, run, pending] = useActionState(checkAlertsNow, null);
  return (
    <form action={run} className="grid justify-items-end gap-1">
      <button disabled={pending} className="rounded-xl bg-primary px-4 py-2 font-bold text-on-primary disabled:opacity-50">{pending ? "Checking…" : "Check now"}</button>
      {state && <p role="status" className={cx("text-sm", state.ok ? "text-ink-muted" : "text-warning")}>{state.message}</p>}
    </form>
  );
}
