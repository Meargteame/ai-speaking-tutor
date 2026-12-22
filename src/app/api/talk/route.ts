import { AiError, aiFailure, generate, streamGenerate } from "@/lib/ai";
import { freeTalk } from "@/lib/aiPrompts";
import { schemasFor } from "@/lib/aiSchemas";
import { aiGate } from "@/lib/usage";
import { loadSettings, settings } from "@/lib/settings";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { pool } from "@/lib/db";
import { getCourse } from "@/lib/course";

/*
 * Premium free talk with the course's partner (Lucía in Spanish): open conversation at A1 level.
 * Gate: signed in, and either "free talk for everyone" (console Settings or FREE_TALK_OPEN=on) or a row in
 * "entitlement" (db/premium.sql, written by billing later).
 * With { stream: true } the answer comes back as NDJSON while it is written:
 *   {"t":"es","es":"¡Hola! ¿Cómo"}   (the reply so far, repeated as it grows)
 *   {"t":"done", reply, correction, goalsMet, facts}   or   {"t":"error","error":"busy"}
 */
type TalkOut = { es?: string; en?: string; correction?: { youSaid?: string; tryInstead?: string; en?: string; why?: string } | null; goalsMet?: string[]; facts?: string[] };

type Line = { who: "lucia" | "you"; es: string };

const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

/** true / false, or null when the database can't say (tables missing, DB down). */
async function entitled(userId: string): Promise<boolean | null> {
  await loadSettings();
  if (settings().freeTalkOpen) return true;
  try {
    const { rows } = await pool.query('select 1 from "entitlement" where "userId" = $1 and ("until" is null or "until" > now())', [userId]);
    return rows.length > 0;
  } catch { return null; }
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ error: "sign-in" }, { status: 401 });
  const ok = await entitled(session.user.id);
  if (ok === null) return Response.json({ error: "not-configured" }, { status: 503 });
  if (!ok) return Response.json({ error: "premium" }, { status: 402 });

  let b: { course?: unknown; history?: unknown; said?: unknown; facts?: unknown; topic?: unknown; scenario?: unknown; done?: unknown; stream?: unknown } = {};
  try { b = await request.json(); } catch { /* below */ }
  const history: Line[] = (Array.isArray(b.history) ? b.history : []).slice(-20).flatMap((m) => {
    const o = m as { who?: unknown; es?: unknown }; const es = str(o?.es, 300);
    return es && (o.who === "lucia" || o.who === "you") ? [{ who: o.who as Line["who"], es }] : [];
  });
  const said = b.said === null || b.said === undefined ? null : str(b.said, 300);
  if (b.said !== null && b.said !== undefined && !said) return Response.json({ error: "Empty" }, { status: 400 });
  const facts = (Array.isArray(b.facts) ? b.facts : []).slice(0, 12).flatMap((f) => { const x = str(f, 100); return x ? [x] : []; });

  const gate = await aiGate();
  if (!gate.ok) return gate.response;
  const topic = str(b.topic, 60);
  const course = getCourse(typeof b.course === "string" ? b.course : null);
  const sc = course.scenarios.find((x) => x.id === b.scenario);
  const doneGoals = (Array.isArray(b.done) ? b.done : []).filter((x): x is string => typeof x === "string" && !!sc?.goals.some((g) => g.id === x));
  const { TalkTurn } = schemasFor(course.meta);
  const system = freeTalk(course.meta, { scenario: sc ?? null, doneGoals, topic: topic ?? null, facts });
  const user = `Conversation so far:\n${history.map((l) => `${l.who === "you" ? "Learner" : course.meta.partner}: ${l.es}`).join("\n") || "(not started)"}\n\n${said ? `<said>${said}</said>` : "Greet the learner and ask one easy question."}`;
  const opts = { name: "free_talk", maxTokens: 1200 };

  /** The checked answer the client gets, or null if the reply is empty. */
  const finish = (o: TalkOut) => {
    const es = str(o?.es, 300);
    if (!es) return null;
    const c = o.correction;
    const youSaid = str(c?.youSaid, 200), tryInstead = str(c?.tryInstead, 200), en = str(c?.en, 200), why = str(c?.why, 220);
    return {
      reply: { es, en: str(o?.en, 300) ?? "" },
      correction: youSaid && tryInstead && en && why && youSaid.toLowerCase() !== tryInstead.toLowerCase() ? { youSaid, tryInstead, en, why } : null,
      goalsMet: sc ? [...new Set([...doneGoals, ...(o.goalsMet ?? []).filter((x) => sc.goals.some((g) => g.id === x))])] : [],
      facts: (o.facts ?? []).flatMap((f) => { const x = str(f, 100); return x ? [x] : []; }).slice(0, 2),
    };
  };

  if (b.stream !== true) {
    try {
      const out = finish(await generate(TalkTurn, system, user, opts));
      return out ? Response.json(out) : Response.json({ error: "failed" }, { status: 502 });
    } catch (error) {
      return aiFailure(error);
    }
  }

  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (x: unknown) => controller.enqueue(enc.encode(JSON.stringify(x) + "\n"));
      let shown = "";
      try {
        for await (const c of streamGenerate(TalkTurn, system, user, opts)) {
          if ("partial" in c) {
            const es = typeof c.partial.es === "string" ? c.partial.es : "";
            if (es.length > shown.length) { shown = es; send({ t: "es", es }); }
          } else {
            const out = finish(c.final);
            send(out ? { t: "done", ...out } : { t: "error", error: "failed" });
          }
        }
      } catch (e) {
        send({ t: "error", error: e instanceof AiError ? e.kind : "failed" });
      }
      controller.close();
    },
  });
  return new Response(body, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" } });
}
