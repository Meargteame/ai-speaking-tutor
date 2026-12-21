# Unit 10: review notes

Read these before applying `content/drafts/es/unit-10.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint.who: “estate agent” is British English; use “real estate agent”
- lesson 2 hint “Es pequeña y muy …” uses words not taught: pequena

## Review
The unit is accurate and natural Spanish of Spain, and the guide's grammar notes are correct. A few fixes are needed: one missing accept pattern that would mark correct answers wrong, a reply that clashes with possible negative answers, and small level and English tweaks. After these, it is ready for a speaker's final read.

### Errors
- **Lesson 5, ask accept:** The answer “En Madrid” or “En Londres” is natural and correct, but it would be marked wrong. Only “en un piso”, “en una casa” and “en el centro” are accepted without “vivo”.
  Fix: Add "en _" to accept: ["vivo en _","en _","piso","casa"]

### Suggestions
- **Lesson 2, ask reply:** The learner may have just said their home is small or noisy, so answering “¡Qué bien!” can sound odd. Also, in “Yo vivo en el centro y es un poco ruidoso”, “es” has no clear subject, so it reads as if “the center” is noisy.
  Fix: "reply":"Mi piso está en el centro. Es un poco ruidoso.","replyEn":"My apartment is in the center. It is a bit noisy."
- **Checkpoint, turn 3 (you):** The model answer starts with “¡Qué bien!”. The learner has only heard this in replies and has never been taught to say it. “Vale, perfecto” is the taught phrase.
  Fix: "you":"Vale. ¿Cuánto es el alquiler?"
- **Lesson 3, ask en:** “What is there in your living room?” is unnatural English for these learners.
  Fix: "en":"What is in your living room?"
- **Lesson 1, ask accept:** Number answers stop at “cinco”. A bare “seis” or “uno” is not accepted, and “seis” has been taught.
  Fix: Add "uno","seis" to accept
- **Lesson 4, ask reply:** The reply “Tengo uno perfecto” only fits “piso”. If the learner says “Busco una casa” or “una habitación”, the masculine “uno” is wrong.
  Fix: "reply":"Muy bien. Tengo un piso perfecto en el centro.","replyEn":"Very good. I have a perfect apartment in the center."
