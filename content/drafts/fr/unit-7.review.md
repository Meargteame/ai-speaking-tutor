# Unit 7: review notes

Read these before applying `content/drafts/fr/unit-7.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The French is accurate and natural overall. However, several accept lists (lessons 1, 3, 4, 5) would reject the hints' own model answers if _ matches one word, and the alsoRight 'épouse' substitution produces the error 'ma épouse'. Fix the answer patterns and that entry, then it is ready for a speaker's final read.

### Errors
- **Lesson 1, ask, accept:** Patterns look like whole-answer matches where _ is one word, since they list both 'j ai _ ans' and 'j ai _ _ ans'. If so, the hint's own model 'J'ai un frère et deux sœurs' matches no pattern. Full negative sentences ('Je n'ai pas de frères') and answers starting with 'oui' or 'non' are also rejected.
  Fix: Add: "j ai _ frere et _ soeur", "j ai _ frere et _ soeurs", "j ai _ freres et _ soeur", "j ai _ freres et _ soeurs", "oui j ai _ frere", "oui j ai _ freres", "oui j ai _ soeur", "oui j ai _ soeurs", "je n ai pas de frere", "je n ai pas de freres", "je n ai pas de soeur", "je n ai pas de soeurs", "je n ai pas de freres et soeurs", "non je n ai pas de freres et soeurs"
- **Lesson 3, ask, accept:** The hint's model 'Oui, j'ai deux enfants' is not matched. Neither is 'Non, je n'ai pas d'enfants' or 'J'ai une fille et un fils'.
  Fix: Add: "oui j ai _ enfant", "oui j ai _ enfants", "non je n ai pas d enfants", "j ai _ fils et _ fille", "j ai _ fille et _ fils", "oui j ai _ fils et _ fille"
- **Lesson 4, ask, accept:** With one-word _, the hint's model 'Je te présente mon ami Paul' and 'Voici mon ami Paul' (a taught phrase) are rejected. 'je te presente _' and 'voici mon _' only allow one word after them.
  Fix: Add: "je te presente mon ami _", "je te presente mon amie _", "je te presente mon _", "je te presente ma _", "je vous presente mon ami _", "je vous presente mon amie _", "voici mon ami _", "voici mon amie _", "c est mon ami _", "c est mon amie _", "voici _"
- **Lesson 5, ask, accept:** The hint's model 'J'ai … ans et j'ai un frère' and most two-part answers (e.g. 'Mon frère a trente ans', 'Je suis marié et j'ai deux enfants') are rejected if _ is one word.
  Fix: Add: "j ai _ ans et j ai _ frere", "j ai _ _ ans et j ai _ frere", "j ai _ ans et j ai _ soeurs", "je suis marie et j ai _ enfants", "je suis mariee et j ai _ enfants", "mon _ a _ ans", "ma _ a _ ans", "j ai _ frere et _ soeurs", "je n ai pas d enfants"
- **alsoRight, Ma femme → épouse:** Putting 'épouse' into 'Ma femme' gives 'Ma épouse', which is wrong. Before a vowel it must be 'mon épouse', as the guide's own mon/ma note says.
  Fix: Accept the full phrase "Mon épouse" for "Ma femme", not the single word 'épouse'.

### Suggestions
- **Lesson 1, ask, reply:** 'Super!' is a strange reply if the learner says they have no brothers or sisters ('non' is accepted).
  Fix: "Ah, d'accord! Moi, j'ai une sœur." / replyEn: "Oh, OK! I have one sister."
- **Lesson 3, ask, reply:** 'Merci!' does not answer someone who has just said whether they have children.
  Fix: "Ah, d'accord! Moi, j'ai une fille. Elle a dix ans." / replyEn: "Oh, OK! I have a daughter. She is ten."
- **Lesson 5, ask, reply:** 'Merci! C'est une belle famille.' sounds as if the learner showed a photo. It is also odd if they only gave their age.
  Fix: "Super, merci! J'adore les grandes familles." is above level, so use: "Ah, super! Merci." / replyEn: "Oh, great! Thanks."
- **alsoRight, Mon ami → copain / Mon amie → copine; checkpoint turn 4 keys:** The guide's regional table says 'Mon copain / Ma copine' means 'my boyfriend / my girlfriend' in France, which is its usual meaning. alsoRight treats them as just 'my friend'. That is a contradiction.
  Fix: Keep accepting them, but add to the guide's regional note: "In France, ‘mon copain / ma copine’ often means ‘my boyfriend / my girlfriend’; ‘un copain’ can also be just a friend."
- **Checkpoint, turn 2, waiter:** 'Super!' does not fit if the learner said 'non'. 'Et toi' (what about you?) is unnatural because Camille has not talked about herself; she is already asking the learner.
  Fix: "D'accord! Et tu as quel âge?" / en: "OK! And how old are you?"
- **Checkpoint, turn 1, note:** 'Pas de frères' alone is clipped. A complete natural sentence is easy here, and the negative is taught in this unit.
  Fix: "No brothers or sisters? Say “Non, je n'ai pas de frères et sœurs”."
