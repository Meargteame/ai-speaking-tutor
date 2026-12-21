# Unit 20: review notes

Read these before applying `content/drafts/fr/unit-20.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The French is mostly correct and natural, but several accept patterns and checkpoint keys reject correct answers built from taught phrases ('je suis allé chez…', 'je suis allé à la plage'). Some replies also clash with answers the unit itself suggests ('Non', 'ennuyeux'). After fixing these and the misleading u tip, it is ready for a speaker's final read.

### Errors
- **Lesson 1, ask, accept:** Every 'je suis allé' pattern needs en/au/aux/a after it. A correct answer like 'Je suis allé chez mes parents' (taught) or 'Je suis allée chez ma sœur' matches no pattern and is marked wrong.
  Fix: Add "je suis alle" and "je suis allee" to accept. They cover all the longer allé/allée patterns, so those can be removed.
- **Lesson 5, ask, accept:** Same problem: 'Je suis allé chez mes parents' or 'Je suis allée chez des amis' matches no pattern.
  Fix: Add "je suis alle" and "je suis allee" to accept.
- **Checkpoint, turn 2, keys:** 'Je suis allé à la plage' or 'Je suis allée au musée' is a natural answer to 'qu'est-ce que tu as fait?' but contains no key, so it is rejected.
  Fix: Add "alle", "allee", "reste" and "restee" to keys.
- **Lesson 3, ask, reply:** The tip invites the learner to answer just 'Non', and 'non' is accepted. The reply 'Oh là là! Ça arrive en voyage.' does not fit when there was no problem.
  Fix: Reply: "Ah bon? D'accord!" / replyEn: "Oh really? OK!"
- **Checkpoint, turn 4, waiter:** The turn 3 note says the learner can say 'Non', but the friend then says 'Oh là là! Quel dommage!', which makes no sense after 'no problem'.
  Fix: Waiter: "Ah bon? Et c'était comment?" / en: "Oh really? And how was it?" Alternatively, remove the 'Non' option from the note and the task's doneWhen.
- **Lesson 3, speak tip:** 'Round your lips as if to say oo, then say ee' suggests two sounds one after the other (oo-ee). The French u is a single sound: 'ee' said with rounded lips.
  Fix: “Plu” has the French u sound: say “ee”, but keep your lips rounded as for “oo”.

### Suggestions
- **Lesson 4, ask, reply:** 'ennuyeux' is accepted ('C'était un peu ennuyeux'), but the reply 'Ah, c'est super!' then sounds wrong.
  Fix: Reply: "Ah, d'accord! Merci de me raconter." Or remove "ennuyeux" from accept.
- **Lesson 4, speak tip:** 'oh-NA' drops the nasal vowel of 'on'. In the liaison the nasal stays: [ɔ̃na].
  Fix: Join “on a” into one: ohn-NA, with the first part through your nose.
- **Lesson 5, speak tip:** 'PAHN-yuh' adds an extra syllable at the end of Espagne; 'gn' is one 'ny' sound with no 'uh' after it.
  Fix: Link “en Espagne” into one: ahn-ness-PANY.
- **Lesson 5, phrase 6:** 'Mais c'était trop court!' is new in a review lesson, and 'court' has not been taught before.
  Fix: Move 'C'était trop court!' into lesson 4's phrases, or replace it in the review with 'J'ai adoré!'.
- **Guide, note 2:** 'Most countries ending in -e are feminine' is followed by 'au Mexique', a masculine country ending in -e, with no comment. This will confuse learners, and Mexican learners need this exact country.
  Fix: Add: “Watch out: le Mexique ends in -e but is masculine: au Mexique.”
