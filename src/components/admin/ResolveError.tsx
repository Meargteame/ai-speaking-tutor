"use client";

import { useActionState } from "react";
import { resolveError } from "@/lib/admin/actions";

export function ResolveError({ fingerprint }: { fingerprint: string }) {
  const [state, run, pending] = useActionState(resolveError, null);
  if (state?.ok) return <p role="status" className="text-sm text-success">✓ Marked fixed</p>;
  return (
    <form action={run}>
      <input type="hidden" name="fingerprint" value={fingerprint} />
      <button disabled={pending} className="rounded-xl border-2 border-line px-3 py-1.5 text-sm font-bold hover:bg-surface-2 disabled:opacity-50">{pending ? "Saving…" : "Mark fixed"}</button>
      {state && !state.ok && <p role="status" className="mt-1 text-sm text-warning">{state.message}</p>}
    </form>
  );
}
