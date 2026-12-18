import { fitsPattern, scoreSpeech } from "@/lib/speechMatch";

/*
 * Speaking check orchestration (pure parts). After Gemini has turned the
 * learner's voice into text:
 *   1. Instant rules decide the clear cases with no AI call: nothing heard, or
 *      a "say it back" phrase heard word for word.
 *   2. Everything else goes to the judge model (Claude Haiku), which checks
 *      meaning, not just matching words, and writes one line of feedback.
 *   3. If the judge can't answer, the old pattern / word-match rules decide,
 *      so a lesson never gets stuck.
 */

export type SpeakTask =
  | { mode: "repeat"; target: string; heard: string }
  | { mode: "answer"; question: string; accept: string[]; heard: string };

export type Correction = { youSaid: string; tryInstead: string; why: string };
export type SpeakVerdict = { ok: boolean; feedback: string; correction: Correction | null; by: string };

/** A verdict without AI, or null when the case needs judgment. */
export function instantVerdict(t: SpeakTask): SpeakVerdict | null {
  if (!t.heard.trim()) return { ok: false, feedback: "I didn’t catch anything. Try again a little louder.", correction: null, by: "rules" };
  if (t.mode === "repeat" && scoreSpeech(t.target, [t.heard]).score === 100) return { ok: true, feedback: "Great, that was clear.", correction: null, by: "rules" };
  return null;
}

/** What the old rules say, used when the judge is unavailable. */
export function fallbackVerdict(t: SpeakTask): SpeakVerdict {
  const ok = t.mode === "repeat" ? scoreSpeech(t.target, [t.heard]).score >= 80 : fitsPattern([t.heard], t.accept);
  return { ok, feedback: ok ? "Good." : "Not quite yet. Listen and try again.", correction: null, by: "pattern" };
}
