# Unit 21: review notes

Read these before applying `content/drafts/pt-pt/unit-21.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is mostly accurate, natural European Portuguese at the right level. It needs a corrected respelling for "todos os domingos" and a fix to the lesson 5 accept list, which rejects "jogávamos". The replies and the closing line also need adjusting so they don't assume the learner was shy. After these fixes it is ready for a speaker's final read.

### Errors
- **lesson 4, tip:** The respelling "too-doosh oosh" misleads. The stressed o in "todos" is a closed "oh", not "oo". A final s before a vowel sounds like z (todos‿os), not "sh". The rule "an s at the end of a word sounds like sh" is stated without this exception.
  Fix: Stress “visitávamos” on the third syllable: vee-zee-TA-va-moosh. An s at the end of a word sounds like “sh”, but before a vowel it sounds like “z”: TOH-dooz oosh doo-MEEN-goosh. Hear it slowly, then try again.
- **lesson 5, ask accept:** "Jogávamos futebol" or plain "Jogávamos" is rejected. No pattern contains "jogavamos" ("jogava" doesn't prefix-match), and nothing else in the answer matches. Bare "brincavamos" and "visitava" are also missing, though lesson 4 accepts them.
  Fix: Add "jogavamos _", "jogavamos", "brincavamos" and "visitava" to accept.

### Suggestions
- **lesson 2, ask reply:** "Eu também era tímida!" assumes the learner said they were shy. Many will say they were outgoing before or describe now, and then "too" is wrong.
  Fix: reply: "Que engraçado! Eu era muito tímida." / replyEn: "How funny! I was very shy."
- **checkpoint, closing:** "Eu também era tímida!" only fits the model answer, not a learner who said they weren't shy. "Que saudades!" right after it also sounds like missing being shy.
  Fix: waiter: "Que engraçado! Eu era muito tímida. Que saudades!" / en: "How funny! I was very shy. I miss those days!"
- **lesson 3, ask reply:** "Que bom!" plus a bare "A minha casa era pequena" sounds odd when the learner also said their house was small. It reads as "How nice! My house was small", with no contrast or link.
  Fix: reply: "Ah, sim? A minha casa era pequena." / replyEn: "Oh, really? My house was small."
- **lesson 3, ask accept; checkpoint turn 2 keys:** A natural answer like "Tinha dois quartos" or "Tinha um jardim" is rejected. "Tinha" is taught in this unit but is not in the patterns or keys.
  Fix: Add "tinha _" to lesson 3 accept and "tinha" to checkpoint turn 2 keys.
- **lesson 3, tip:** "GRAND" invites the English /æ/ vowel plus an n. The Portuguese vowel is a nasal "uh", which the tip mentions but the respelling contradicts.
  Fix: “Grande” starts with a nasal “uh” sound and the last e is almost silent: GRUHND (through the nose).
- **guide, note 1:** "the one in Unit 19" is a fragile cross-reference: the preterite appeared in several earlier units. The note also suggests era and tinha follow the -ia pattern, but ser and ter are irregular.
  Fix: Replace "It is a different past from the one in Unit 19." with "It is a different past from fui, foi, comi." Add at the end: "Era (ser) and tinha (ter) are irregular: learn them as they are."
