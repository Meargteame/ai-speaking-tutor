/**
 * Compare answers loosely: ignore case, accents and punctuation. Shared by the
 * browser and the server, for every course's language.
 *
 * An apostrophe or hyphen splits words ("j'ai" → "j ai", "est-ce" → "est ce"),
 * so the speech engine's spelling and ours meet however each writes them, and
 * the ligatures French writes become plain letters ("sœur" → "soeur"), and German's ß is ss ("heißen" → "heissen", as a speech engine may write it).
 */
export function norm(s: string) {
  return s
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
