/* Matching what was heard against what was expected. Plain functions, usable on the server and in the browser. */
import { compactJa, hasKana, norm } from "@/lib/textNorm";

export type WordMark = { word: string; heard: boolean };
export type Score = { score: number; heard: string; words: WordMark[] };

/** How many of the target's words were heard, in order (longest common subsequence). */
function compare(target: string, heard: string): Score {
  const shown = target.split(/\s+/).filter(Boolean);
  const t = shown.map(norm);
  const h = norm(heard).split(" ").filter(Boolean);
  // Japanese kana arrives as one run with no spaces: find each of our words inside it, in order.
  if (hasKana(heard)) {
    const run = compactJa(norm(heard)), marks: WordMark[] = shown.map((w) => ({ word: w, heard: false }));
    let at = 0;
    t.forEach((w, i) => { const k = compactJa(w), found = k ? run.indexOf(k, at) : -1; if (found >= 0) { marks[i].heard = true; at = found + k.length; } });
    const n = marks.filter((x) => x.heard).length;
    return { score: t.length ? Math.round((n / t.length) * 100) : 0, heard, words: marks };
  }
  const L = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--) L[i][j] = t[i] === h[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const marks: WordMark[] = shown.map((w) => ({ word: w, heard: false }));
  for (let i = 0, j = 0; i < t.length && j < h.length;) {
    if (t[i] === h[j]) { marks[i].heard = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const n = marks.filter((m) => m.heard).length;
  return { score: t.length ? Math.round((n / t.length) * 100) : 0, heard, words: marks };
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
