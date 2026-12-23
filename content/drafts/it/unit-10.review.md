# Unit 10: review notes

Read these before applying `content/drafts/it/unit-10.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is close to ready, but the pronunciation tips wrongly claim a double t in “appartamento”, and the lesson 4 reply does not fit most of the answers it accepts. The bedroom question also rejects bare number answers. Fix these before a speaker's final read.

### Errors
- **lesson 2, tip:** “Appartamento” has a double p but only a single t (ap-par-ta-men-to). The tip tells learners to hold a double t that does not exist.
  Fix: Stress the start of “abito”: AH-bee-toh. In “appartamento”, hold the double p a little longer: ap-par-tah-MEN-toh. Hear it slowly, then try again.
- **lesson 5 (Home review), tip:** This tip repeats the same mistake: there is no double t in “appartamento”.
  Fix: Say it in one smooth breath. Keep the long double p in ap-par-tah-MEN-toh, and stress KA-meh-reh at the start. Hear it slowly, then try again.
- **lesson 1, ask accept:** The question is “Quante camere hai?”. The most natural short answer is just the number (“Due.”, “Tre.”), and every pattern needs “camere” or “camera”, so these answers are rejected.
  Fix: Add to accept: "una", "due", "tre", "quattro", "cinque"
- **lesson 4, ask reply:** The prompt lets the learner ask anything (“Che cosa vuole sapere?”), and accept includes “c e l ascensore”, “e arredato” and “posso vederlo”. But the reply always gives the rent. That makes no sense after “C'è l'ascensore?” or “Posso vederlo?”.
  Fix: Change the question so it asks only about the rent, e.g. q: "Buongiorno! L'appartamento è libero. Ha domande sull'affitto?" and keep only the rent patterns. Or keep the open question and use a reply that fits any answer: "Certo! Le spiego tutto." / "Of course! I'll explain everything."

### Suggestions
- **lesson 5, ask reply:** The question is about “la tua casa” (feminine), so “Sembra perfetto” does not agree with it, and it can clash with a learner who says “È tranquilla”.
  Fix: "Che bello! Sembra perfetta." or simply "Che bello!"
- **lesson 5, ask hint:** The question says “la tua casa” (feminine), but the hint models “È molto tranquillo” with nothing masculine for it to agree with. This could confuse learners who just read the tranquillo/tranquilla note.
  Fix: Abito in un appartamento. È molto tranquillo.
- **guide, regional, row 3:** The English label “How much is it per month?” does not match the entries, which are prices (“Seicento euro al mese” / “Mille franchi al mese”).
  Fix: Change en to: "The monthly rent (example)"
