# Unit 22: review notes

Read these before applying `content/drafts/it/unit-22.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “adesso non c e” is translated 2 ways: “He's / She's not here right now”, “He's not here right now.”
- “vorrei prendere un appuntamento” is translated 2 ways: “I'd like to make an appointment”, “I would like to make an appointment”
- “vorrei spedire un pacco” is translated 2 ways: “I'd like to send a package”, “I would like to send a package”
- “vorrei prelevare dei soldi” is translated 2 ways: “I'd like to take out money”, “I would like to take out money”

## Review
The unit is mostly accurate and natural. Two things must be fixed first: the wildcard "_" in lesson 1 accepts any answer, and the guide wrongly says basic verb forms end only in -are or -ere. After that, and a few small fixes to replies and answer patterns, it is ready for a speaker's final read.

### Errors
- **Lesson 1, ask, accept:** The pattern "_" matches any single word, so every answer passes. A learner could say anything, or answer in English, and still be marked right. It also makes the other patterns pointless.
  Fix: Remove "_" from the list. Keep "sono _", "pronto sono _", "mi chiamo _" and "sono _ _", and add "parla _"
- **Guide, note 3 (Vorrei + a verb):** The note says the basic verb form ends in -are or -ere. One of the examples it lists, spedire, ends in -ire, so the note contradicts itself.
  Fix: The verb stays in its basic form, ending in -are, -ere or -ire: parlare (to speak), prendere (to take), spedire (to send), prelevare (to take out).

### Suggestions
- **Lesson 3, ask, q:** "Quando è libero o libera?" is not what a receptionist would say. Nobody says "libero o libera" out loud. A receptionist would ask which day you prefer, and the learner already knows "preferisce".
  Fix: Studio medico, buongiorno. Che giorno preferisce?
- **Lesson 4, ask, reply:** "Certo, nessun problema" does not fit several of the accepted answers. It doesn't answer "Dov'è il bancomat?", and "no problem" is odd after "La mia carta è bloccata", which is the hint.
  Fix: reply: "Va bene, vediamo subito." / replyEn: "OK, let's see right away."
- **Lesson 4, ask, accept:** "Vorrei spedire una lettera" is a natural, correct answer, but it is rejected because every spedire pattern needs "pacco".
  Fix: Add "spedire" to accept
- **Lesson 2, ask, reply:** "Certo, nessun problema" sounds odd after the accepted answer "È urgente".
  Fix: reply: "Va bene, glielo dico." / replyEn: "OK, I'll tell him." (or keep the current reply and remove "e urgente" from accept)
- **Checkpoint, turn 3 note and turn 4 line:** The note invites the learner to suggest another day ("Giovedì pomeriggio"). The receptionist then always says "Perfetto, martedì alle dieci", which contradicts that answer.
  Fix: Change the turn 4 line to "Perfetto. Il dottor Rossi adesso non c'è." with en: "Perfect. Dr. Rossi isn't here right now."
- **Checkpoint, turn 3, keys:** "Domani" and "Domani mattina" are natural answers the learner knows, but they are rejected.
  Fix: Add "domani" and "sera" to keys
