"use client";
import { syncables as checkpoints } from "@/lib/checkpointStore";
import { syncable as course } from "@/lib/courseStore";
import { syncable as memory } from "@/lib/memory";
import { courseProgress } from "@/lib/progressStore";
import { syncables as sounds } from "@/lib/soundStore";
import { syncables as stories } from "@/lib/storyStore";
import { syncables as talk } from "@/lib/talkStore";
import { syncables as translations } from "@/lib/translateStore";

/*
 * Keeps the device-only learner stores in step with the account.
 * Same rules as progress: guest data moves to the account on first sign-in,
 * a new device loads the account's data, and the newer side wins per area.
 */
export type Syncable = { ns: string; get: () => unknown; set: (d: unknown) => void; clear: () => void; subscribe: (cb: () => void) => () => void };
// The course choice first, so the right course's data is on screen. Course areas come once per course (see learnerAreas).
const all: Syncable[] = [course, memory, ...courseProgress, ...sounds, ...stories, ...translations, ...talk, ...checkpoints];

const META = "talkly-sync-meta";
const readMeta = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(META) ?? "{}") as Record<string, number>; } catch { return {}; } };
const writeMeta = (m: Record<string, number>) => { try { localStorage.setItem(META, JSON.stringify(m)); } catch { /* private mode */ } };
const hasData = (d: unknown) => (Array.isArray(d) ? d.length > 0 : !!d && typeof d === "object" && Object.values(d as object).some((v) => (Array.isArray(v) ? v.length > 0 : v && typeof v === "object" ? Object.keys(v).length > 0 : !!v)));

export function clearLearner() { all.forEach((s) => s.clear()); writeMeta({}); }

/** Reconcile every area once, then push changes as they happen. Returns a stop function. */
export async function startLearnerSync(mine: boolean, owner: string | null): Promise<() => void> {
  const res = await fetch("/api/learner").catch(() => null);
  if (!res?.ok) return () => {}; // tables not set up, or offline: stay device-only
  const { items } = (await res.json()) as { items: Record<string, { data: unknown; updatedAt: number }> };
  const meta = readMeta();
  let applying = false;
  const push = (s: Syncable, keepalive = false) => {
    const at = meta[s.ns] ?? Date.now();
    return fetch("/api/learner", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ namespace: s.ns, data: s.get(), updatedAt: at }), keepalive }).catch(() => {});
  };

  for (const s of all) {
    const remote = items[s.ns];
    const local = s.get();
    const localAt = meta[s.ns] ?? (hasData(local) ? 1 : 0);
    applying = true;
    if (!remote) {
      if (hasData(local) && (mine || !owner)) { meta[s.ns] = localAt || Date.now(); await push(s); } else if (!mine && owner) s.clear();
    } else if (mine && hasData(local) && localAt > remote.updatedAt) {
      await push(s);
    } else {
      s.set(remote.data);
      meta[s.ns] = remote.updatedAt;
    }
    applying = false;
  }
  writeMeta(meta);

  const timers = new Map<string, ReturnType<typeof setTimeout>>();
  const offs = all.map((s) => s.subscribe(() => {
    if (applying) return;
    meta[s.ns] = Date.now();
    writeMeta(meta);
    clearTimeout(timers.get(s.ns));
    timers.set(s.ns, setTimeout(() => { timers.delete(s.ns); void push(s); }, 2000));
  }));
  const flush = () => { for (const [ns, t] of timers) { clearTimeout(t); const s = all.find((x) => x.ns === ns); if (s) void push(s, true); } timers.clear(); };
  window.addEventListener("pagehide", flush);
  return () => { offs.forEach((f) => f()); flush(); window.removeEventListener("pagehide", flush); };
}
