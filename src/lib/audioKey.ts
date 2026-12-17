/**
 * The lookup key for a recorded clip: lower case, without ¿ ¡ ! . , ; : and
 * quotes, spaces collapsed. A question keeps a final "?", so "¿Está lejos?"
 * and "Está lejos" get their own recordings. Accents stay: they are part of
 * the word. Shared by the app (speak.ts) and scripts/make-audio.mjs.
 */
export function clipKey(text: string): string {
  const question = /\?\s*$/.test(text) ? "?" : "";
  return text.toLowerCase().replace(/[¿?¡!.,;:"“”«»…]/g, "").replace(/\s+/g, " ").trim() + question;
}
