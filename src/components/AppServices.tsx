"use client";

import { useEffect, useRef } from "react";
import { useAccount } from "@/lib/account";
import "@/lib/install"; // starts listening for the browser's install prompt as early as possible
import { clearLearner, startLearnerSync } from "@/lib/learnerSync";
import { useAutoReview } from "@/lib/reviewEngine";
import { clearDevice, getSaved, onSavedChange, replaceSaved, useCourse, type Saved } from "@/lib/progressStore";
import { COURSES } from "@/lib/course";
import { CourseReady, onCourseChange, useCourseId } from "@/lib/courseStore";
import { checkReminder, reportActivity, showDueBadge, turnOffReminders } from "@/lib/reminders";
import { unitAudio } from "@/lib/speak";

const OWNER_KEY = "talkly-progress-owner";

/*
 * Keeps this device's progress and the signed-in account in step.
 * - First sign-in with guest progress: the guest progress moves to the account.
 * - Signing in on a new device: the account's progress is loaded.
 * - Signing out: this device's copy is cleared, and its daily reminder turned off.
 * - Offline: progress is saved on this device and sent when the connection returns.
 * - The other practice areas (sounds, stories, talk, checkpoints...) sync the same
 *   way through learnerSync, and new review cards are suggested (useAutoReview).
 * Also keeps the app ready offline (useOfflineReady) and the daily reminder
 * up to date (useReminderUpkeep). Renders nothing.
 */
export function AppServices() {
  const { user, pending } = useAccount();
  const uid = user?.id ?? null;
  const synced = useRef<string | null>(null);
  /** The running learner-data sync and whose it is (outlives effect re-runs for the same account). */
  const learner = useRef<{ uid: string; off: () => void } | null>(null);
  useAutoReview();

  useEffect(() => {
    if (pending) return;
    const owner = localStorage.getItem(OWNER_KEY);
    if (learner.current && learner.current.uid !== uid) { learner.current.off(); learner.current = null; }
    if (!uid) {
      if (owner) { localStorage.removeItem(OWNER_KEY); clearDevice(); clearLearner(); void turnOffReminders(); }
      synced.current = null;
      return;
    }

    let stop = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const push = (keepalive = false) =>
      fetch("/api/progress", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(getSaved()), keepalive }).catch(() => {});

    let starting = false;
    const start = async () => {
      if (starting) return;
      starting = true;
      try {
        const res = await fetch("/api/progress").catch(() => null);
        if (stop || !res?.ok) return; // offline: progress stays on this device until we reconnect
        const { data } = (await res.json()) as { data: Saved | null };
        const local = getSaved();
        const prevOwner = localStorage.getItem(OWNER_KEY);
        const mine = prevOwner === uid;
        if (!data) {
          if (mine || !prevOwner) await push(); else clearDevice();
        } else if (mine && local.updatedAt > (data.updatedAt ?? 0)) {
          await push();
        } else {
          replaceSaved(data);
        }
        if (!learner.current) {
          const offLearner = await startLearnerSync(mine, prevOwner).catch(() => () => {});
          if (stop) { offLearner(); return; }
          learner.current = { uid, off: offLearner };
        }
        localStorage.setItem(OWNER_KEY, uid);
        synced.current = uid;
      } finally {
        starting = false;
      }
    };
    if (synced.current !== uid) void start(); // already in step: just listen for changes again

    const off = onSavedChange(() => {
      if (synced.current !== uid) return;
      clearTimeout(timer);
      timer = setTimeout(() => { void push(); }, 1500);
    });
    const flush = () => { if (timer && synced.current === uid) { clearTimeout(timer); timer = undefined; void push(true); } };
    // Back online: send what was saved offline, or finish the first sync if it never got through.
    const reconnect = () => { if (synced.current === uid) void push(); else void start(); };
    window.addEventListener("pagehide", flush);
    window.addEventListener("online", reconnect);
    return () => { stop = true; off(); flush(); window.removeEventListener("pagehide", flush); window.removeEventListener("online", reconnect); };
  }, [uid, pending]);

  useOfflineReady();
  useReminderUpkeep();
  return <CourseReady />;
}

/*
 * The daily reminder (src/lib/reminders.ts). When the app opens, check that
 * a reminder that's on still works. After practice, tell the server, so it
 * doesn't remind someone who has already practised today: a few seconds
 * after each change, or straight away if the app is closed or hidden.
 * Also keeps the app icon's badge at the number of review phrases due.
 */
function useReminderUpkeep() {
  const { today } = useCourse();
  const due = today.dueReview;

  useEffect(() => {
    void checkReminder();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const soon = () => { clearTimeout(timer); timer = setTimeout(() => { timer = undefined; void reportActivity(); }, 3000); };
    const now = () => { if (timer) { clearTimeout(timer); timer = undefined; void reportActivity(true); } };
    const onHide = () => { if (document.visibilityState === "hidden") now(); };
    const off = onSavedChange(soon);
    const offCourse = onCourseChange(soon); // the reminder names the course's language
    window.addEventListener("online", soon);
    window.addEventListener("pagehide", now);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      now();
      off();
      offCourse();
      window.removeEventListener("online", soon);
      window.removeEventListener("pagehide", now);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, []);

  useEffect(() => { showDueBadge(due); }, [due]);
}

const SAVED_KEY = "talkly-offline-saved";
/** Pages that should open without a connection. */
const OFFLINE_PAGES = ["/course", "/lesson", "/review", "/checkpoint", "/progress", ...new Set(COURSES.flatMap((c) => c.units.map((u) => `/guide/${u.id}`)))];

/*
 * Offline lessons. The service worker (public/sw.js) keeps pages and course
 * recordings on the device. Once a day, and whenever the learner reaches a
 * new unit, it is asked to save the app's pages plus the recordings for the
 * current and next unit. Only in production: in development the worker runs
 * with saving off (it still shows reminders), so it never serves stale code.
 */
function useOfflineReady() {
  const { current, onboarded, lessonsFinished } = useCourse();
  const courseId = useCourseId();
  const unit = current?.id ?? null;
  const learning = onboarded || lessonsFinished > 0; // visitors who never start a lesson don't download the course

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const script = process.env.NODE_ENV === "production" ? "/sw.js" : "/sw.js?cache=off";
    navigator.serviceWorker.register(script, { scope: "/", updateViaCache: "none" }).catch(() => {});
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator) || !learning) return;
    let stop = false;
    void navigator.serviceWorker.ready.then(async (reg) => {
      if (stop || !navigator.onLine || !reg.active) return;
      const mark = `${courseId}|${unit ?? "done"}|${new Date().toDateString()}`;
      if (localStorage.getItem(SAVED_KEY) === mark) return;
      const audio = unit === null ? [] : [...(await unitAudio(unit)), ...(await unitAudio(unit + 1))];
      if (stop || !reg.active) return;
      reg.active.postMessage({ type: "save", pages: OFFLINE_PAGES, audio });
      localStorage.setItem(SAVED_KEY, mark);
    });
    return () => { stop = true; };
  }, [unit, learning, courseId]);
}
