/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: numbers as digits or kanji (kanji words the engine
 * writes are read by src/lib/jaKanji.ts first). Keys and values as norm() writes
 * them. Never list a word's pair partner here (kite/kitte, obasan/obaasan),
 * or saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  ichi: ["1"],
  ni: ["2"],
  san: ["3"],
  yon: ["4"],
  go: ["5"],
  roku: ["6"],
  nana: ["7"],
  hachi: ["8"],
  kyuu: ["9"],
  juu: ["10"],
};
