# Unit 18: review notes

Read these before applying `content/drafts/it/unit-18.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Italian is correct and natural throughout, and the Swiss column is used appropriately. Before the final read, fix the accept lists and checkpoint keys that reject taught answers: taxi, a piedi, months, and present-tense “vado”. Also add the -are → -er- explanation to the guide.

### Errors
- **Lesson 4, ask, accept:** Several correct answers to “E come?” are rejected. Learners were taught “Prendo un taxi” and “A piedi”, but no pattern matches them. Months were also taught (“A marzo”), yet “Parto a luglio” and “A luglio” match nothing.
  Fix: Add "prendo _", "prendo un taxi", "un taxi", "a piedi" and "a _" to accept.
- **Checkpoint, turn 2, keys:** “A luglio.” or “Ad agosto.” is a natural answer to “Quando parti?”, but it contains none of the keys, so it is marked wrong.
  Fix: Add the month keys: "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre".
- **Lesson 1, ask, accept (also lesson 5, ask):** Guide note 3 teaches the present tense for plans. Even so, “Vado in Sicilia” and “Vado a Roma” are rejected, because only “al mare” and “a casa” are caught.
  Fix: Add "vado _", "vado a _" and "vado in _" to accept in lessons 1 and 5.

### Suggestions
- **Lesson 2, ask, accept:** “In agosto” is a correct answer to “Quando andrai al mare?”, but it is rejected. “Questo fine settimana” is also rejected, because only “il fine settimana” is listed.
  Fix: Add "in _" and "fine settimana" to accept.
- **Checkpoint, turn 3, keys:** “Un taxi.” or “A piedi.” on its own matches no key.
  Fix: Add "taxi" and "piedi" to keys.
- **Guide, note 1:** The note lists studierò, resterò and tornerò but never says that -are verbs change a to e. Learners will likely produce *studiarò or *restarò.
  Fix: Add: "For -are verbs, the a becomes e: studiare → studierò, restare → resterò, tornare → tornerò. For -ere verbs, just add -ò after the r: prendere → prenderò."
- **Guide, note 3:** “Words for ‘next’ come after the noun” sounds like a strict rule. However, “la prossima settimana” is just as common, and the lesson 2 accept list already allows it.
  Fix: "Words for ‘next’ usually come after the noun: la settimana prossima, il mese prossimo, l'anno prossimo (la prossima settimana is also right)."
- **Lesson 3, ask, reply:** “Che bello! Un giorno, forse.” said back to the learner's own wish sounds doubtful, as if their dream may not happen.
  Fix: "reply":"Che bello! Anche a me piacerebbe.","replyEn":"How nice! I'd like that too."
- **Lesson 1, ask, reply:** “Io resterò a casa” is the most common learner answer, so replying “Che bello! Io resterò a casa” would often just repeat it oddly.
  Fix: "reply":"Che bello! Io lavorerò.","replyEn":"How nice! I'll work."
- **Lessons 1 and 5, phrase “Andrò al mare” (and its ask/en lines):** “Seaside” is British-flavored. For learners in the Americas and Asia, “beach” is simpler.
  Fix: "I'll go to the beach" (and "When will you go to the beach?" in lesson 2).
- **Lesson 4, phrase 1 and guide note 3:** “I'm leaving Monday” drops “on”, while “Tornerò sabato” is translated “on Saturday”. This is inconsistent and less clear for learners.
  Fix: "I'm leaving on Monday"
