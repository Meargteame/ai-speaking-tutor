# Unit 14: review notes

Read these before applying `content/drafts/es/unit-14.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Spanish is correct and is the Spanish of Spain, and the guide explanations are accurate. Two ask replies do not fit their hinted answers. There is also British-only English (“trousers”, “till”), and “Solo estoy mirando” is new in the review lesson. After these small fixes the unit is ready for a speaker's final read.

### Errors
- **lesson 1, phrase 2:** “Trousers” is British-only English. Learners in Mexico, Brazil, Indonesia and Vietnam mostly learn American English.
  Fix: "en":"A pair of pants"
- **checkpoint, closing:** “Till” is British-only English and may confuse the learners.
  Fix: "en":"It looks great on you! You can pay at the checkout. Thank you!"
- **lesson 3, ask reply:** The hint answer is “Me queda bien. Me lo llevo.” The reply “We also have other sizes” does not fit someone who has just said it fits and will take it.
  Fix: "reply":"Muy bien. ¿Algo más?","replyEn":"Very good. Anything else?"
- **lesson 5, ask reply:** The hint answer is “Sí, busco unos …”, but the reply “Si necesita algo, aquí estoy” only fits “Solo estoy mirando”. It does not fit someone who has just said what they want.
  Fix: "reply":"Muy bien. Están aquí, a la izquierda.","replyEn":"Very good. They are here, on the left."

### Suggestions
- **lesson 1, ask accept:** “Solo estoy mirando” is accepted here, but it is not taught until lesson 5. If the learner says it, the reply “Están aquí, a la derecha” makes no sense.
  Fix: Remove "solo estoy mirando" and "estoy mirando" from the lesson 1 accept list.
- **lesson 5 (review), phrase 2:** “Solo estoy mirando, gracias” is a new phrase that appears only in the review lesson. It was never taught in lessons 1–4.
  Fix: Add {"es":"Solo estoy mirando, gracias","en":"I am just looking, thanks"} to lesson 1, in place of "Busco una camiseta" (which is already in the speak line and the review).
- **lesson 4, tip; lesson 3, tip; lesson 1, tip:** Some respellings may mislead English speakers. “FIE” can be read as “fye” (like “pie”), and “KE” can be read as “kee”.
  Fix: Use pre-FYEH-ro, KEH-da and cha-KEH-ta.
- **guide, note “Lo and la: it”:** This note says “I’ll take it”, but the phrases and examples everywhere else say “I will take it”.
  Fix: Change to: and “Me lo llevo” means “I will take it”.
- **lesson 2, ask accept:** Plural colors are not accepted, so a learner who earlier asked for shoes or trousers and answers “negros” or “azules” would match only by chance. The pattern should not rely on that.
  Fix: Add "negros", "rojos", "azules", "blancos" to the accept list.
