# Unit 22: review notes

Read these before applying `content/drafts/fr/unit-22.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The French phrases and the guide are mostly accurate and natural. However, several fixed replies (lesson 3, lesson 5, checkpoint turn 4 and closing) contradict answers the unit itself accepts, the lesson 3 tip wrongly says the n in rendez-vous is silent, and one alsoRight entry allows an ungrammatical sentence. Fix these, then the unit is ready for a speaker's final read.

### Errors
- **lesson 3, tip:** The tip says "the n and z are silent". The n is not silent: it makes the vowel nasal, and the respelling "rahn" even shows an n. The silent letters are the z and the final s, as the guide's sounds section correctly says.
  Fix: In “rendez-vous” the z and the s are silent: rahn-day-VOO, with the “rahn” said through the nose. Hear it slowly, then try again.
- **lesson 3, ask, reply:** Every accepted day gets the reply "Oui, mardi à dix heures", which contradicts an answer like "Jeudi" or "Demain".
  Fix: Change reply to "Oui, c'est possible. À dix heures, ça vous va?" and replyEn to "Yes, that's possible. Does ten o'clock work for you?"
- **alsoRight, "Elle peut me rappeler?":** Listing "Vous" as also right means "Vous peut me rappeler?" is never offered as a wrong choice. That sentence is ungrammatical, because it needs "pouvez".
  Fix: Change words to ["Il"].
- **checkpoint, turn 4, waiter:** "D'accord, elle va vous rappeler" contradicts the answer that turn 3's note itself suggests ("Je rappelle plus tard"), and the other accepted answers about leaving a message.
  Fix: D'accord, c'est noté. Et vous voulez prendre rendez-vous? (en: All right, I've made a note. And would you like to make an appointment?)
- **checkpoint, closing:** "Oui, mardi à dix heures" contradicts the learner if they named another day, and the keys accept any day.
  Fix: Très bien, c'est possible, à dix heures. Bonne journée! (en: Very good, that's possible, at ten. Have a nice day!)

### Suggestions
- **lesson 1, ask, accept:** The lone pattern "_" matches any one word anywhere, so every possible answer is accepted and the other patterns do nothing.
  Fix: Remove "_" from accept and add "je suis _" so that short answers like "Je suis Paul" still pass.
- **lesson 2, ask, accept:** "Non, je rappelle demain" and "Non." are natural replies, but no pattern appears inside them, so they are marked wrong.
  Fix: Add "je rappelle _" and "non" to accept.
- **lesson 2, ask, reply:** "D'accord. Bonne journée!" ends the call. This does not fit when the learner says "Oui" or "Je peux laisser un message?", because the speaker never takes the message.
  Fix: Change reply to "D'accord, c'est noté. Bonne journée!" and replyEn to "All right, I've got it. Have a nice day!"
- **lesson 4, ask, hint and reply:** The hint fixes "le", which is wrong for Indonesian learners (pour l'Indonésie). The reply "Ça fait deux euros" also does not fit sending a package abroad.
  Fix: Change the hint to "Un timbre pour …, s'il vous plaît." and the reply to "Très bien. Voilà!" with replyEn "Very good. Here you are!"
- **lesson 5 (review), phrase 5:** "Je peux changer mon rendez-vous?" was never taught. The review lesson brings in a new phrase instead of reviewing one.
  Fix: Replace it with "Je dois annuler mon rendez-vous" / "I need to cancel my appointment".
- **lesson 5, ask, reply:** "Bien sûr. Mardi matin, ça vous va?" only fits an appointment request. It does not fit accepted answers like "Je voudrais parler à Madame Martin" or "Je peux laisser un message?".
  Fix: Change reply to "Bien sûr. Un instant, s'il vous plaît." and replyEn to "Of course. One moment, please."
- **checkpoint, turn 1, keys:** "Je suis Paul" and a bare name like "Paul Smith" are natural phone replies, but no key matches them.
  Fix: Add "je suis" to keys: ["appareil","c est","appelle","moi c est","je suis"].
