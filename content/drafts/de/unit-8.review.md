# Unit 8: review notes

Read these before applying `content/drafts/de/unit-8.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is not ready for a final read. 'Darf ich vorstellen?' is mistranslated, and the guide misstates when ein becomes einen. Learners haven't been taught the numbers they need to say adult ages, and several accept lists and checkpoint keys reject correct answers (bare ages, 'Das ist Lena', 'drei Geschwister'). Once these are fixed, the rest needs only light polish.

### Errors
- **Lesson 4, phrase 3 (Darf ich vorstellen?):** Wrong translation. 'Darf ich vorstellen?' means 'May I introduce (someone to you)?'. The speaker introduces a third person; they do not introduce 'you'.
  Fix: en: "May I introduce…? / Let me introduce someone"
- **Lesson 4, speak (Darf ich vorstellen?):** This repeats the same wrong translation as phrase 3.
  Fix: en: "May I introduce…? / Let me introduce someone"
- **Checkpoint, turn 4 keys:** 'Das ist Lena.' and 'Momo, das ist Lena.' (the pattern taught as 'Jan, das ist Lena') are correct introductions, but no key appears in them, so they are rejected.
  Fix: Add the key "das ist" to keys: ["freund","freundin","freunde","vorstellen","das ist"]
- **Checkpoint, turn 2 keys:** A bare age is marked wrong, for example 'Fünfundzwanzig.', '25' or 'Vierzig.'. Lesson 2 tells learners that just the number is fine. Prefixes don't match, so 'zwanzig' does not match 'fünfundzwanzig'.
  Fix: Add number words and digits for adult ages (e.g. 18–99: "achtzehn", "einundzwanzig" … "vierzig", "fünfzig", "sechzig" …, "18" … "99"), or a numeric wildcard if the engine supports one.
- **Lesson 2 / guide (level):** Learners must say their own age, but the only numbers taught so far are 2–5, 7, 8, 10, 12, 20, 30 and 50. Adults can't say ages like 27, 34 or 41 with taught material.
  Fix: Add a guide note and a phrase on tens and compound numbers. Note: "vierzig, fünfzig, sechzig… For 21–99, say the ones first: einundzwanzig (one-and-twenty) = 21, vierunddreißig = 34." Phrase: {"es":"Ich bin einunddreißig","en":"I'm thirty-one"}
- **Lesson 5 (review), ask accept:** 'Ich habe drei Geschwister' or 'Ja, ich habe zwei Geschwister' is rejected. The only Geschwister pattern is 'keine geschwister', and no other pattern appears in the answer.
  Fix: Add "_ geschwister" to the accept list.
- **Guide, note 3 (Ich habe einen Bruder):** The note says ein becomes einen 'after haben', but its own example is möchte ('Ich möchte einen Kaffee'). The change happens for the thing you have, want or take, not only after haben.
  Fix: "When a der word is the thing you have, want or take (after haben, möchte, nehmen), ein changes to einen: der Bruder, so “Ich habe einen Bruder”. You saw this at the café: “Ich möchte einen Kaffee.”"

### Suggestions
- **Lesson 2, ask accept:** The pattern "_" alone matches any answer with one or more words, so anything at all is accepted, including wrong forms like 'Ich habe dreißig Jahre', which the guide forbids.
  Fix: Remove "_" and list number words and digits instead (as for checkpoint turn 2).
- **Checkpoint, turn 4 hint:** The hint gives the male form but the model answer uses 'meine Freundin Lena', and the closing greets Lena.
  Fix: hint: "Das ist meine Freundin …"
- **Checkpoint, turn 3 waiter line:** 'Ich bin auch dreißig' only fits if the learner said thirty. Learners will give their real ages.
  Fix: "Ich bin dreißig. Hast du Kinder?" (en: "I'm thirty. Do you have children?")
- **Lesson 1, ask reply:** 'Schön!' sounds odd after the accepted answers 'Nein' or 'Keine Geschwister'.
  Fix: reply: "Aha! Ich habe eine Schwester." replyEn: "I see! I have a sister."
- **Lesson 2, ask reply:** 'Sehr gut!' sounds like a teacher grading the learner, not a natural reaction to someone's age.
  Fix: reply: "Aha! Ich bin dreißig." replyEn: "I see! I'm thirty."
- **Lesson 4, phrases 1–2 / guide:** 'mein Freund' and 'meine Freundin' usually mean 'my boyfriend' and 'my girlfriend'. Learners could easily give the wrong impression at a party.
  Fix: Add a guide note: "Careful: “mein Freund / meine Freundin” often means boyfriend / girlfriend. For just a friend, Germans often say “ein Freund von mir” / “eine Freundin von mir”."
- **Lesson 3, phrase 6:** Mann and Frau also mean 'man' and 'woman'. Glossing them only as husband and wife can confuse learners later.
  Fix: en: "The man / husband, the woman / wife, the child"
- **twins:** The du/Sie pair 'Hast du Kinder?' / 'Haben Sie Kinder?' is taught but not listed as twins.
  Fix: Add ["Hast du Kinder?","Haben Sie Kinder?"]
