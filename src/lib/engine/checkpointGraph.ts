import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import type { CheckpointDef } from "@/lib/mock/checkpoints";
import type { Correction, Graded, Line } from "./grade";

/*
 * One checkpoint turn as a small LangGraph:
 *
 *   grade ──▶ decide ──▶ reply ──▶ (check) ──▶ end
 *                          ▲           │ bad line, first try
 *                          └───────────┘
 *
 * grade:  which tasks the learner's message completed (AI, see grade.ts)
 * decide: the app, not the model, decides: is it over, which tasks remain,
 *         is the learner stuck (2+ turns without progress) → speak simpler
 *         and show the hint without being asked (guided mode only)
 * reply:  the partner's next line (AI)
 * check:  an empty line, or one that just repeats the last line, is retried once
 *
 * The AI steps are passed in, so tests run the graph without any model.
 */

export const MAX_EXCHANGES = 8;
/** Turns in a row without completing a task before the partner helps. */
export const STUCK_AFTER = 2;

export type PartnerOut = { es: string; en: string; hint: string };
export type TurnDeps = {
  grade: (cp: CheckpointDef, history: Line[], said: string, done: string[]) => Promise<Graded>;
  reply: (s: { cp: CheckpointDef; history: Line[]; said: string | null; remaining: string[]; known: string[]; over: boolean; simpler: boolean; retry: boolean }) => Promise<PartnerOut>;
};

const State = Annotation.Root({
  cp: Annotation<CheckpointDef>,
  history: Annotation<Line[]>,
  said: Annotation<string | null>,
  done: Annotation<string[]>,
  known: Annotation<string[]>,
  mode: Annotation<"guided" | "challenge">,
  stuck: Annotation<number>,
  // filled in by the nodes
  met: Annotation<string[]>,
  evidence: Annotation<Record<string, string>>,
  correction: Annotation<Correction | null>,
  facts: Annotation<string[]>,
  over: Annotation<boolean>,
  remaining: Annotation<string[]>,
  struggling: Annotation<boolean>,
  line: Annotation<PartnerOut | null>,
  tries: Annotation<number>,
});
type S = typeof State.State;

const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\s]/gu, "").replace(/\s+/g, " ").trim();

/** Is the partner's line usable? Not empty, and not the same as the line before it (unless we asked it to repeat). */
export function lineOk(line: PartnerOut | null, history: Line[], struggling: boolean) {
  if (!line || !clean(line.es)) return false;
  const last = [...history].reverse().find((l) => l.who === "waiter");
  return struggling || !last || clean(last.es) !== clean(line.es);
}

export function buildCheckpointGraph(deps: TurnDeps) {
  return new StateGraph(State)
    .addNode("grade", async (s: S) => {
      if (!s.said) return { met: [], evidence: {}, correction: null, facts: [] };
      return deps.grade(s.cp, s.history, s.said, s.done);
    })
    .addNode("decide", (s: S) => {
      const nowDone = [...new Set([...s.done, ...s.met])];
      const exchanges = s.history.filter((l) => l.who === "you").length + (s.said !== null ? 1 : 0);
      const over = s.said !== null && (nowDone.length >= s.cp.tasks.length || exchanges >= MAX_EXCHANGES);
      const stuck = s.said === null ? 0 : s.met.length ? 0 : s.stuck + 1;
      return { over, stuck, struggling: !over && stuck >= STUCK_AFTER, remaining: s.cp.tasks.filter((t) => !nowDone.includes(t.id)).map((t) => t.label) };
    })
    .addNode("reply", async (s: S) => {
      const line = await deps.reply({ cp: s.cp, history: s.history, said: s.said, remaining: s.remaining, known: s.known, over: s.over, simpler: s.struggling, retry: s.tries > 0 });
      return { line, tries: s.tries + 1 };
    })
    .addEdge(START, "grade")
    .addEdge("grade", "decide")
    .addEdge("decide", "reply")
    .addConditionalEdges("reply", (s: S) => (lineOk(s.line, s.history, s.struggling) || s.tries >= 2 ? END : "reply"))
    .compile();
}

export type TurnInput = { cp: CheckpointDef; history: Line[]; said: string | null; done: string[]; known: string[]; mode: "guided" | "challenge"; stuck: number };
export type TurnResult = {
  reply: { es: string; en: string } | null;
  hint?: string;
  /** The hint should be shown without the learner asking (they are stuck). */
  autoHint: boolean;
  met: string[];
  evidence: Record<string, string>;
  correction: Correction | null;
  facts: string[];
  over: boolean;
  stuck: number;
};

export async function runCheckpointTurn(deps: TurnDeps, input: TurnInput): Promise<TurnResult> {
  const s = await buildCheckpointGraph(deps).invoke({ ...input, met: [], evidence: {}, correction: null, facts: [], over: false, remaining: [], struggling: false, line: null, tries: 0 });
  const ok = lineOk(s.line, s.history, s.struggling);
  const hint = s.over ? undefined : s.line?.hint?.trim() || undefined;
  return {
    reply: ok && s.line ? { es: s.line.es.trim(), en: s.line.en.trim() } : null,
    hint,
    autoHint: s.struggling && s.mode === "guided" && !!hint,
    met: s.met, evidence: s.evidence, correction: s.correction, facts: s.facts, over: s.over, stuck: s.stuck,
  };
}
