"use client";

import { useSyncExternalStore } from "react";
import { rememberedAccount } from "@/lib/account";
import { activeCourseId } from "@/lib/courseStore";
import { courseUnits, getCurrentSaved, GUEST_LESSON_LIMIT, guestLessonsUsed } from "@/lib/progressStore";
import { activityOf } from "@/lib/reminderRules";

/*
 * The daily reminder on this device: one push notification a day, around the
 * hour the learner picks, only if they haven't practised yet (the rules are in
 * reminderRules.ts; the server side is /api/reminders). Guests can have it.
 *
 * Push works in Chrome, Edge, Firefox and Safari on a Mac. On iPhone and iPad
 * it works only once Voquilo is on the Home Screen: Safari tabs have no push.
 * The service worker (public/sw.js) shows the notification.
 */

const KEY = "talkly-reminder"; // { hour, endpoint } while reminders are on
const OFFER_KEY = "talkly-reminder-offer"; // "dismissed" once the learner says Not now at the end of a lesson
const REPORTED_KEY = "talkly-reminder-reported"; // the last activity the server confirmed, so it isn't sent again
const VAPID_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

type Local = { hour: number; endpoint: string };

export type ReminderState =
  | { status: "on"; hour: number }
  | { status: "off" }
  /** iPhone or iPad in a browser tab: Voquilo has to be on the Home Screen first. */
  | { status: "install" }
  /** Notifications are blocked for this site. */
  | { status: "blocked" }
  | { status: "unsupported" }
  /** The server has no push key (NEXT_PUBLIC_VAPID_PUBLIC_KEY isn't set). */
  | { status: "unavailable" }
  /** Server rendering: not known yet. */
  | { status: "unknown" };

export type TurnOnResult = "on" | "blocked" | "dismissed" | "failed";

/* ---------- local state ---------- */

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
/** True while turnOnReminders is between asking and saving, so checkReminder leaves its new subscription alone. */
let turningOn = false;

function readLocal(): Local | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as Local | null;
    return v && typeof v.endpoint === "string" && Number.isInteger(v.hour) ? v : null;
  } catch {
    return null;
  }
}

function writeLocal(v: Local | null) {
  if (v) localStorage.setItem(KEY, JSON.stringify(v));
  else localStorage.removeItem(KEY);
  localStorage.removeItem(REPORTED_KEY);
  emit();
}

const isAppleTouch = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const isStandalone = () => window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;

function support(): "ok" | "install" | "unsupported" | "unavailable" {
  if (!VAPID_KEY) return "unavailable";
  if ("serviceWorker" in navigator && "PushManager" in window && "Notification" in window) return "ok";
  return isAppleTouch() && !isStandalone() ? "install" : "unsupported";
}

let last: { key: string; state: ReminderState } | null = null;
function snapshot(): ReminderState {
  const raw = localStorage.getItem(KEY);
  const can = support();
  const permission = can === "ok" ? Notification.permission : "";
  const key = `${raw}|${can}|${permission}`;
  if (last?.key === key) return last.state;
  let state: ReminderState;
  if (can !== "ok") state = { status: can };
  else if (permission === "denied") state = { status: "blocked" };
  else {
    const local = readLocal();
    state = local && permission === "granted" ? { status: "on", hour: local.hour } : { status: "off" };
  }
  last = { key, state };
  return state;
}

const UNKNOWN: ReminderState = { status: "unknown" };

function subscribe(cb: () => void) {
  listeners.add(cb);
  // Notification permission can change in the browser's settings while the app is in the background.
  const onVisible = () => { if (document.visibilityState === "visible") cb(); };
  window.addEventListener("storage", cb);
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

/** This device's reminder, and the offer at the end of a lesson. */
export function useReminder() {
  const state = useSyncExternalStore(subscribe, snapshot, () => UNKNOWN);
  const offerDismissed = useSyncExternalStore(subscribe, () => localStorage.getItem(OFFER_KEY) === "dismissed", () => true);
  return { state, offerDismissed };
}

export function dismissReminderOffer() {
  localStorage.setItem(OFFER_KEY, "dismissed");
  emit();
}

/** The current hour, on the client (a sensible default: the learner is practising now). Null while server rendering. */
const subscribeClock = (cb: () => void) => { const t = setInterval(cb, 60_000); return () => clearInterval(t); };
export function useHourNow(): number | null {
  return useSyncExternalStore(subscribeClock, () => new Date().getHours(), () => null);
}

/** "7:00 PM" or "19:00", in the learner's own format. */
export function hourLabel(hour: number) {
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, hour));
}

/* ---------- push subscription ---------- */

function keyBytes(base64url: string) {
  const padded = (base64url + "=".repeat((4 - (base64url.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(padded);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

function sameKey(key: ArrayBuffer | null | undefined) {
  if (!key) return true; // the browser doesn't say: assume it's ours
  const a = new Uint8Array(key);
  const b = keyBytes(VAPID_KEY);
  return a.length === b.length && a.every((x, i) => x === b[i]);
}

async function pushManager() {
  const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("The service worker didn’t start")), 10_000));
  const reg = await Promise.race([navigator.serviceWorker.ready, timeout]);
  return reg.pushManager;
}

/** This browser's push subscription, made with the server's current key. `create`: subscribe if there's none. */
async function currentSubscription(create: boolean) {
  const pm = await pushManager();
  let sub = await pm.getSubscription();
  if (sub && !sameKey(sub.options?.applicationServerKey)) {
    await sub.unsubscribe().catch(() => false); // made with an old key: it can't receive our pushes
    sub = null;
  }
  if (!sub && create) sub = await pm.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID_KEY) });
  return sub;
}

/* ---------- talking to the server ---------- */

/** What the server needs to decide on a reminder: time zone, last day practised, phrases due, what's next. */
function activity() {
  const saved = getCurrentSaved();
  const a = activityOf(saved, courseUnits());
  // A guest who has used the free lessons needs an account for the next one, so remind them about reviews only.
  const locked = !rememberedAccount() && guestLessonsUsed() >= GUEST_LESSON_LIMIT;
  return { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, course: activeCourseId(), ...a, next: locked && a.next === "lesson" ? null : a.next };
}

/** `keepalive` lets the request finish after the page closes (signing out, or leaving right after a lesson). */
const send = (method: string, body: unknown, keepalive = method === "DELETE") =>
  fetch("/api/reminders", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive });

/** Identifies a report, so the same one isn't sent twice. Includes the account: signing in links the reminder to it. */
const reportKey = (endpoint: string, act: ReturnType<typeof activity>) => JSON.stringify([{ endpoint, ...act }, rememberedAccount()?.id ?? null]);

/** Save this browser's reminder on the server and on this device. */
async function register(sub: PushSubscription, hour: number) {
  const act = activity();
  const res = await send("PUT", { subscription: sub.toJSON(), hour, ...act });
  if (!res.ok) throw new Error(`Saving the reminder failed (${res.status})`);
  writeLocal({ hour, endpoint: sub.endpoint });
  localStorage.setItem(REPORTED_KEY, reportKey(sub.endpoint, act)); // the server has this activity already
}

/* ---------- actions ---------- */

/**
 * Turn the daily reminder on at `hour`. Call it straight from a tap: the
 * browser asks the learner first, and Safari only asks in response to one.
 */
export async function turnOnReminders(hour: number): Promise<TurnOnResult> {
  if (support() !== "ok") return "failed";
  turningOn = true;
  try {
    const permission = await Notification.requestPermission();
    emit();
    if (permission === "denied") return "blocked";
    if (permission !== "granted") return "dismissed";
    const sub = await currentSubscription(true);
    if (!sub) return "failed";
    await register(sub, hour);
    return "on";
  } catch {
    return "failed";
  } finally {
    turningOn = false;
  }
}

export async function changeReminderHour(hour: number): Promise<boolean> {
  const local = readLocal();
  if (!local) return false;
  try {
    const sub = await currentSubscription(true);
    if (!sub) return false;
    await register(sub, hour);
    return true;
  } catch {
    return false;
  }
}

/** Turn reminders off on this device (also used when the learner signs out). */
export async function turnOffReminders() {
  const local = readLocal();
  if (local) writeLocal(null);
  try {
    const sub = await currentSubscription(false);
    await sub?.unsubscribe();
  } catch {
    // no service worker: nothing to unsubscribe
  }
  // If this doesn't reach the server, the push service will report the subscription gone and the server drops it.
  if (local) await send("DELETE", { endpoint: local.endpoint }).catch(() => {});
}

/**
 * Tell the server about this device's latest activity, if reminders are on
 * and something changed. `leaving`: the app is closing or going to the background.
 */
export async function reportActivity(leaving = false) {
  const local = readLocal();
  if (!local || !navigator.onLine) return;
  const act = activity();
  const key = reportKey(local.endpoint, act);
  if (localStorage.getItem(REPORTED_KEY) === key) return;
  const res = await send("PATCH", { endpoint: local.endpoint, ...act }, leaving).catch(() => null);
  if (res?.ok) localStorage.setItem(REPORTED_KEY, key);
  else if (res?.status === 404) await checkReminder(true); // the server dropped it: subscribe again
}

/**
 * When the app opens: make sure this device's reminder matches what it shows.
 * On: if notifications were switched off in the browser, turn it off; if the
 * browser replaced the subscription (or the server's key changed), register
 * the new one. Off: drop any leftover subscription (say, from before the
 * site's data was cleared), so nobody gets reminders they can't switch off.
 */
export async function checkReminder(force = false) {
  const local = readLocal();
  if (support() !== "ok") return;
  if (!local) {
    if (Notification.permission !== "granted" || turningOn) return;
    const sub = await currentSubscription(false).catch(() => null);
    if (sub && !turningOn && !readLocal()) {
      await send("DELETE", { endpoint: sub.endpoint }).catch(() => {});
      await sub.unsubscribe().catch(() => false);
    }
    return;
  }
  if (Notification.permission !== "granted") {
    await turnOffReminders();
    return;
  }
  try {
    const sub = await currentSubscription(true);
    if (!sub) return;
    if (force || sub.endpoint !== local.endpoint) {
      await register(sub, local.hour);
      if (sub.endpoint !== local.endpoint) await send("DELETE", { endpoint: local.endpoint }).catch(() => {});
      return;
    }
  } catch {
    return; // offline or no service worker: try again next time
  }
  await reportActivity();
}

/** The app icon's badge: review phrases due today. Only installed apps show it; elsewhere it does nothing. */
export function showDueBadge(count: number) {
  const nav = navigator as Navigator & { setAppBadge?: (n?: number) => Promise<void>; clearAppBadge?: () => Promise<void> };
  if (!nav.setAppBadge || !nav.clearAppBadge) return;
  (count > 0 ? nav.setAppBadge(count) : nav.clearAppBadge()).catch(() => {});
}
