import { activeCourseId } from "@/lib/courseStore";
import { fallbackVerdict, instantVerdict, type SpeakTask, type SpeakVerdict } from "@/lib/engine/speakCheck";

/**
 * Judge a spoken (or typed) answer: clear cases on the device, the rest by the
 * AI judge (/api/speak-check). Offline, slow or failing: the old rules decide
 * on the device, so the learner can always carry on.
 */
export async function judgeSpeech(task: SpeakTask): Promise<SpeakVerdict> {
  const instant = instantVerdict(task);
  if (instant) return instant;
  if (typeof navigator !== "undefined" && !navigator.onLine) return fallbackVerdict(task);
  try {
    const res = await fetch("/api/speak-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...task, course: activeCourseId() }),
      signal: AbortSignal.timeout(8000),
    });
    const v = (await res.json()) as Partial<SpeakVerdict>;
    if (!res.ok || typeof v.ok !== "boolean") return fallbackVerdict(task);
    return { ok: v.ok, feedback: v.feedback ?? "", correction: v.correction ?? null, by: v.by ?? "ai" };
  } catch {
    return fallbackVerdict(task);
  }
}
