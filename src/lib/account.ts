"use client";

import { useEffect, useSyncExternalStore } from "react";
import { authClient } from "@/lib/auth-client";

export type AccountUser = { id: string; name: string; email: string };

/*
 * When the session check can't reach the server (offline, or a server
 * error), the auth client reports no user. Treating that as "signed out"
 * would put a sign-up wall in front of an offline learner and clear this
 * device's progress. So we keep the account this device last confirmed and
 * use it until the server can answer again. A real sign-out (the server says
 * there is no session) forgets it.
 */
const KEY = "talkly-last-account";
let last: { raw: string | null; user: AccountUser | null } = { raw: null, user: null };

function remembered(): AccountUser | null {
  const raw = localStorage.getItem(KEY);
  if (raw !== last.raw) {
    let user: AccountUser | null = null;
    try { user = raw ? (JSON.parse(raw) as AccountUser) : null; } catch { user = null; }
    last = { raw, user };
  }
  return last.user;
}
/** The account this device last confirmed, for code outside React. Null for guests. */
export const rememberedAccount = remembered;

const listeners = new Set<() => void>();
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => { listeners.delete(onChange); window.removeEventListener("storage", onChange); };
}
function remember(user: AccountUser | null) {
  const raw = user ? JSON.stringify(user) : null;
  if (raw === localStorage.getItem(KEY)) return;
  if (raw) localStorage.setItem(KEY, raw); else localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

/** The signed-in learner, if any. `pending` is true until the session check finishes. */
export function useAccount() {
  const { data, isPending, error, refetch } = authClient.useSession();
  const saved = useSyncExternalStore(subscribe, remembered, () => null);
  const id = data?.user?.id ?? null;
  const name = data?.user?.name ?? "";
  const email = data?.user?.email ?? "";
  const live: AccountUser | null = id ? { id, name, email } : null;
  const unreachable = !!error && (error as { status?: number }).status !== 401;

  useEffect(() => {
    if (id) remember({ id, name, email });
    else if (!isPending && !unreachable) remember(null); // the server says: signed out
  }, [id, name, email, isPending, unreachable]);

  // Back online after a failed check: ask again.
  useEffect(() => {
    if (!unreachable) return;
    const retry = () => { void refetch(); };
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [unreachable, refetch]);

  const user = live ?? (unreachable ? saved : null);
  return { user, signedIn: !!user, pending: isPending, name: user?.name ?? null };
}
