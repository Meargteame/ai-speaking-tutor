import { readKanji } from "@/lib/jaKanji";

/**
 * Compare answers loosely: ignore case, accents and punctuation. Shared by the
 * browser and the server, for every course's language.
 *
 * An apostrophe or hyphen splits words ("j'ai" → "j ai", "est-ce" → "est ce"),
 * so the speech engine's spelling and ours meet however each writes them, and
 * the ligatures French writes become plain letters ("sœur" → "soeur"), and German's ß is ss ("heißen" → "heissen", as a speech engine may write it).
 */
export function norm(s: string) {
  s = readKanji(s);
  if (hasKana(s)) s = kanaToRomaji(s);
  return s
    .replace(/ō/g, "ou").replace(/ū/g, "uu").replace(/ā/g, "aa").replace(/ī/g, "ii").replace(/ē/g, "ee")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’‘`-]/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/* ---------- Japanese ----------
 *
 * Courses write Japanese in romaji (house Hepburn, words separated by spaces,
 * particles as pronounced: wa, e, o), so every exercise that works on words
 * works unchanged. What a learner types or a speech engine hears may be kana
 * (or kana mixed with kanji, with no spaces), so norm() reads kana into romaji
 * first and both meet. Kanji cannot be read without a dictionary: they are
 * dropped, as every non-Latin character always was.
 *
 * House romaji: a long o that is written おう is "ō" (norm reads it as "ou");
 * every other long vowel is doubled (ookii, koohii, oneesan); ん before a vowel
 * or y is "n'"; っ doubles the next consonant (ち gives "tch"); ー repeats the
 * vowel before it.
 *
 * Spaceless text (what the recogniser gives) cannot be split into our words,
 * so there words are matched as runs inside the compacted text: see compactJa
 * and speechMatch.ts.
 */

const KANA = /[\u3041-\u3096\u309d\u309e\u30a1-\u30fa\u30fd\u30fe\u30fc\uff66-\uff9f]/;
/** True when the text holds hiragana or katakana (not only kanji). */
export const hasKana = (s: string) => KANA.test(readKanji(s));
/** True when the text holds any Japanese script: kana, kanji or their punctuation. */
export const hasJapanese = (s: string) => /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/.test(s);

const toKata = (s: string) => s.replace(/[\u3041-\u3096]/g, (m) => String.fromCharCode(m.charCodeAt(0) + 0x60));
const toHira = (s: string) => s.replace(/[\u30a1-\u30f6]/g, (m) => String.fromCharCode(m.charCodeAt(0) - 0x60));

/** Kana to romaji: one-character entries, then the two-character ones (ゃ ゅ ょ and the foreign sounds). */
const BASE: Record<string, string> = {};
const COMBO: Record<string, string> = {};
function row(kana: string, romaji: string) {
  const rs = romaji.split(" ");
  [...kana].forEach((k, i) => { BASE[k] = rs[i]; BASE[toKata(k)] = rs[i]; });
}
row("あいうえお", "a i u e o"); row("かきくけこ", "ka ki ku ke ko"); row("さしすせそ", "sa shi su se so"); row("たちつてと", "ta chi tsu te to");
row("なにぬねの", "na ni nu ne no"); row("はひふへほ", "ha hi fu he ho"); row("まみむめも", "ma mi mu me mo"); row("やゆよ", "ya yu yo");
row("らりるれろ", "ra ri ru re ro"); row("わゐゑを", "wa i e o"); row("がぎぐげご", "ga gi gu ge go"); row("ざじずぜぞ", "za ji zu ze zo");
row("だぢづでど", "da ji zu de do"); row("ばびぶべぼ", "ba bi bu be bo"); row("ぱぴぷぺぽ", "pa pi pu pe po"); row("ゔ", "vu");
row("ぁぃぅぇぉゃゅょゎ", "a i u e o ya yu yo wa");
BASE["ん"] = BASE["ン"] = "n"; BASE["ヵ"] = "ka"; BASE["ヶ"] = "ke";
for (const [h, r] of [["き", "ky"], ["し", "sh"], ["ち", "ch"], ["に", "ny"], ["ひ", "hy"], ["み", "my"], ["り", "ry"], ["ぎ", "gy"], ["じ", "j"], ["ぢ", "j"], ["び", "by"], ["ぴ", "py"]] as const) {
  for (const [s, v] of [["ゃ", "a"], ["ゅ", "u"], ["ょ", "o"]] as const) {
    const sound = r === "sh" || r === "ch" || r === "j" ? r + v : r + v;
    COMBO[h + s] = sound; COMBO[toKata(h + s)] = sound;
  }
}
for (const [k, r] of Object.entries({ ふぁ: "fa", ふぃ: "fi", ふぇ: "fe", ふぉ: "fo", てぃ: "ti", でぃ: "di", うぃ: "wi", うぇ: "we", うぉ: "wo", しぇ: "she", じぇ: "je", ちぇ: "che", つぁ: "tsa", つぃ: "tsi", つぇ: "tse", つぉ: "tso", でゅ: "dyu", てゅ: "tyu", とぅ: "tu", どぅ: "du", ゔぁ: "va", ゔぃ: "vi", ゔぇ: "ve", ゔぉ: "vo", いぇ: "ye", くぁ: "kwa", ぐぁ: "gwa" })) { COMBO[k] = r; COMBO[toKata(k)] = r; }

const VOWELS = "aiueo";
/** Hiragana and katakana to Hepburn romaji (は is "ha", へ is "he", を is "o"; long vowels doubled). Other characters pass through. */
export function kanaToRomaji(input: string): string {
  const s = input.normalize("NFKC");
  let out = "", doubled = false;
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (c === "っ" || c === "ッ") { doubled = true; i++; continue; }
    if (c === "ー") { const last = out.at(-1); if (last && VOWELS.includes(last)) out += last; i++; continue; }
    let r: string | undefined, len = 1;
    if (COMBO[s.slice(i, i + 2)]) { r = COMBO[s.slice(i, i + 2)]; len = 2; } else r = BASE[c];
    if (r === undefined) { out += c; doubled = false; i++; continue; }
    if (c === "ん" || c === "ン") {
      const after = s.slice(i + 1, i + 3), next = COMBO[after] ?? BASE[after[0]] ?? "";
      r = /^[aiueoy]/.test(next) ? "n'" : "n";
    }
    if (doubled) { r = r.startsWith("ch") ? "t" + r : r[0] + r; doubled = false; }
    out += r; i += len;
  }
  return out;
}

/** Romaji back to hiragana: the first kana that makes each sound wins. */
const SYLLABLES: Record<string, string> = {};
for (const table of [BASE, COMBO]) for (const [k, r] of Object.entries(table)) if (/^[ぁ-ゖ]/.test(k) && !"ぁぃぅぇぉゃゅょゎ".includes(k)) SYLLABLES[r] ??= k;
Object.assign(SYLLABLES, { si: "し", hu: "ふ", zi: "じ", sya: "しゃ", syu: "しゅ", syo: "しょ", tya: "ちゃ", tyu: "ちゅ", tyo: "ちょ", zya: "じゃ", zyu: "じゅ", zyo: "じょ", jya: "じゃ", jyu: "じゅ", jyo: "じょ" });
const SYL_KEYS = Object.keys(SYLLABLES).sort((a, b) => b.length - a.length);

/**
 * House romaji to hiragana, for a voice: it says "わたしはゆいです" far better
 * than "watashi wa Yui desu". Spaces between words go; . ? , ! become 。？、！;
 * what it cannot read stays.
 */
export function romajiToKana(input: string): string {
  const s = input.toLowerCase().replace(/ō/g, "ou").replace(/ū/g, "uu").replace(/ā/g, "aa").replace(/ī/g, "ii").replace(/ē/g, "ee");
  let out = "";
  for (let i = 0; i < s.length;) {
    const rest = s.slice(i);
    if (/^([kstpgzdbfjhmrc])\1/.test(rest) && !/^cc/.test(rest) || /^tch/.test(rest)) { out += "っ"; i++; continue; }
    if (/^cch/.test(rest)) { out += "っ"; i++; continue; }
    if (/^n'/.test(rest)) { out += "ん"; i += 2; continue; }
    const syl = SYL_KEYS.find((k) => rest.startsWith(k));
    if (syl) { out += SYLLABLES[syl]; i += syl.length; continue; }
    const ch = rest[0];
    out += ch === "n" ? "ん" : ch === "." ? "。" : ch === "?" ? "？" : ch === "," ? "、" : ch === "!" ? "！" : /\s/.test(ch) ? "" : ch === "-" ? "" : ch;
    i++;
  }
  return out;
}

/** What a voice is given: Japanese in kana (it reads romaji badly), any other language as written. */
export const spokenText = (text: string, locale: string) => (locale.startsWith("ja") && !hasJapanese(text) ? romajiToKana(text) : text);

/**
 * One run of letters, for Japanese heard without spaces. Our own words go
 * through the same: particles back to their kana spelling (wa becomes ha, e
 * becomes he), spaces and apostrophes gone. Both sides must be norm()ed first.
 */
export function compactJa(normed: string) {
  return ` ${normed} `.replace(/ wa /g, " ha ").replace(/ e /g, " he ").replace(/[ ']/g, "");
}
