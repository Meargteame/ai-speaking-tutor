/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: words that sound the same, and numbers as digits.
 * Never list a word's pair partner here (pero/perro), or saying one would
 * count as the other.
 */
export const heardAs: Record<string, string[]> = {
  uno: ["1"],
  hola: ["ola"],
  vaca: ["baca"],
  pollo: ["poyo"],
  cero: ["0"],
};
