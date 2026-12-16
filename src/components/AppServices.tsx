"use client";

import { useEffect, useRef } from "react";
import { useAccount } from "@/lib/account";
import "@/lib/install"; // starts listening for the browser's install prompt as early as possible
import { clearLearner, startLearnerSync } from "@/lib/learnerSync";
import { useAutoReview } from "@/lib/reviewEngine";
import { clearDevice, getSaved, onSavedChange, replaceSaved, type Saved } from "@/lib/progressStore";

const OWNER_KEY = "talkly-progress-owner";

/*
 * Keeps this device's progress and the signed-in account in step.
 * - First sign-in with guest progress: the guest progress moves to the account.
 * - Signing in on a new device: the account's progress is loaded.
 * - Signing out: this device's copy is cleared.
 * Renders nothing.
 */
export function AppServices() {
  const { user, pending } = useAccount();
  const uid = user?.id ?? null;
  const synced = useRef<string | null>(null);
  useAutoReview();

  useEffect(() => {
    if (pending) return;
    const owner = localStorage.getItem(OWNER_KEY);
    if (!uid) {
      if (owner) { localStorage.removeItem(OWNER_KEY); clearDevice(); clearLearner(); }
      synced.current = null;
      return;
    }
    if (synced.current === uid) return;

    let stop = false;
    let stopLearner: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const push = (keepalive = false) =>
      fetch("/api/progress", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(getSaved()), keepalive }).catch(() => {});

    (async () => {
      const res = await fetch("/api/progress").catch(() => null);
      if (stop || !res?.ok) return;
      const { data } = (await res.json()) as { data: Saved | null };
      const local = getSaved();
      const mine = owner === uid;
      if (!data) {
        if (mine || !owner) await push(); else clearDevice();
      } else if (mine && local.updatedAt > (data.updatedAt ?? 0)) {
        await push();
      } else {
        replaceSaved(data);
      }
      const off = await startLearnerSync(mine, owner).catch(() => () => {});
      if (stop) { off(); return; }
      stopLearner = off;
      localStorage.setItem(OWNER_KEY, uid);
      synced.current = uid;
    })();

    const off = onSavedChange(() => {
      if (synced.current !== uid) return;
      clearTimeout(timer);
      timer = setTimeout(() => { void push(); }, 1500);
    });
    const flush = () => { if (timer && synced.current === uid) { clearTimeout(timer); timer = undefined; void push(true); } };
    window.addEventListener("pagehide", flush);
    return () => { stop = true; off(); stopLearner?.(); flush(); window.removeEventListener("pagehide", flush); };
  }, [uid, pending]);

  return null;
}
