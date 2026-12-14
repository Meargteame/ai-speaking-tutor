"use client";

import { authClient } from "@/lib/auth-client";

/** The signed-in learner, if any. `pending` is true until the session check finishes. */
export function useAccount() {
  const { data, isPending } = authClient.useSession();
  const user = data?.user ?? null;
  return { user, signedIn: !!user, pending: isPending, name: user?.name ?? null };
}
