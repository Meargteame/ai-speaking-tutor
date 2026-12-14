/** Mock audio: the browser's own speech voice, Spanish, normal or slow. No network, no backend. */
export function speak(text: string, slow = false) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-ES";
  u.rate = slow ? 0.55 : 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/** Compare typed answers loosely: ignore case, accents and punctuation. */
export function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}
