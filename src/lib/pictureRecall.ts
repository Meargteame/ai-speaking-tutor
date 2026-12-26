import type { Course } from "@/lib/course";
import { norm } from "@/lib/textNorm";

/* Checking a picture-recall answer. The picture tests the word; the article is a bonus, and accents don't matter. */

type Rules = Pick<Course, "meta" | "heardAs">;

const bare = (s: string, articles: string[]) => {
  const w = norm(s).split(" ");
  return (w.length > 1 && articles.includes(w[0]) ? w.slice(1) : w).join(" ");
};

/** A typed answer: the word, with or without an article. */
export const typedWord = (answer: string, word: string, { meta }: Rules) => bare(answer, meta.teach.articleWords) === bare(word, meta.teach.articleWords);

/**
 * A spoken answer: the word anywhere in what was heard ("es un gato"), so long as it is a whole word. Spellings that
 * sound the same count, and so does a final s, which speech recognition adds or drops (and French doesn't pronounce).
 */
export function saidWord(alternatives: string[], word: string, { meta, heardAs }: Rules) {
  const loose = (s: string) => ` ${norm(s).split(" ").map((w) => (w.length > 3 ? w.replace(/s$/, "") : w)).join(" ")} `;
  const target = bare(word, meta.teach.articleWords);
  const wanted = [target, ...(heardAs[target] ?? [])].map(loose);
  return alternatives.some((a) => wanted.some((w) => loose(a).includes(w)));
}
