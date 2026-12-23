# Unit 9: review notes

Read these before applying `content/drafts/de/unit-9.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Hallo, Maya. Ich bin Ingenieurin.” uses words not taught: maya

## Review
The language is mostly accurate and natural. The checkpoint, however, hard-codes the model answers (Siemens, the email) in Maya's lines, and two ask replies or patterns reject or contradict correct answers. Fix those errors, then the unit is ready for a speaker's final read.

### Errors
- **Checkpoint, turn 3 (waiter line):** Maya's line assumes the learner said Siemens (“Ah, bei Siemens! … Sie arbeitet auch bei Siemens”). A learner who correctly says “Ich arbeite in einem Büro” or names another company gets a reply that does not fit their answer.
  Fix: Ah, interessant! Ich suche Anna. Wie ist Annas Telefonnummer? / en: Ah, interesting! I'm looking for Anna. What's Anna's phone number?
- **Checkpoint, closing:** The closing repeats the model email (“Anna at web Punkt de”). Any learner who gives a different, correct address hears Maya repeat an address they never said.
  Fix: Super, vielen Dank! Tschüss! / en: Great, thank you very much! Bye!
- **Lesson 4, ask reply:** “Und am Wochenende hast du Zeit!” contradicts valid accepted answers such as “Ich arbeite am Samstag” or “am Wochenende”.
  Fix: reply: "Ah, gut! Danke." / replyEn: "Ah, good! Thanks."
- **Lesson 2, ask accept:** The question ends “Oder studierst du?”. Natural correct answers are “Ja, ich studiere.” and “Ich bin Student/Studentin”, but neither matches any pattern. “ich studiere _” needs a word after the verb, and there is no student pattern.
  Fix: Add "ich studiere", "ich bin student", "ich bin studentin", "student", "studentin"

### Suggestions
- **Lesson 4, ask accept:** “Ich arbeite von halb neun bis fünf” is rejected, because “von _ bis” allows only one word. “Ich arbeite von zu Hause” (taught in this lesson) is also rejected.
  Fix: Add "von _ _ bis _", "von _ bis _ _", "ich arbeite von zu hause"
- **Checkpoint, scene:** The tasks ask the learner to give Anna's phone number and email, but the scene never says what they are. Nervous A1 learners won't know what to say.
  Fix: Add to the scene: "Anna's number is 0172 345 and her email is anna@web.de."
- **Checkpoint, turns 1–2:** Maya is a stranger at a work event but uses du. This contradicts the unit's own guide (“To ask a stranger … say ‘Was sind Sie von Beruf?’”) and the course rule of formal register with strangers.
  Fix: Turn 1: "Guten Tag! Ich bin Maya. Was sind Sie von Beruf?". Turn 2: "Super! Und wo arbeiten Sie?". Or state in the scene that Maya is a young colleague who uses du.
- **Lesson 1, ask reply:** “Freut mich” (nice to meet you) as a reaction to hearing someone's job sounds odd.
  Fix: reply: "Super! Sehr interessant!" / replyEn: "Great! Very interesting!"
- **Unit example:** A teacher working in an office is an odd pairing for the headline example.
  Fix: Ich bin Ingenieurin. Ich arbeite in einem Büro.
- **Guide, note 'Numbers and emails':** “Germans usually say a phone number one digit at a time” overstates it. Saying numbers in pairs (e.g. dreiundzwanzig) is also very common.
  Fix: Change "usually" to "often" and add: "Some people say pairs, like 23 = dreiundzwanzig. Digit by digit is always fine."
