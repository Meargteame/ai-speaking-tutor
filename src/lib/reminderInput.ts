import { createECDH } from "node:crypto";
import { DEFAULT_COURSE, isCourseId, type CourseId } from "@/lib/course";
import type { Activity } from "./reminderRules";

/*
 * Checks what a browser sends to /api/reminders, on the server. Anything
 * unexpected is refused rather than repaired.
 */

/**
 * Push services we deliver to. A subscription's endpoint is an address our
 * server will post to, so only these hosts are accepted. Otherwise a visitor
 * could make the server send requests anywhere.
 */
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/, // Chrome, Android, Samsung Internet, Opera, Brave
  /^android\.googleapis\.com$/, // older Chrome subscriptions
  /^([a-z0-9-]+\.)*push\.services\.mozilla\.com$/, // Firefox
  /^[a-z0-9-]+\.notify\.windows\.com$/, // Edge on Windows
  /^web\.push\.apple\.com$/, // Safari on Mac, iPhone and iPad (Home Screen apps)
];

const BASE64URL = /^[A-Za-z0-9_-]+={0,2}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MAX_DUE_DAYS = 400;

export type Subscription = { endpoint: string; keys: { p256dh: string; auth: string } };
export type ReportedActivity = Activity & { timeZone: string; course: CourseId };

/** The push service host of an https endpoint, whether or not we accept it (for logging refusals). */
export function pushHost(endpoint: unknown): string | null {
  if (typeof endpoint !== "string" || endpoint.length > 1024) return null;
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" ? url.hostname : null;
  } catch {
    return null;
  }
}

export const isPushService = (host: string) => PUSH_HOSTS.some((re) => re.test(host));

/** An endpoint on one of the accepted push services, exactly as the browser gave it (it's the row's key). */
export function parseEndpoint(v: unknown): string | null {
  const host = pushHost(v);
  if (!host || !isPushService(host)) return null;
  const url = new URL(v as string);
  if (url.username || url.password || url.port) return null;
  return v as string;
}

function bytes(v: unknown, length: number): Buffer | null {
  if (typeof v !== "string" || v.length > 200 || !BASE64URL.test(v)) return null;
  const b = Buffer.from(v.replace(/=+$/, ""), "base64url");
  return b.length === length ? b : null;
}

/** A browser's public key must be a point on the P-256 curve, or encrypting to it fails later. */
function validKey(p256dh: Buffer) {
  if (p256dh[0] !== 0x04) return false;
  try {
    const ecdh = createECDH("prime256v1");
    ecdh.generateKeys();
    ecdh.computeSecret(p256dh);
    return true;
  } catch {
    return false;
  }
}

/** A PushSubscription as the browser's toJSON() gives it. */
export function parseSubscription(v: unknown): Subscription | null {
  if (!v || typeof v !== "object") return null;
  const { endpoint, keys } = v as { endpoint?: unknown; keys?: { p256dh?: unknown; auth?: unknown } };
  const href = parseEndpoint(endpoint);
  if (!href || !keys || typeof keys !== "object") return null;
  const p256dh = bytes(keys.p256dh, 65);
  const auth = bytes(keys.auth, 16);
  if (!p256dh || !auth || !validKey(p256dh)) return null;
  return { endpoint: href, keys: { p256dh: p256dh.toString("base64url"), auth: auth.toString("base64url") } };
}

export function parseHour(v: unknown): number | null {
  return typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 23 ? v : null;
}

/** An IANA time zone, in its canonical spelling. */
export function parseTimeZone(v: unknown): string | null {
  if (typeof v !== "string" || v.length === 0 || v.length > 64) return null;
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: v }).resolvedOptions().timeZone;
  } catch {
    return null;
  }
}

function parseDay(v: unknown): string | null {
  if (typeof v !== "string" || !DAY.test(v)) return null;
  const [y, m, d] = v.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? v : null;
}

/** The learner's activity, sent with a subscription or on its own. Missing fields mean "nothing yet". */
export function parseActivity(v: Record<string, unknown>): ReportedActivity | null {
  const timeZone = parseTimeZone(v.timeZone);
  if (!timeZone) return null;
  const practisedOn = v.practisedOn == null ? null : parseDay(v.practisedOn);
  if (v.practisedOn != null && !practisedOn) return null;
  const next = v.next == null ? null : v.next === "lesson" || v.next === "checkpoint" ? v.next : undefined;
  if (next === undefined) return null;
  const due: Record<string, number> = {};
  if (v.due != null) {
    if (typeof v.due !== "object" || Array.isArray(v.due)) return null;
    const entries = Object.entries(v.due as Record<string, unknown>);
    if (entries.length > MAX_DUE_DAYS) return null;
    for (const [day, n] of entries) {
      if (!parseDay(day) || typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > 100_000) return null;
      if (n > 0) due[day] = n;
    }
  }
  // Browsers from before courses send none: they were on the default course.
  if (v.course != null && !isCourseId(v.course)) return null;
  const course = isCourseId(v.course) ? v.course : DEFAULT_COURSE;
  return { timeZone, practisedOn, due, next, course };
}
