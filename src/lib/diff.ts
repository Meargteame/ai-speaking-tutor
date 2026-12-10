export type DiffPart = { kind: "same" | "del" | "ins"; text: string };

const norm = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");

/**
 * Word-level diff between what we heard and the better version, for the
 * "what we heard → a better way" pairs. `heard` marks the words to drop,
 * `better` marks the words to say instead. Render parts with a space
 * between them.
 */
export function diffWords(from: string, to: string): { heard: DiffPart[]; better: DiffPart[] } {
  const a = from.split(/\s+/).filter(Boolean);
  const b = to.split(/\s+/).filter(Boolean);
  const m = a.length;
  const n = b.length;
  // Longest common subsequence table, filled from the end.
  const lcs = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      lcs[i][j] = norm(a[i]) === norm(b[j]) ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const heard: DiffPart[] = [];
  const better: DiffPart[] = [];
  const push = (list: DiffPart[], kind: DiffPart["kind"], word: string) => {
    const last = list.at(-1);
    if (last && last.kind === kind) last.text += ` ${word}`;
    else list.push({ kind, text: word });
  };
  let i = 0;
  let j = 0;
  while (i < m || j < n) {
    if (i < m && j < n && norm(a[i]) === norm(b[j])) {
      push(heard, "same", a[i++]);
      push(better, "same", b[j++]);
    } else if (j < n && (i === m || lcs[i][j + 1] >= lcs[i + 1][j])) {
      push(better, "ins", b[j++]);
    } else {
      push(heard, "del", a[i++]);
    }
  }
  return { heard, better };
}
