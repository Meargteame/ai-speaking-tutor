# Unit 22: review notes

Read these before applying `content/drafts/es/unit-22.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is natural Spain Spanish with the right register, and the checkpoint flows well. Fix the wrong “soft b” tip for “enviar”, then widen the accept patterns and keys (quiero/quisiera, sábado/domingo). After that it is ready for a speaker's final read.

### Errors
- **lesson 4, tip:** After n, a v (or b) is a full, hard b, not a soft one, and the n sounds like m. Calling it a “soft b” is wrong for “enviar”.
  Fix: “Qu” is a hard k and the u is silent: pa-KE-te. In “enviar” the n sounds like m and the v like a b: em-BIAR. Hear it slowly, then try again.
- **lesson 4, ask accept:** Only “queria _” is accepted. “Quiero enviar…” and “Quisiera…” are also correct (alsoRight lists them), and an answer like “Quiero abrir una cuenta en el banco” would only pass by luck on another word.
  Fix: Add "quiero _" and "quisiera _" to accept.
- **lesson 5, ask accept:** Only “queria _” is accepted. “Quiero…” and “Quisiera…” are also correct.
  Fix: Add "quiero _" and "quisiera _" to accept.
- **checkpoint, turn 2 keys:** “¿Tiene hora para el sábado?” or “El domingo” would be marked wrong, but lesson 3 accepts sábado. Asking with “hora para…” and no day is not covered either.
  Fix: "keys":["lunes","martes","miercoles","jueves","viernes","sabado","domingo","manana","tarde","hoy","hora para"]

### Suggestions
- **lesson 3, ask accept:** “domingo” is missing, so “El domingo” would be marked wrong even though it is a correct day.
  Fix: Add "domingo" to accept.
- **lesson 5, ask (accept and reply):** The accept list takes “repetir” and “despacio”, but the reply “¿Me dice su nombre?” makes no sense after “¿Puede repetir?”. It is also odd after the hinted answer “Hola, soy Ana…”, where the learner has just given her name.
  Fix: Remove "repetir" and "despacio" from accept. Change the reply to "Muy bien. ¿Qué día le va bien?" / "Very good. What day works for you?"
- **guide, sounds, ¿Diga?:** Between vowels the g in “diga” is soft, not the hard g of “go”. Saying “hard g” contradicts the soft-sound guidance the course gives elsewhere.
  Fix: A g as in “go”, but softer, with the tongue barely touching: DI-ga. Let your voice rise at the end.
- **guide, sounds, Cajero:** In the respelling “ca-HE-ro”, an English reader may take “ca” as an s or “cah” sound. “ka” is clearer.
  Fix: ka-HE-ro
