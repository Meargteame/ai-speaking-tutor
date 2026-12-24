import { kanaToRomaji } from "@/lib/textNorm";

/*
 * The kana track: it runs beside the units and never blocks speaking.
 * Hiragana first, with the course's slots 1-7, then katakana with slots 8-13.
 * Each step is a group of kana; the learner meets one group per slot.
 * Kanji are not taught here: they appear only as whole words with their
 * reading, for recognition.
 */

export type KanaStep = { id: string; script: "hiragana" | "katakana"; title: string; slot: number; kana: string[] };

const toKata = (s: string) => s.replace(/[\u3041-\u3096]/g, (m) => String.fromCharCode(m.charCodeAt(0) + 0x60));
const g = (s: string) => s.split(" ");

const hiragana: [string, string, number][] = [
  ["vowels", "あ い う え お", 1], ["k", "か き く け こ", 2], ["s", "さ し す せ そ", 3], ["t", "た ち つ て と", 3], ["n", "な に ぬ ね の", 4],
  ["h", "は ひ ふ へ ほ", 4], ["m", "ま み む め も", 5], ["y", "や ゆ よ", 5], ["r", "ら り る れ ろ", 6], ["w", "わ を ん", 6],
  ["voiced", "が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ", 7], ["combos", "きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ にゃ にゅ にょ ひゃ ひゅ ひょ みゃ みゅ みょ りゃ りゅ りょ ぎゃ ぎゅ ぎょ じゃ じゅ じょ びゃ びゅ びょ ぴゃ ぴゅ ぴょ", 7],
];
const katakana: [string, string, number][] = [
  ["vowels", "あ い う え お か き く け こ", 8], ["s", "さ し す せ そ た ち つ て と", 9], ["n", "な に ぬ ね の は ひ ふ へ ほ ま み む め も", 10],
  ["y", "や ゆ よ ら り る れ ろ わ を ん", 11], ["voiced", "が ぎ ぐ げ ご ざ じ ず ぜ ぞ だ で ど ば び ぶ べ ぼ ぱ ぴ ぷ ぺ ぽ", 12],
  ["combos", "きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ じゃ じゅ じょ ふぁ ふぃ ふぇ ふぉ てぃ でぃ うぃ うぇ うぉ しぇ ちぇ じぇ ー", 13],
];
const titles: Record<string, string> = { vowels: "a i u e o", k: "k-row", s: "s-row", t: "t-row", n: "n-row", h: "h-row", m: "m-row", y: "y-row", r: "r-row", w: "w-row and ん", voiced: "Voiced sounds (゛ ゜)", combos: "Small ゃ ゅ ょ and combinations", };

export const kanaSteps: KanaStep[] = [
  ...hiragana.map(([id, k, slot]) => ({ id: `hira-${id}`, script: "hiragana" as const, title: titles[id], slot, kana: g(k) })),
  ...katakana.map(([id, k, slot]) => ({ id: `kata-${id}`, script: "katakana" as const, title: id === "vowels" ? "a i u e o and the k-row" : id === "s" ? "s-row and t-row" : id === "n" ? "n, h and m rows" : id === "y" ? "y, r, w rows and ン" : titles[id], slot, kana: g(k).map(toKata) })),
];

/** The sound of a kana (は shows as "ha", を as "o"), for the chart. */
export const readingOf = (kana: string) => (kana === "ー" ? "(long)" : kanaToRomaji(kana));
