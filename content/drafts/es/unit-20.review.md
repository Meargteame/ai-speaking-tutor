# Unit 20: review notes

Read these before applying `content/drafts/es/unit-20.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is close but not ready. The 'increíble' pronunciation tip is wrong in two places (c before r is a k, not th), and 'Nadé en la mar' should not be accepted. Several checkpoint keys would mark correct short or 'we' answers wrong. After these fixes it is ready for a speaker's final read.

### Errors
- **lesson 4, tip:** In 'increíble' the c comes before r, so it is a hard 'k' sound, not 'th'. Spanish 'th' is only for c before e or i. This tip teaches a wrong pronunciation.
  Fix: The “c” in “increíble” is a hard “k”, and the stress falls on the “í”: in-kre-Í-ble. Hear it slowly, then try again.
- **guide, sounds, Increíble:** Same error: the c in 'increíble' is /k/ because it comes before r, not 'th'.
  Fix: The c is a hard k (it comes before r), and the í carries the stress: in-kre-Í-ble.
- **alsoRight, “Nadé en el mar”:** Accepting 'la' gives 'Nadé en la mar'. That is poetic or fishermen's usage, not standard Spanish for a learner, so it should not be accepted as also right.
  Fix: Remove the entry {"phrase":"Nadé en el mar","words":["la"]}.
- **checkpoint, turn 3, keys:** The task says 'or said it all went well', but natural answers like 'No, todo muy bien', 'No, nada' or 'Sí, bien' only pass if they contain 'todo'. 'Perdimos…' and 'Tuvimos que…' would also fail.
  Fix: ["perdi","perdimos","llego","llovio","hizo","tuve","tuvimos","problema","todo","nada","bien"]
- **checkpoint, turn 4, keys:** Short answers 'Mal', 'Fatal' or 'Regular' are accepted in lesson 4 but would fail here.
  Fix: ["fue","genial","increible","pase","bien","gusto","mal","fatal","regular"]
- **checkpoint, turn 2, keys:** Natural 'we' forms the unit teaches are missing, for example 'Comimos muy bien' or 'Hicimos muchas fotos'.
  Fix: ["visite","comi","conoci","hice","nade","fui","fuimos","vi","visitamos","descansamos","comimos","conocimos","hicimos","nadamos"]

### Suggestions
- **checkpoint, turn 2, note:** The respelling 'visi-TÉ' does not match lesson 5's 'vi-si-TÉ'.
  Fix: Stress the accented endings: vi-si-TÉ, co-MÍ, na-DÉ.
- **checkpoint, turn 1, waiter:** Carlos calls the learner 'Ana', but the learner may not be a woman called Ana. The scene does not set a name.
  Fix: ¡Hola! ¡Ya has vuelto! ¿Adónde fuiste? / en: Hi! You are back! Where did you go?
- **lesson 1, ask, accept:** 'Viajamos a…' is a natural 'we' answer but is not accepted.
  Fix: Add "viajamos a _" to accept.
- **lesson 5, ask, accept:** 'Estuvimos en…' and 'Viajamos a…' are accepted in lesson 1 but missing here.
  Fix: Add "estuvimos en _" and "viajamos a _" to accept.
- **lesson 3, ask, accept:** 'Llegué tarde' and 'Llegamos tarde' are natural answers but are not accepted.
  Fix: Add "llegue tarde" and "llegamos tarde" to accept.
- **lesson 2, ask, q:** 'en las vacaciones' sounds slightly unnatural here. A Spaniard would say 'en tus vacaciones' or 'en vacaciones'.
  Fix: ¿Qué hiciste en tus vacaciones? / en: What did you do on your holiday?
- **guide, note 3 (Primero, después, al final):** 'Before a masculine word' is too broad. Primero only drops its -o before a masculine singular noun; the plural is 'los primeros días'.
  Fix: Before a masculine singular noun, primero drops its -o: el primer día (the first day).
- **guide, note 1:** 'el primer día' does not by itself show the past; it can also be used for the future.
  Fix: Words like ayer or el verano pasado tell you it’s the past.
