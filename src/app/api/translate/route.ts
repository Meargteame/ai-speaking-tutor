import { AiError, generate } from "@/lib/ai";
import { translate, translateBetween } from "@/lib/aiPrompts";
import { PlainTranslation, schemasFor } from "@/lib/aiSchemas";
import { getCourse } from "@/lib/course";
import { isTranslateLang, translateLangs, type TranslateLang } from "@/lib/translateLangs";
import { aiGate } from "@/lib/usage";

/*
 * The translator screen. English into the course's language comes back as a small lesson; any other pair of
 * the offered languages as a plain translation. The body is { text, course, from, to }; without a course it's
 * Spanish, and without from and to it's English into the course's language.
 * Goes through the shared AI layer (Claude, with Gemini as backup).
 */

const MAX_CHARS = 300;

type Word = { es: string; en: string };
type Verb = { infinitive: string; en: string; present: Record<"yo" | "tu" | "el" | "nosotros" | "vosotros" | "ellos", string> };
export type Lesson = {
  spanish: string;
  informal?: string;
  formal?: string;
  latam?: string;
  alternatives: { es: string; note: string }[];
  words: Word[];
  verbs: Verb[];
  tip?: string;
};

const str = (v: unknown, max = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);

/** Tidy the model's answer into a safe Lesson. Anything incomplete is dropped, never guessed. */
function toLesson(j: Record<string, unknown>): Lesson | null {
  const spanish = str(j.spanish, 400);
  if (!spanish) return null;
  const informal = str(j.informal, 400), formal = str(j.formal, 400);
  const latam = str(j.latam, 400);
  const list = <T,>(v: unknown, n: number, f: (x: Record<string, unknown>) => T | null): T[] =>
    (Array.isArray(v) ? v : []).slice(0, n).flatMap((x) => (x && typeof x === "object" ? [f(x as Record<string, unknown>)] : [])).filter((x): x is T => x !== null);
  const forms = ["yo", "tu", "el", "nosotros", "vosotros", "ellos"] as const;
  return {
    spanish,
    ...(informal && formal && informal !== formal ? { informal, formal } : {}),
    ...(latam && latam.toLowerCase() !== spanish.toLowerCase() ? { latam } : {}),
    alternatives: list(j.alternatives, 2, (a) => { const es = str(a.es, 400); return es && es !== spanish ? { es, note: str(a.note, 60) ?? "" } : null; }),
    words: list(j.words, 6, (w) => { const es = str(w.es, 60), en = str(w.en, 60); return es && en ? { es, en } : null; }),
    verbs: list(j.verbs, 2, (v) => {
      const infinitive = str(v.infinitive, 40), en = str(v.en, 60);
      const pres = v.present && typeof v.present === "object" ? (v.present as Record<string, unknown>) : null;
      if (!infinitive || !en || !pres || !forms.every((f) => str(pres[f], 40))) return null; // a table with a gap is worse than none
      return { infinitive, en, present: Object.fromEntries(forms.map((f) => [f, str(pres[f], 40)!])) as Verb["present"] };
    }),
    tip: str(j.tip, 220),
  };
}

/** The same shape as a lesson, so the screen shows both alike. */
function toPlain(j: Record<string, unknown>): Lesson | null {
  return toLesson({
    spanish: j.translation,
    alternatives: (Array.isArray(j.alternatives) ? j.alternatives : []).map((a: { text?: unknown; note?: unknown }) => ({ es: a?.text, note: a?.note })),
    words: (Array.isArray(j.words) ? j.words : []).map((w: { word?: unknown; meaning?: unknown }) => ({ es: w?.word, en: w?.meaning })),
    tip: j.tip,
  });
}

export async function POST(request: Request) {
  let text = "", courseId: string | null = null, from: unknown, to: unknown;
  try {
    const body = (await request.json()) as { text?: unknown; course?: unknown; from?: unknown; to?: unknown };
    ({ from, to } = body);
    text = typeof body.text === "string" ? body.text.trim() : "";
    courseId = typeof body.course === "string" ? body.course : null;
  } catch { /* handled below */ }
  const { meta } = getCourse(courseId);
  const source: unknown = from ?? "en", target: unknown = to ?? meta.htmlLang;
  if (!isTranslateLang(source) || !isTranslateLang(target) || source === target) return Response.json({ error: "Pick two different languages." }, { status: 400 });
  const teach = source === "en" && target === (meta.htmlLang as TranslateLang);
  if (!text) return Response.json({ error: "Type something first." }, { status: 400 });
  if (text.length > MAX_CHARS) return Response.json({ error: `Keep it under ${MAX_CHARS} characters.` }, { status: 400 });

  const gate = await aiGate();
  if (!gate.ok) return gate.response;
  try {
    const said = `<text>${text}</text>`, opts = { name: "translation", maxTokens: 6000 };
    const lesson = teach
      ? toLesson((await generate(schemasFor(meta).TranslationLesson, translate(meta), said, opts)) as unknown as Record<string, unknown>)
      : toPlain((await generate(PlainTranslation, translateBetween(translateLangs[source].name, translateLangs[target].name), said, opts)) as unknown as Record<string, unknown>);
    if (!lesson) return Response.json({ error: "No translation came back. Try again." }, { status: 502 });
    return Response.json({ spanish: lesson.spanish, lesson });
  } catch (error) {
    if (error instanceof AiError && error.kind === "refused") return Response.json({ error: "That one can’t be translated. Try different words." }, { status: 422 });
    if (error instanceof AiError && error.kind === "not-configured") return Response.json({ error: "The translator isn’t set up yet." }, { status: 503 });
    if (error instanceof AiError && error.kind === "busy") return Response.json({ error: "Too many translations right now. Try again in a minute." }, { status: 429 });
    return Response.json({ error: "The translator had a problem. Try again." }, { status: 502 });
  }
}
