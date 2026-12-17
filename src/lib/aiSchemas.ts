import { z } from "zod";

/*
 * The shape of every AI answer. The model is made to fill these exactly
 * (structured output), so routes never parse free text. Routes still trim and
 * filter the values, because a valid shape can still hold a wrong id.
 * Optional text is an empty string, not null: Gemini rejects nullable strings.
 */

const correction = z.object({
  youSaid: z.string().describe("the learner's words that need fixing"),
  tryInstead: z.string().describe("the corrected Spanish"),
  en: z.string().describe("English meaning of tryInstead"),
  why: z.string().describe("one short plain-English reason"),
}).nullable().describe("at most one correction worth teaching, or null");

const facts = z.array(z.string()).describe("up to 2 NEW simple facts the learner stated about themselves, each under 8 words in English; usually empty");

export const CheckpointGrade = z.object({
  evidence: z.array(z.object({ task: z.string(), words: z.string().describe("the learner's exact Spanish words that completed it, copied from <said>") })).describe("written first: one entry per task the message completes"),
  met: z.array(z.string()).describe("ids of tasks the latest learner message completes (the tasks in evidence)"),
  correction,
  facts,
});
export type CheckpointGrade = z.infer<typeof CheckpointGrade>;

export const PartnerLine = z.object({
  es: z.string().describe("your line, in Spanish only"),
  en: z.string().describe("English translation of es"),
  hint: z.string().describe("a short Spanish phrase (6 words at most) the learner could say next"),
});
export type PartnerLine = z.infer<typeof PartnerLine>;

export const TalkTurn = z.object({
  es: z.string().describe("your reply in Spanish, one or two short sentences"),
  en: z.string().describe("English translation of es"),
  correction,
  facts,
  goalsMet: z.array(z.string()).describe("ids of role-play goals the learner has now reached in total; empty if there is no role-play"),
});
export type TalkTurn = z.infer<typeof TalkTurn>;

const presentTense = z.object({ yo: z.string(), tu: z.string(), el: z.string(), nosotros: z.string(), vosotros: z.string(), ellos: z.string() });
export const TranslationLesson = z.object({
  spanish: z.string().describe("the best translation, everyday Spanish as spoken in Spain"),
  informal: z.string().describe("addressed with tú, only if the sentence addresses the listener, else empty"),
  formal: z.string().describe("addressed with usted, only if the sentence addresses the listener, else empty"),
  latam: z.string().describe("usual Latin American wording if it differs, else empty"),
  alternatives: z.array(z.object({ es: z.string(), note: z.string().describe("when to use it, 6 words or fewer") })).describe("up to 2 other natural ways to say it"),
  words: z.array(z.object({ es: z.string().describe("nouns with their definite article"), en: z.string() })).describe("up to 6 key words"),
  verbs: z.array(z.object({ infinitive: z.string(), en: z.string(), present: presentTense })).describe("up to 2 main verbs, present tense"),
  tip: z.string().describe("one short grammar or usage tip, or empty"),
});
export type TranslationLesson = z.infer<typeof TranslationLesson>;

export const SpeakJudge = z.object({
  means: z.string().describe("what the learner said, in plain English (written first, to check meaning before judging)"),
  correction,
  ok: z.boolean().describe("true if a patient A1 teacher would accept the answer"),
  feedback: z.string().describe("one warm sentence to the learner, in English, 15 words at most"),
});
export type SpeakJudge = z.infer<typeof SpeakJudge>;
