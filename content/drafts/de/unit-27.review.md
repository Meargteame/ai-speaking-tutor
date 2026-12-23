# Unit 27: review notes

Read these before applying `content/drafts/de/unit-27.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is correct and natural throughout, and the guide's grammar notes are accurate. The main problem is answer checking: checkpoint turn 2 rejects the obvious reply “Ins Café”, and lesson 4 rejects “Meine Stadt ist …”. After those keys and patterns are fixed, the unit is ready for a speaker's final read.

### Errors
- **checkpoint, turn 2, keys:** The short, natural answer “Ins Café.” or “Ins Kino.” is rejected, because no key matches the place names. Pip asks a direct either/or question, so naming the place is the most likely reply.
  Fix: keys: ["lieber","als","wie","liebsten","besser","cafe","kino"]
- **lesson 4, ask, accept:** “Meine Stadt ist klein” or “Meine Stadt ist schön” is rejected. The patterns cover “sie ist _” and “es ist _”, but not “meine stadt ist _”, which is the most natural full-sentence answer.
  Fix: Add "meine stadt ist _" and "meine stadt ist nicht _" to accept.

### Suggestions
- **lesson 1, ask, accept:** Natural answers using taught phrases are rejected, for example “Ich mag Fußball” (taught: Ich mag Hunde) and “Ich spiele gern Fußball”.
  Fix: Add "mag" and "gern" to accept.
- **lesson 2, ask, accept:** “Ich mag Pizza”, “Ich esse gern Pizza” and “Ja, super!” are all natural replies, but none of them matches a pattern.
  Fix: Add "mag", "gern", "super" and "lecker" to accept.
- **lesson 5, ask, accept:** A bare “Gern!” is a natural reply to “Wollen wir…?”, but only "ja gern" is listed.
  Fix: Add "gern" to accept.
- **lesson 4, ask, reply:** “Schön!” sounds wrong if the learner just said their town is boring or ugly, and the accept patterns allow any adjective.
  Fix: reply: "Interessant! Die möchte ich mal sehen." / replyEn: "Interesting! I'd like to see it some time."
- **checkpoint, turn 1, you:** Pip asked “Hast du am Samstag Zeit?” and wants to see a new film. The model answer ignores the time question, and it judges a film the speaker hasn't seen yet. It would be more natural to give an opinion on the idea.
  Fix: you: "Ja, ich habe Zeit. Ich finde die Idee super." / hint: "Ich finde die Idee …"
- **checkpoint, turn 3, hint:** The hint “Ja, das …” points to “Ja, das stimmt”, but the model answer is “Da hast du recht.” This mismatch confuses nervous learners.
  Fix: hint: "Da hast du …" (or change the model answer to "Ja, das stimmt.")
