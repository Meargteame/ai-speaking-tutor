"use client";
import { useEffect, useState } from "react";
import { useAccount } from "@/lib/account";

let known: { for: string; premium: boolean } | null = null;

/** Whether the signed-in learner is on Premium. Checked once per sign-in and remembered. */
export function usePremium() {
  const { user, pending } = useAccount();
  const id = user?.id ?? null;
  const [premium, setPremium] = useState(() => (known && known.for === id ? known.premium : false));
  useEffect(() => {
    if (pending || !id) return;
    if (known && known.for === id) return;
    let live = true;
    fetch("/api/premium").then((r) => r.json()).then((d: { premium?: boolean }) => { known = { for: id, premium: !!d.premium }; if (live) setPremium(!!d.premium); }).catch(() => {});
    return () => { live = false; };
  }, [id, pending]);
  return id ? premium : false;
}
