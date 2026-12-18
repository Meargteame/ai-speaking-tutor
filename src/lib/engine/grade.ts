import { generate } from "@/lib/ai";
import * as prompts from "@/lib/aiPrompts";
import { schemasFor } from "@/lib/aiSchemas";
import type { CheckpointDef, Course } from "@/lib/course";

/*
 * The checkpoint grader: decides which tasks the learner's latest message
 * completed. Used by the checkpoint route and by the eval (npm run eval), so
 * the eval always tests the real code path.
 */
export type Line = { who: "waiter" | "you"; es: string };
export type Correction = { youSaid: string; tryInstead: string; en: string; why: string };
export type Graded = { met: string[]; evidence: Record<string, string>; correction: Correction | null; facts: string[] };

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

/** Lowercase, no accents or punctuation, single spaces: for "is this quote in what they said". */
export const loose = (s: string) => s.toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

/** True when a quote ends on a word a finished phrase can't end on ("Soy de", "Me llamo", "Je voudrais un"): the information the task needs is missing. */
export const unfinished = (s: string, dangling: readonly string[]) => dangling.includes(loose(s).split(" ").at(-1) ?? "");

export const speakerName = (cp: CheckpointDef) => cp.who.charAt(0).toUpperCase() + cp.who.slice(1);
export const transcript = (history: Line[], name: string) => history.map((l) => `${l.who === "you" ? "Learner" : name}: ${l.es}`).join("\n") || "(the conversation has not started)";

export async function gradeTurn(course: Pick<Course, "meta" | "rules">, cp: CheckpointDef, history: Line[], said: string, done: string[]): Promise<Graded> {
  const open = cp.tasks.filter((t) => !done.includes(t.id));
  const g = await generate(schemasFor(course.meta).CheckpointGrade, prompts.checkpointGrade(course.meta, cp, done), `Conversation so far:\n${transcript(history, speakerName(cp))}\n\n<said>${said}</said>`, { name: "checkpoint_grade" });
  // A task counts only with a quote that really is in what the learner said (guards against invented evidence).
  const heard = loose(said);
  const quoted = new Map(g.evidence.flatMap((e) => { const w = str(e.words, 120); return w && loose(w) && heard.includes(loose(w)) && !unfinished(w, course.rules.dangling) ? [[e.task, w] as const] : []; }));
  const met = [...new Set(g.met)].filter((id) => open.some((t) => t.id === id) && quoted.has(id));
  const evidence = Object.fromEntries(met.map((id) => [id, quoted.get(id)!]));
  const facts = g.facts.flatMap((f) => { const x = str(f, 100); return x ? [x] : []; }).slice(0, 2);
  const c = g.correction;
  const youSaid = str(c?.youSaid, 200), tryInstead = str(c?.tryInstead, 200), en = str(c?.en, 200), why = str(c?.why, 220);
  const correction = youSaid && tryInstead && en && why && youSaid.toLowerCase() !== tryInstead.toLowerCase() ? { youSaid, tryInstead, en, why } : null;
  return { met, evidence, correction, facts };
}
