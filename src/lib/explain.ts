import type { Ex, Phrase } from "@/lib/mock/course";
import { phraseNotes } from "@/lib/mock/guidebook";
import { norm } from "@/lib/speak";

/*
 * "Explain my answer", built in: no AI. Every wrong option in a practice
 * exercise is itself one of the lesson's phrases, so we can say what the
 * learner actually chose and what it means. Phrases that hide a grammar trap
 * add their hand-written note (see guidebook.ts).
 */

export type Explanation = {
  /** The right answer, as a sentence (a match exercise has one line per pair). */
  answer: string[];
  /** What the learner gave and how it differs. Empty when we don't know what they gave. */
  why: string[];
  /** "Good to know" notes for the phrases involved. */
  notes: string[];
};

const words = (s: string) => norm(s).split(" ").filter(Boolean);
const quote = (ws: string[]) => ws.map((w) => `“${w}”`).join(", ");
/** Ends `s` with a full stop unless it already ends a sentence ("And you?"). */
const sentence = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`);
/** Words of `target` (as written, accents kept) that aren't in `given`. */
const missingFrom = (target: string, given: string) => {
  const have = words(given);
  return target.split(/\s+/).map((w) => w.replace(/[¿?¡!,.]/g, "")).filter((w) => w && !have.includes(norm(w)));
};

/** Why `given` was wrong for this exercise. `phrases` are the lesson's phrases. */
export function explain(ex: Ex, given: string | undefined, phrases: Phrase[]): Explanation {
  const byEn = (en: string) => phrases.find((x) => x.en === en);
  const byEs = (es: string) => phrases.find((x) => norm(x.es) === norm(es));
  let answer: string[] = [];
  const why: string[] = [];

  switch (ex.t) {
    case "choose": {
      answer = [`“${ex.prompt}” means “${ex.answer}”.`];
      const chose = given ? byEn(given) : undefined;
      if (given) why.push(`You chose “${given}”${chose ? `: that’s what “${chose.es}” means` : ""}.`);
      break;
    }
    case "listen": {
      const right = byEs(ex.answer);
      const said = right?.es ?? ex.answer;
      answer = [`The audio said “${said}”${right ? ` (${right.en})` : ""}.`];
      if (given) {
        const chose = byEs(given);
        const picked = chose?.es ?? given;
        why.push(`You chose “${picked}”${chose ? ` (${chose.en})` : ""}.`);
        // Point at the words that differ, when the two share at least as many as they don't.
        const missing = missingFrom(said, picked);
        const extra = missingFrom(picked, said);
        if (missing.length && words(said).length - missing.length >= missing.length) why.push(`Listen for “${missing.join(" ")}”.`);
        else if (!missing.length && extra.length) why.push(`The audio didn’t say “${extra.join(" ")}”.`);
      }
      break;
    }
    case "gap": {
      const source = ex.ref[0] ?? `${ex.before}${ex.before ? " " : ""}${ex.answer}${ex.after}`;
      answer = [sentence(`It’s “${source}”: ${ex.en}`)];
      if (given) {
        const from = phrases.find((x) => x.es !== source && words(x.es).includes(norm(given)));
        if (words(`${ex.before} ${ex.after}`).includes(norm(given))) why.push(`“${given}” is already in the sentence.`);
        else if (from && norm(from.es) === norm(given)) why.push(`“${given}” means “${from.en}”, so it doesn’t fit here.`);
        else if (from) why.push(`“${given}” doesn’t fit here: it’s from “${from.es}” (${from.en}).`);
        else why.push(`“${given}” doesn’t fit here.`);
      }
      break;
    }
    case "build":
      answer = [sentence(`It’s “${ex.ref[0] ?? ex.words.join(" ")}”: ${ex.en}`)];
      if (given) why.push(`You built “${given}”. Same words, different order.`);
      break;
    case "type": {
      const right = byEs(ex.audio);
      answer = [sentence(`It’s “${ex.audio}”${right ? `: ${right.en}` : ""}`)];
      if (given) {
        const missing = missingFrom(ex.audio, given);
        const extra = missingFrom(given, ex.audio);
        why.push(`You typed “${given}”.`);
        if (missing.length) why.push(`Check ${quote(missing)}. Accents don’t count against you.`);
        else if (extra.length) why.push(`Leave out ${quote(extra)}.`);
      }
      break;
    }
    case "match":
      answer = ex.pairs.map(([es, en]) => `${es} = ${en}`);
      break;
  }

  // A match exercise covers five phrases and we don't know which pair slipped, so it adds no notes.
  const notes = ex.t === "match" ? [] : [...new Set(ex.ref.map((r) => phraseNotes[r]).filter((n): n is string => !!n))];
  return { answer, why, notes };
}
