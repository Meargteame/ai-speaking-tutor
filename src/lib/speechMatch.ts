/* Matching what was heard against what was expected. Plain functions, usable on the server and in the browser. */
import { compactJa, hasKana, norm } from "@/lib/textNorm";

export type WordMark = { word: string; heard: boolean };
export type Score = { score: number; heard: string; words: WordMark[] };

/**
 * How many of the target's words were heard, in order (longest common
 * subsequence). A written word can be several spoken ones ("c'est" is heard as
 * "c est"): it counts when all of them were heard. Loose marks ("?" after a
 * French space, "/") aren't words, so they don't count either way.
 */
function compare(target: string, heard: string): Score {
  const shown = target.split(/\s+/).filter(Boolean);
  // Japanese kana arrives as one run with no spaces: find each of our words inside it, in order.
  if (hasKana(heard)) {
    const t = shown.map(norm);
    const run = compactJa(norm(heard)), marks: WordMark[] = shown.map((w) => ({ word: w, heard: false }));
    let at = 0;
    t.forEach((w, i) => { const k = compactJa(w), found = k ? run.indexOf(k, at) : -1; if (found >= 0) { marks[i].heard = true; at = found + k.length; } });
    const n = marks.filter((x) => x.heard).length;
    return { score: t.length ? Math.round((n / t.length) * 100) : 0, heard, words: marks };
  }
  const split = (s: string) => norm(s).split(" ").filter(Boolean);
  const parts = shown.map(split);
  const t = parts.flatMap((p, word) => p.map((part) => ({ part, word })));
  const h = split(heard);
  const L = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--) L[i][j] = t[i].part === h[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const missing = parts.map((p) => p.length);
  for (let i = 0, j = 0; i < t.length && j < h.length;) {
    if (t[i].part === h[j]) { missing[t[i].word]--; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const marks: WordMark[] = shown.map((word, i) => ({ word, heard: missing[i] === 0 }));
  const counted = marks.filter((_, i) => parts[i].length);
  const n = counted.filter((m) => m.heard).length;
  return { score: counted.length ? Math.round((n / counted.length) * 100) : 0, heard, words: marks };
}

/** Score the best of the recogniser's guesses against the target phrase. */
export function scoreSpeech(target: string, alternatives: string[]): Score {
  return alternatives.map((a) => compare(target, a)).sort((a, b) => b.score - a.score)[0] ?? compare(target, "");
}

/**
 * True when what was heard fits any of the answer patterns: whole words,
 * accents and case ignored, where "_" stands for any one word the learner
 * chooses. "soy de _" fits "Hola, soy de Etiopía" but not "soy de".
 */
export function fitsPattern(alternatives: string[], patterns: string[]) {
  // Kana heard with no spaces: the pattern's words must follow each other as one run (whole-word matching is not possible there).
  const run = (p: string) => new RegExp(p.split(/\s+/).map((w) => (w === "_" ? "[a-z]+" : compactJa(norm(w)))).join(""));
  const kana = alternatives.filter(hasKana);
  if (kana.length && kana.some((a) => patterns.some((p) => run(p).test(compactJa(norm(a)))))) return true;
  return fitsLatin(alternatives.filter((a) => !hasKana(a)), patterns);
}

function fitsLatin(alternatives: string[], patterns: string[]) {
  const res = patterns.map((p) => new RegExp(`(^| )${p.split(/\s+/).map((w) => (w === "_" ? "[a-z0-9]+" : norm(w))).join(" ")}( |$)`));
  return alternatives.some((a) => { const s = norm(a); return res.some((re) => re.test(s)); });
}

/** True when what was heard contains any of the keys as whole words (accents and case ignored). */
export function heardAny(alternatives: string[], keys: string[]) {
  return alternatives.some((a) => {
    if (hasKana(a)) { const run = compactJa(norm(a)); return keys.some((k) => run.includes(compactJa(norm(k)))); }
    const s = ` ${norm(a)} `;
    return keys.some((k) => s.includes(` ${norm(k)} `));
  });
}
