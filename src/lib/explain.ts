import type { Ex, Pair, Phrase } from "@/lib/mock/course";
import { phraseNotes } from "@/lib/mock/guidebook";
import { norm } from "@/lib/speak";

/*
 * "Explain my answer", built in: no AI. Every wrong option in a practice
 * exercise comes from a phrase the learner has met, so we can say what they
 * actually chose and what it means. Phrases that hide a grammar trap add
 * their hand-written note (see guidebook.ts).
 */

export type Explanation = {
  /** The right answer, as a sentence. A match has one for each phrase that got a wrong meaning, so none if it was skipped without a mistake. */
  answer: string[];
  /** What the learner gave and how it differs. Empty when we don't know what they gave. */
  why: string[];
  /** "Good to know" notes for the phrases involved. */
  notes: string[];
};

const words = (s: string) => norm(s).split(" ").filter(Boolean);
const quote = (ws: string[], between = ", ") => ws.map((w) => `“${w}”`).join(between);
/** Ends `s` with a full stop unless it already ends a sentence ("And you?"). */
const sentence = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`);
/** Words of `target` (as written, accents kept) that aren't in `given`. A word it needs twice has to be there twice. */
const missingFrom = (target: string, given: string) => {
  const have = words(given);
  return target.split(/\s+/).map((w) => w.replace(/[¿?¡!,.]/g, "")).filter((w) => {
    const at = have.indexOf(norm(w));
    if (at >= 0) have.splice(at, 1);
    return w && at < 0;
  });
};

/**
 * Why `given` was wrong for this exercise. `phrases` are all the phrases the
 * learner has met, this lesson's first; `tried` every pair they tried in a
 * match.
 */
export function explain(ex: Ex, given: string | undefined, phrases: Phrase[], tried: Pair[] = []): Explanation {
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
    case "pick": {
      answer = [`“${ex.answer}” means “${ex.en}”.`];
      const chose = given ? byEs(given) : undefined;
      if (given) why.push(`You chose “${given}”${chose ? `: that means “${chose.en}”` : ""}.`);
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
        if (missing.length && words(said).length - missing.length >= missing.length) why.push(`Listen for ${said.includes(missing.join(" ")) ? quote([missing.join(" ")]) : quote(missing)}.`);
        else if (!missing.length && extra.length) why.push(`The audio didn’t say “${extra.join(" ")}”.`);
      }
      break;
    }
    case "gap": {
      const source = ex.before + ex.answer + ex.after;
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
    case "build": {
      answer = [ex.heard ? `The audio said “${ex.es}” (${ex.en}).` : sentence(`It’s “${ex.es}”: ${ex.en}`)];
      if (!given) break;
      const chose = byEs(given);
      const missing = missingFrom(ex.answers[0], given); // as on the tiles: no capital on the first word
      const extra = missingFrom(given, ex.es);
      if (chose) why.push(`You wrote “${chose.es}”: that means “${chose.en}”.`);
      else if (!missing.length && !extra.length) why.push("You had the right words, in a different order.");
      else if (missing.length === 1 && extra.length === 1) why.push(`It’s ${quote(missing)} here, not ${quote(extra)}.`);
      else if (missing.length + extra.length > 3) why.push(`You wrote “${given}”.`); // too far off for a list of words to help
      else {
        if (extra.length) why.push(`Leave out ${quote(extra)}.`);
        if (missing.length) why.push(`You missed ${quote(missing)}.`);
      }
      break;
    }
    case "match":
      // Only the wrong choices. The learner got the other pairs right, or never tried them.
      ex.pairs.forEach(([es, en], i) => {
        const wrong = new Set(tried.filter((t) => t[0] === es && t[1] !== en).map((t) => t[1]));
        if (wrong.size) answer.push(`“${ex.ref[i]}” means “${en}”, not ${quote([...wrong], " or ")}.`);
      });
      break;
  }

  // Notes for every phrase of a match at once would be a wall of text.
  const notes = ex.t === "match" ? [] : [...new Set(ex.ref.map((r) => phraseNotes[r]).filter((n): n is string => !!n))];
  return { answer, why, notes };
}
