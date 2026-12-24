/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: words that sound the same, plurals, and numbers as
 * digits. Written as norm() writes them (no accents). Never list a word's pair
 * partner here (pais/paes, caro/carro), or saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  dois: ["2"],
  tres: ["3"],
  cinco: ["5"],
  pao: ["paos"],
  agua: ["aguas"],
};
