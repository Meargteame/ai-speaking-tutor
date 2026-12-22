# Unit 13: review notes

Read these before applying `content/drafts/fr/unit-13.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
- lesson 3 (Dates and birthdays): the hint “Mon anniversaire, c'est le …” fails its own answers

## Automatic checks
None.

## Review
The French is accurate and natural, and the accept patterns and keys are generous enough. One real error needs fixing: the “On est le combien? / On est quel jour?” twin pair. After that and the smaller fixes (unteaught months and “l'automne”, a few fixed replies that don't fit every accepted answer), the unit is ready for a speaker's final read.

### Errors
- **twins, pair 2:** “On est le combien?” asks the date. “On est quel jour?” asks the day of the week, and the course already taught the answer “Aujourd'hui, on est lundi”. These are not twins. Treating them as the same will mislead learners and could mark a wrong answer right.
  Fix: Remove the pair ["On est le combien?","On est quel jour?"] from twins.

### Suggestions
- **twins, pair 1:** “Il fait beau” (nice weather) and “Il y a du soleil” (it's sunny) are close but not the same. It can be sunny and freezing, or nice without full sun.
  Fix: Remove the pair ["Il fait beau","Il y a du soleil"], or keep it only if twins are meant as loosely related phrases.
- **lesson 3, ask (and checkpoint turn 3):** Learners must say their own birthday month, but only janvier, mars, mai and juillet are taught. Most learners can't answer with their real date, and nowhere lists the 12 months.
  Fix: Add a guide example or note listing the months: “janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre”. You could also add a lesson 3 hint such as “Mon anniversaire, c'est le premier mai.”
- **lesson 2, phrases:** “L'automne” appears in the ask tip, the accept list, the checkpoint note and the guide, but it is never taught as a phrase. All three other seasons are taught.
  Fix: Add the phrase {"es":"L'automne","en":"Fall"}, for example replacing “En juillet” or adding it as a seventh phrase.
- **lesson 2, ask reply; checkpoint turn 3, waiter:** The reply “Moi, c'est le printemps!” sounds like a contrast. It is odd when the learner has just said “le printemps” too, and that is an accepted answer.
  Fix: Lesson 2 reply: “Ah, j'adore le printemps!” / “Oh, I love spring!”. Checkpoint turn 3: “J'adore le printemps! Et c'est quand, ton anniversaire?” / “I love spring! And when is your birthday?”
- **lesson 1, ask reply:** “Super!” is a fixed reply. It sounds wrong if the learner says “Il pleut” or “Il fait froid”, and both are accepted.
  Fix: “Ah, d'accord! Ici, il pleut.” / “Oh, OK! Here, it's raining.”
- **lesson 5, ask reply:** “Ah, super!” sounds wrong if the learner says it rains in summer, which is accepted and common in Brazil, Indonesia and Vietnam.
  Fix: “Ah, d'accord! Ici, en été, il fait beau.” / “Oh, OK! Here, in summer, the weather is nice.”
- **lesson 2, tip:** The respelling “ah-nay-TAY” drops the nasal vowel of “en”. In “en été” the nasal stays and an n sound is added: [ɑ̃.ne.te].
  Fix: “Join “en” and “été” into one smooth word: keep the nose sound in “en”, then add an n: ahn-nay-TAY. Hear it slowly, then try again.”
- **checkpoint turn 4, hint:** The hint is empty. Every other turn has one, and nervous learners may need it.
  Fix: "hint":"Joyeux anniversaire!"
- **alsoRight, entry 2:** Listing “aujourd'hui” for the phrase “Il fait très chaud aujourd'hui” does nothing useful, because the word is already in the phrase. It looks like a mistake.
  Fix: Remove {"phrase":"Il fait très chaud aujourd'hui","words":["aujourd'hui"]}, or replace it with the word actually intended, such as a word that must not be offered as a wrong choice.
