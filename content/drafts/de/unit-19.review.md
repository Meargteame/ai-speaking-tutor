# Unit 19: review notes

Read these before applying `content/drafts/de/unit-19.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is mostly accurate and natural, but it is not ready yet. Several accept patterns and keys reject correct answers ("schon mal", "gesehen", "gegessen"). The lesson 2 reply and the checkpoint hint conflict with "Ich auch nicht", and the guide's word-order rule contradicts its own example. Once these are fixed, it can go to a speaker for a final read.

### Errors
- **Lesson 2, ask reply:** The accept list allows yes answers such as "Ja, ich habe schon gegessen", but the reply "Ich auch nicht" (Me neither) only fits a no answer.
  Fix: reply: "Ich habe noch nicht gegessen. Ich habe Hunger!" / replyEn: "I haven't eaten yet. I'm hungry!"
- **Lesson 3, ask accept:** The most natural answer to "Hast du schon mal Sushi probiert?" is "Ich habe schon mal Sushi probiert" (without ja). The extra word "mal" breaks every pattern, so this answer is rejected. "Ich habe Sushi gegessen" is also rejected.
  Fix: Add "ich habe schon mal sushi probiert", "ich habe schon mal sushi gegessen", "schon mal" and "sushi gegessen" (or "sushi probiert").
- **Lesson 5, ask accept:** Correct answers using the participles taught in this unit are rejected. Examples: "Ich habe einen Film gesehen" and "Ich habe Pizza gegessen". No pattern contains a bare "gesehen", and "gegessen" appears only after "schon".
  Fix: Add "_ gesehen" and "_ gegessen".
- **Checkpoint, turn 1 keys:** A correct answer such as "Ich habe Pizza gegessen" or "Ich habe einen Film gesehen" contains no key, so it is marked wrong.
  Fix: keys: ["gemacht","gekauft","getrunken","gearbeitet","sport","gegessen","gesehen","gefunden"]
- **Checkpoint, turn 2 hint:** The hint suggests the yes answer, "Ja, ich habe schon gegessen". The next line, "Ich auch nicht", only fits a no answer, so a learner who follows the hint gets a reply that doesn't make sense.
  Fix: hint: "Nein, ich habe noch nicht …"
- **Guide, note 3 text:** The note says schon, noch nicht and noch nie come "after haben, before the rest of the sentence". The note's own example, "Hast du den Film schon gesehen?", puts schon after the object, so the rule is wrong.
  Fix: They go in the middle of the sentence: after haben, often after a short word like den Film, and always before the participle at the end.

### Suggestions
- **Unit title:** The title says "(level A2)", but this is an A1 course. The label contradicts the course level and may worry nervous learners.
  Fix: What have you done?
- **Lesson 5, ask reply:** "Wie schön!" is an odd reaction if the learner says "Ich habe viel gearbeitet" or "Ich habe Kaffee getrunken", which the patterns accept.
  Fix: reply: "Aha! Erzähl mal mehr." / replyEn: "I see! Tell me more."
- **Checkpoint, turn 3 waiter:** "Ich auch nicht" only fits a no answer, but the keys also accept "ja" and "schon".
  Fix: "Ach so. Hast du schon das Neueste gehört? Ich habe eine neue Wohnung gefunden!" / en: "I see. Have you heard the latest? I found a new apartment!"
- **Lesson 4, phrase 1 vs ask/checkpoint en:** The same German sentence is translated two ways: "Have you heard the latest yet?" and "Have you heard the latest?"
  Fix: Use "Have you heard the latest?" everywhere.
- **Lesson 1, phrase 6:** In "Sport machen", der Sport means exercise. "The sport" misleads learners about what the word means here.
  Fix: en: "Exercise/sport, the roll, the rolls"
- **Guide, sounds words:** "Gemacht", "Gefrühstückt" and "Freue" are capitalized, but they are not nouns. In German, capital letters signal nouns, so this misleads the learner.
  Fix: gemacht / gefrühstückt / freue
