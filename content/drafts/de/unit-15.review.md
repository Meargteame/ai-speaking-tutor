# Unit 15: review notes

Read these before applying `content/drafts/de/unit-15.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
Needs fixes before the speaker's read. The main problems are the mistranslated or inconsistent 'Welcher Tag ist heute?', the missing 'achten' in the ordinals note, and two accept lists that reject natural correct answers. Months are also never taught in full, and several replies assume a particular weather answer.

### Errors
- **lesson 3, phrase 1:** An earlier unit taught 'Welcher Tag ist heute?' with 'Heute ist Montag', so it means 'What day is it today?'. Translating it here as 'What is the date today?' is inconsistent. The usual question for the date is a different one.
  Fix: Change the phrase to {"es":"Welches Datum ist heute?","en":"What is the date today?"}
- **guide, note 'Dates use ordinals', text:** The list of special ordinals leaves out 8. The form is 'achten', not 'achtten', so a learner who follows the '-ten' rule will make a mistake.
  Fix: A few are special: am ersten (1st), am dritten (3rd), am siebten (7th), am achten (8th).
- **lesson 4, ask, accept:** 'Gestern hat es geregnet' is a very natural answer, but no pattern matches it. The pattern 'es hat geregnet' is not inside 'gestern hat es geregnet'. Snow answers are not covered either.
  Fix: Add "hat es geregnet", "es hat geschneit" and "hat es geschneit"
- **lesson 5, ask, accept:** 'Heute scheint die Sonne' is correct and natural, and it uses the same word-order rule this lesson's tip teaches. But no pattern matches it, so it would be marked wrong.
  Fix: Add "scheint die sonne"

### Suggestions
- **lesson 4, ask, reply:** 'Hier war es auch sehr heiß!' assumes the learner said it was hot. If they answer 'Es war kalt', the 'auch' doesn't fit.
  Fix: "Aha! Hier war es sehr heiß." / replyEn: "I see! Here it was very hot."
- **lesson 1, ask, reply:** 'Schön!' (Nice!) is an odd reaction when the learner answers 'Es regnet' or 'Es ist kalt'.
  Fix: "Aha! Hier in Berlin regnet es." / replyEn: "I see! Here in Berlin it is raining."
- **lesson 5, ask, reply:** 'Danke!' is a strange reaction to someone describing the weather.
  Fix: "Aha! Hier scheint die Sonne." / replyEn: "I see! Here the sun is shining."
- **lesson 2 and lesson 3 (months):** Only Januar, Juli, Oktober, Mai and Juni ever appear. Yet the lesson 2 ask, the lesson 3 ask and the checkpoint all expect the learner to name any month, including their own birthday month.
  Fix: Add a guide note titled 'The months' listing: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember (all der-words). Optionally add a phrase {"es":"Januar, Februar, März, April","en":"January, February, March, April"}.
- **lesson 3, ask, accept:** A one-word answer such as 'Juni' is rejected, while lesson 2 accepts bare month names.
  Fix: Add the twelve month names: "januar", "februar", "marz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"
- **checkpoint, turn 3, waiter:** 'Ich habe auch bald Geburtstag' has two problems. 'auch bald' assumes the learner's birthday is soon, which is false for most learners. It also clashes with the next line, 'Heute!' (soon, then today).
  Fix: "Schön! Heute Abend mache ich eine Party!" / en: "Nice! Tonight I'm having a party!"
- **checkpoint, turn 2, waiter:** 'Oh nein!' only fits bad weather. A learner who answers 'Die Sonne scheint' gets an odd reaction.
  Fix: "Ach so! Gestern war es sehr heiß. ..." / en: "I see! Yesterday it was very hot. ..."
- **checkpoint, turn 4, hint:** The hint is empty, so a nervous learner gets no help at the key moment.
  Fix: "Alles Gute zum Geburtstag!"
- **lesson 4, tip respelling:** English readers may read 'GES-tern' with a soft g, as in 'gesture'.
  Fix: GHES-tern var es zair HICE
