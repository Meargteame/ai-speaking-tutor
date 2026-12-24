import { z } from "zod";
import type { CourseId, CourseMeta } from "@/lib/course";

/*
 * The shape of every AI answer. The model is made to fill these exactly
 * (structured output), so routes never parse free text. Routes still trim and
 * filter the values, because a valid shape can still hold a wrong id.
 * Optional text is an empty string, not null: Gemini rejects nullable strings.
 * The field names stay the same for every course ("es" is the line in the
 * course's language); only the descriptions name the language. Use
 * schemasFor(course.meta).
 */

/** The translator's answer for any pair of languages that isn't English into the course's own. */
export const PlainTranslation = z.object({
  translation: z.string().describe("the best, natural translation"),
  alternatives: z.array(z.object({ text: z.string(), note: z.string().describe("when to use it, 6 words or fewer, in the source language") })).describe("up to 2 other natural ways to say it"),
  words: z.array(z.object({ word: z.string().describe("in the target language, nouns with their article if it has them"), meaning: z.string().describe("in the source language") })).describe("up to 6 key words"),
  tip: z.string().describe("one short grammar or usage tip, in the source language, or empty"),
});

function build(m: CourseMeta) {
  const L = m.language;
  const correction = z.object({
    youSaid: z.string().describe("the learner's words that need fixing"),
    tryInstead: z.string().describe(`the corrected ${L}`),
    en: z.string().describe("English meaning of tryInstead"),
    why: z.string().describe("one short plain-English reason"),
  }).nullable().describe("at most one correction worth teaching, or null");

  const facts = z.array(z.string()).describe("up to 2 NEW simple facts the learner stated about themselves, each under 8 words in English; usually empty");

  const CheckpointGrade = z.object({
    evidence: z.array(z.object({ task: z.string(), words: z.string().describe(`the learner's exact ${L} words that completed it, copied from <said>`) })).describe("written first: one entry per task the message completes"),
    met: z.array(z.string()).describe("ids of tasks the latest learner message completes (the tasks in evidence)"),
    correction,
    facts,
  });

  const PartnerLine = z.object({
    es: z.string().describe(`your line, in ${L} only`),
    en: z.string().describe("English translation of es"),
    hint: z.string().describe(`a short ${L} phrase (6 words at most) the learner could say next`),
  });

  const TalkTurn = z.object({
    es: z.string().describe(`your reply in ${L}, one or two short sentences`),
    en: z.string().describe("English translation of es"),
    correction,
    facts,
    goalsMet: z.array(z.string()).describe("ids of role-play goals the learner has now reached in total; empty if there is no role-play"),
  });

  // The keys are fixed (the translator screen reads them); each one is described by the course's own person.
  const [p1, p2, p3, p4, p5, p6] = m.teach.persons;
  const presentTense = z.object({
    yo: z.string().describe(p1), tu: z.string().describe(p2), el: z.string().describe(p3),
    nosotros: z.string().describe(p4), vosotros: z.string().describe(p5), ellos: z.string().describe(p6),
  });
  const TranslationLesson = z.object({
    spanish: z.string().describe(`the best translation, everyday ${L} as spoken in ${m.variety}`),
    informal: z.string().describe(`addressed with ${m.teach.informal}, only if the sentence addresses the listener, else empty`),
    formal: z.string().describe(`addressed with ${m.teach.formal}, only if the sentence addresses the listener, else empty`),
    latam: z.string().describe(`usual ${m.teach.otherVariety} wording if it differs, else empty`),
    alternatives: z.array(z.object({ es: z.string(), note: z.string().describe("when to use it, 6 words or fewer") })).describe("up to 2 other natural ways to say it"),
    words: z.array(z.object({ es: z.string().describe("nouns with their definite article"), en: z.string() })).describe("up to 6 key words"),
    verbs: z.array(z.object({ infinitive: z.string(), en: z.string(), present: presentTense })).describe("up to 2 main verbs, present tense"),
    tip: z.string().describe("one short grammar or usage tip, or empty"),
  });

  const SpeakJudge = z.object({
    means: z.string().describe("what the learner said, in plain English (written first, to check meaning before judging)"),
    correction,
    ok: z.boolean().describe("true if a patient A1 teacher would accept the answer"),
    feedback: z.string().describe("one warm sentence to the learner, in English, 15 words at most"),
  });

  return { CheckpointGrade, PartnerLine, TalkTurn, TranslationLesson, SpeakJudge };
}

export type Schemas = ReturnType<typeof build>;
const built = new Map<CourseId, Schemas>();

/** The answer shapes for a course, built once per course. */
export function schemasFor(m: CourseMeta): Schemas {
  let s = built.get(m.id);
  if (!s) built.set(m.id, (s = build(m)));
  return s;
}

export type CheckpointGrade = z.infer<Schemas["CheckpointGrade"]>;
export type PartnerLine = z.infer<Schemas["PartnerLine"]>;
export type TalkTurn = z.infer<Schemas["TalkTurn"]>;
export type TranslationLesson = z.infer<Schemas["TranslationLesson"]>;
export type SpeakJudge = z.infer<Schemas["SpeakJudge"]>;
