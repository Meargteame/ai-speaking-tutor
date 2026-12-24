/**
 * Sound clinic words a speech engine may write another way although the
 * learner said them right: kanji words are read by src/lib/jaKanji.ts first, so list only other kana or digit spellings. Keys and values as norm() writes
 * them. Never list a word's pair partner here (kite/kitte, obasan/obaasan),
 * or saying one would count as the other.
 */
export const heardAs: Record<string, string[]> = {
  // Added when the clinic words show a spelling the engine really writes another way.
};
