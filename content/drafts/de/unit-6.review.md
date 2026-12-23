# Unit 6: review notes

Read these before applying `content/drafts/de/unit-6.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Super! Bis dann!” uses words not taught: super

## Review
Almost ready. Fix the wrong 'verb is always second' rule in the guide, the lesson 5 reply that contradicts a 'no' answer, and the checkpoint goodbye keys that reject 'Auf Wiedersehen'. The remaining items are small naturalness and answer-coverage improvements.

### Errors
- **guide, note 1 (Time first, then the verb), text:** It says the verb is 'always' the second piece. That is wrong for the yes/no questions in this same unit, where the verb comes first: 'Hast du Zeit?', 'Wollen wir ins Kino gehen?'
  Fix: In a German statement, the verb is always the second piece.
- **lesson 5 (Plans review), ask reply:** Accept includes 'no' answers ('nein', 'ich kann nicht', 'ich habe keine Zeit'). A learner who says no still gets 'Toll! Dann gehen wir ins Kino.' ('Great! Then let's go to the movies.'), which contradicts their answer.
  Fix: reply: "Alles klar!" / replyEn: "All right!"
- **checkpoint, turn 4 keys:** 'Auf Wiedersehen' and 'Ciao' are correct goodbyes, and 'Auf Wiedersehen' was taught. Both are rejected, but the task is only 'You said goodbye in German'.
  Fix: keys: ["bis","tschuss","dann","wiedersehen","ciao"]

### Suggestions
- **lesson 4 (Making a plan), ask reply:** 'wo treffen wir uns' is accepted, but Pip then answers 'Super! Bis dann!' without saying where to meet, so the exchange doesn't fit.
  Fix: reply: "Super!" / replyEn: "Great!"
- **lesson 1 (Days), ask reply:** 'Danke! Sehr gut.' sounds like a teacher grading the answer, not a person who really asked the day.
  Fix: reply: "Danke!" / replyEn: "Thanks!"
- **lesson 3, phrase 1:** 'Hast du Zeit?' is translated 'Do you have time?', but 'Hast du morgen Zeit?' is translated 'Are you free tomorrow?' The same phrase gets two different meanings.
  Fix: en: "Are you free?"
- **checkpoint, turn 2 keys:** A short answer with only a number, like 'Sieben?' or 'Neunzehn', is a natural reply to 'um wie viel Uhr?' but contains none of the keys, so it is rejected.
  Fix: Add the number words: "eins","zwei","drei","vier","funf","sechs","sieben","acht","neun","zehn","elf","zwolf","zwanzig"
- **lesson 4, tip:** The respelling 'OONS' makes an English speaker say a long 'oo' as in 'moon'. That goes against the tip's own point that the u is short, as in 'book'.
  Fix: The u in “uns” is short, like the u in “put”: UNS (rhymes with “puns” said with the u of “put”).
