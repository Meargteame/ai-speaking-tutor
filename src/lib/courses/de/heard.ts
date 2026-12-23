/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: words that sound the same, plurals, and numbers as
 * digits. Never list a word's pair partner here (schon/schön, Stadt/Staat), or
 * saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  zwei: ["2", "zwo"],
  fünf: ["5", "funf"],
  wein: ["weine"],
  wasser: ["wassers"],
};
