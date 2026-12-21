import { generate } from "@/lib/ai";
import { speakAnswer, speakRepeat } from "@/lib/aiPrompts";
import { schemasFor } from "@/lib/aiSchemas";
import { getCourse } from "@/lib/course";
import { fallbackVerdict, instantVerdict, type SpeakTask, type SpeakVerdict } from "@/lib/engine/speakCheck";
import { aiGate } from "@/lib/usage";

/*
 * Judges one spoken answer in a lesson, after speech-to-text (the browser's
 * recogniser or Gemini via /api/transcribe):
 *   instant rules -> Claude Haiku (Gemini if Claude is down) -> old pattern rules.
 * Always answers 200 with a verdict, so a lesson never gets stuck.
 *
 *   POST { mode: "repeat", target, heard } | { mode: "answer", question, accept, heard }
 *   (plus course: "es" | "fr", Spanish when missing)
 *   -> { ok, feedback, correction: { youSaid, tryInstead, why } | null, by }
 */

const JUDGE = "claude-haiku-5-5";
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function parse(b: Record<string, unknown>): SpeakTask | null {
  const heard = str(b.heard, 300);
  if (b.mode === "repeat") {
    const target = str(b.target, 200);
    return target ? { mode: "repeat", target, heard } : null;
  }
  if (b.mode === "answer") {
    const question = str(b.question, 200);
    const accept = (Array.isArray(b.accept) ? b.accept : []).slice(0, 20).map((a) => str(a, 60)).filter(Boolean);
    return question ? { mode: "answer", question, accept, heard } : null;
  }
  return null;
}

export async function POST(request: Request) {
  let b: Record<string, unknown> = {};
  try { b = await request.json(); } catch { /* below */ }
  const task = parse(b);
  if (!task) return Response.json({ error: "Send mode, heard, and target or question." }, { status: 400 });

  const instant = instantVerdict(task);
  if (instant) return Response.json(instant);

  const gate = await aiGate();
  if (!gate.ok) return Response.json(fallbackVerdict(task)); // out of AI for today: the old rules still work

  try {
    const { meta } = getCourse(typeof b.course === "string" ? b.course : null);
    const system = task.mode === "repeat" ? speakRepeat(meta, task.target) : speakAnswer(meta, task.question, task.accept);
    const j = await generate(schemasFor(meta).SpeakJudge, system, `<said>${task.heard}</said>`, { name: "speak_check", maxTokens: 400, claude: JUDGE, fast: true });
    const c = j.correction;
    const correction = c && str(c.tryInstead, 200) && str(c.youSaid, 200).toLowerCase() !== str(c.tryInstead, 200).toLowerCase()
      ? { youSaid: str(c.youSaid, 200), tryInstead: str(c.tryInstead, 200), why: str(c.why, 200) } : null;
    const verdict: SpeakVerdict = { ok: j.ok, feedback: str(j.feedback, 160) || (j.ok ? "Good." : "Not quite yet."), correction, by: "ai" };
    return Response.json(verdict);
  } catch {
    return Response.json(fallbackVerdict(task));
  }
}
