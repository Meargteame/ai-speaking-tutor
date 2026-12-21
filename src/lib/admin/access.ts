import { cookies, headers } from "next/headers";
import { DEFAULT_COURSE, isOpenCourse, type CourseId } from "@/lib/course";
import { notFound } from "next/navigation";
import { io } from "next/cache";
import { auth } from "@/lib/auth";
import { loadSettings, settings } from "@/lib/settings";

/** Owners: the emails in ADMIN_EMAILS. They can't be removed from the console. */
export const ownerEmails = () => (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

/** Everyone with console access: owners plus the admins added in Settings. */
export async function adminEmails(): Promise<string[]> {
  await loadSettings();
  return [...new Set([...ownerEmails(), ...settings().extraAdmins])];
}

/** The signed-in admin, or null. */
export async function currentAdmin() {
  await io(); // the settings check reads the clock, so render this at request time
  const [session, admins] = await Promise.all([auth.api.getSession({ headers: await headers() }), adminEmails()]);
  return session && admins.includes(session.user.email.toLowerCase()) ? session.user : null;
}

/** The signed-in admin, or a 404 for everyone else. */
export async function requireAdmin() {
  const me = await currentAdmin();
  if (!me) notFound();
  return me;
}

export const RANGES = [7, 30, 90] as const;
export type Range = (typeof RANGES)[number];
export const RANGE_COOKIE = "talkly-admin-range";
const isRange = (n: number): n is Range => (RANGES as readonly number[]).includes(n);

/** The admin's saved default range (Settings), or 30 days. */
export async function defaultRange(): Promise<Range> {
  const n = Number((await cookies()).get(RANGE_COOKIE)?.value);
  return isRange(n) ? n : 30;
}

/** The course in the URL (?course=fr), else the default course. Only courses learners can pick. */
export function courseOf(v: string | string[] | undefined): CourseId {
  const id = Array.isArray(v) ? v[0] : v;
  return isOpenCourse(id) ? id : DEFAULT_COURSE;
}

/** The range in the URL, else the saved default. */
export async function rangeOf(v: string | string[] | undefined): Promise<Range> {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return isRange(n) ? n : defaultRange();
}
