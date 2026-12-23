/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: words that sound the same, plurals, and numbers as
 * digits. Never list a word's pair partner here (pala/palla, caro/carro), or
 * saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  zero: ["0"],
  pizza: ["pizze"],
  gelato: ["gelati"],
};
