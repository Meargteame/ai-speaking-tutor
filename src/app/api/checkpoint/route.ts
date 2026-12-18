import { aiFailure, generate } from "@/lib/ai";
import * as prompts from "@/lib/aiPrompts";
import { schemasFor } from "@/lib/aiSchemas";
import { gradeTurn, speakerName, transcript, type Line } from "@/lib/engine/grade";
import { runCheckpointTurn, type TurnDeps } from "@/lib/engine/checkpointGraph";
import { aiGate } from "@/lib/usage";
import { getCourse } from "@/lib/course";

/*
 * The AI checkpoint. Each turn runs a small LangGraph (engine/checkpointGraph.ts):
 * a GRADER decides which tasks the learner's message completed, the APP decides
 * whether it is over and whether the learner is stuck, and a PARTNER writes the
 * next line in character (retried once if it comes back empty or repeated).
 * The partner never grades itself. If this route can't run (no key, API down),
 * the client quietly falls back to the scripted checkpoint.
 */

type Body = { course?: unknown; unitId?: unknown; history?: unknown; said?: unknown; done?: unknown; facts?: unknown; mode?: unknown; stuck?: unknown };

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

export async function POST(request: Request) {
  let b: Body = {};
  try { b = (await request.json()) as Body; } catch { /* handled below */ }
  const unitId = typeof b.unitId === "number" ? b.unitId : NaN;
  const course = getCourse(typeof b.course === "string" ? b.course : null);
  const cp = course.checkpoints[unitId];
  if (!cp) return Response.json({ error: "Unknown unit" }, { status: 400 });

  const history: Line[] = (Array.isArray(b.history) ? b.history : []).slice(-24).flatMap((m) => {
    const o = m as { who?: unknown; es?: unknown };
    const es = str(o?.es, 300);
    return es && (o.who === "waiter" || o.who === "you") ? [{ who: o.who as Line["who"], es }] : [];
  });
  const said = b.said === null || b.said === undefined ? null : str(b.said, 200) ?? "";
  const done = (Array.isArray(b.done) ? b.done : []).filter((x): x is string => typeof x === "string" && cp.tasks.some((t) => t.id === x));
  const known = (Array.isArray(b.facts) ? b.facts : []).slice(0, 12).flatMap((f) => { const x = str(f, 100); return x ? [x] : []; });
  const mode = b.mode === "challenge" ? "challenge" : "guided";
  const stuck = typeof b.stuck === "number" && b.stuck >= 0 ? Math.min(10, Math.floor(b.stuck)) : 0;
  const gate = await aiGate();
  if (!gate.ok) return gate.response;
  const vocab = course.unitPhrases(unitId).map((p) => p.es).join(" | ");
  const who = speakerName(cp);

  const deps: TurnDeps = {
    grade: (...a) => gradeTurn(course, ...a),
    reply: async (s) => {
      const r = await generate(schemasFor(course.meta).PartnerLine, prompts.checkpointPartner(course.meta, cp, vocab, s.remaining, s.known, s.over, { simpler: s.simpler, retry: s.retry }),
        `Conversation so far:\n${transcript(s.history, who)}\n\n${s.said === null ? "Open the conversation with a friendly greeting." : s.said ? `<said>${s.said}</said>` : "(the learner skipped this turn)"}`,
        { name: "checkpoint_reply" });
      return { es: str(r.es, 300) ?? "", en: str(r.en, 300) ?? "", hint: str(r.hint, 80) ?? "" };
    },
  };

  try {
    const t = await runCheckpointTurn(deps, { cp, history, said, done, known, mode, stuck });
    if (!t.reply) return Response.json({ error: "No reply came back." }, { status: 502 });
    return Response.json({ reply: t.reply, hint: t.hint, autoHint: t.autoHint, met: t.met, evidence: t.evidence, correction: t.correction, facts: t.facts, over: t.over, stuck: t.stuck });
  } catch (error) {
    return aiFailure(error);
  }
}
