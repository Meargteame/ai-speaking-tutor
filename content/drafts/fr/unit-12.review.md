# Unit 12: review notes

Read these before applying `content/drafts/fr/unit-12.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The French is accurate and natural, and the guide is correct. However, several answer checks are wrong: “Moi aussi” is accepted after a negative in lesson 2 and in checkpoint turn 2, and the hinted answers in lessons 4 and 5 are marked wrong. The “gee-TAR” respelling and the yes-only replies after accepted declines also need fixing before a speaker's final read.

### Errors
- **lesson 2, ask, accept:** After a negative sentence (“Je n'aime pas le football”), “moi aussi” is the classic learner mistake the lesson exists to correct, yet it is accepted. “Pas moi” is also unclear here: it would mean “not me”, which agrees with a sentence that is already negative.
  Fix: Remove "moi aussi" and "pas moi" from accept. Add "moi si j adore le football" and "moi non plus je n aime pas _".
- **checkpoint, turn 2, keys:** The key "aussi" accepts “Moi aussi!” as a reply to “je n'aime pas le football”. That is the mistake this task tests.
  Fix: Use keys: ["plus","si","non","pas","aime","adore","accord"] (remove "aussi").
- **lesson 4, ask, accept:** The hint “Avec plaisir! À quelle heure?” is not matched by any pattern. Only "avec plaisir" and "a quelle heure" exist as separate patterns, so a learner who copies the hint is marked wrong.
  Fix: Add "avec plaisir a quelle heure", "oui avec plaisir a quelle heure", "bonne idee a quelle heure", "oui a quelle heure" and "d accord a quelle heure".
- **lesson 5, ask, accept:** The hint “Le week-end, j'aime …” gives answers like “le week end j aime le cinema”. No pattern starts with "le week end", so the hinted answer is marked wrong.
  Fix: Add "le week end j aime _", "le week end j aime le _", "le week end j aime la _", "le week end j aime les _", "le week end j adore _", "le week end je _ _ _" and "le week end je _ _ _ _".
- **lesson 3, tip (speak):** The respelling “gee-TAR” makes English speakers say a soft j sound (as in “gee whiz”). That is the opposite of what the tip says.
  Fix: “Joue” sounds like zhoo, and the g in “guitare” is hard, like in “go”: ghee-TAR (the u is silent). Hear it slowly, then try again.
- **lesson 4, ask, reply:** Declines like “Désolé, je ne peux pas”, “Non merci” and “Une autre fois” are accepted, but the fixed reply “Super! À huit heures, devant le cinéma.” only fits a yes.
  Fix: Use a reply that works for both, e.g. reply: "D'accord!" / replyEn: "OK!". Or keep the current reply and remove the decline patterns from accept.

### Suggestions
- **checkpoint, turn 4 note + closing:** The note invites the learner to decline (“Désolé, je ne peux pas”), and the task allows it. But the closing “À huit heures, devant le cinéma. À samedi!” only fits a yes.
  Fix: Remove the decline option from the note and change the plan task's doneWhen to “You said yes to the invitation”. Or give the closing a decline branch, e.g. “Pas de problème! Une autre fois, peut-être.”
- **lesson 4, phrase 3, en:** “Shall we…?” sounds British and formal to many non-native learners.
  Fix: "Should we go to a restaurant?"
- **lesson 4 tip and guide sounds “Avec plaisir”:** “play-ZEER” suggests the English diphthong in “play”, but French “plai” is a pure short vowel.
  Fix: a-vek pleh-ZEER
- **lesson 1 and lesson 5, ask, accept:** “J'aime faire du vélo”, “J'aime aller au cinéma” and a bare “Lire” (lesson 5) are natural answers to “Qu'est-ce que tu aimes faire (le week-end)?” but are not matched. Lesson 5 also lacks "j adore les _", "les _" and "je joue du _".
  Fix: Add "j aime faire du _", "j aime faire de la _", "j aime aller au _", "j adore faire du _", "lire", "j adore les _", "les _" and "je joue du _".
- **checkpoint, turn 1, keys:** The keys "le", "la" and "les" are so broad that almost any sentence counts, including “Je n'aime pas le football”, which does not say something you like.
  Fix: Use keys: ["aime","adore","musique","cinema","sport","lire","football"] (remove "le","la","les").
- **checkpoint, turn 4, keys:** The keys do not include "non" or "desole", so a polite “Non, merci” or “Désolé!” on its own may fail, even though the note offers a no.
  Fix: Add "non", "desole" and "desolee" to keys.
