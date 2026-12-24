# Unit 6: review notes

Read these before applying `content/drafts/en/unit-6.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- lessons.2.phrases.3.en: “the lift” is British English; use “lift (elevator)” or “elevator”
- lessons.2.speak.en: “the lift” is British English; use “lift (elevator)” or “elevator”
- “is there a view” is translated 2 ways: “Asking if you can see something nice from the room”, “Asking if you can see something nice”
- “could you send someone” is translated 2 ways: “Politely asking for a person to come and help”, “Politely asking for help”
- checkpoint answer “Sure. Here is my passport.” uses words not taught: sure
- checkpoint answer “Not really. There's no hot water. Could you send someone?” uses words not taught: really

## Review
The unit is nearly ready. There are two real errors to fix: the "fifth floor = five levels up" gloss contradicts US floor numbering, and the gloss uses the British word "lift". The rest are smaller fixes: over-permissive accept patterns, a few untaught words in model answers, and minor reply mismatches.

### Errors
- **lesson 3, phrase 2 (en gloss):** The gloss says the fifth floor is "five levels up". In the US, the first floor is at street level, so the fifth floor is four levels up. This contradicts the guide's own regional note about the first floor.
  Fix: Your room is on floor number five
- **lesson 3, phrase 4 and speak (en gloss):** "Lift" is British. The course teaches US English, and the guide itself says Americans always say "elevator".
  Fix: Asking where the machine that takes you up and down is

### Suggestions
- **lesson 1, ask, accept:** The bare "_" pattern matches any single word anywhere, so every answer is accepted, even "coffee" or "no". The other patterns become pointless.
  Fix: Remove "_" and "_ _" and keep the "it s under _", "under _", "my name is _" and "i m _" patterns. A bare last name would then be rejected; if you want to accept it, keep only "_ _" or accept that trade-off knowingly.
- **lesson 2, ask, accept:** The bare "_" pattern accepts any answer at all, for example "breakfast".
  Fix: Replace "_" with "one", "two", "three", "four", "five" and "_ night".
- **lesson 3, ask, reply:** "No", "no thanks" and "no thank you" are accepted, but the reply "Sure! It's all on this card" sounds like an answer to a question, so it is odd after "No, thanks".
  Fix: Okay! It's all on this card. Have a nice stay!
- **lesson 4, ask, reply:** The accepted answers include "Can I have another towel?", but "I can send someone now" fits a towel request less well.
  Fix: I'm sorry! Someone is coming now.
- **checkpoint, turn 2, you:** "Sure" has not been taught. Learners know "Here you are".
  Fix: Here you are. Here is my passport.
- **checkpoint, turn 4, you:** "Not really" has not been taught, so the learner can't produce it.
  Fix: No. There's no hot water. Could you send someone?
- **guide, regional, air conditioning row:** The note says Americans say "the A/C" in everyday speech, but the unit drills "The air conditioning doesn't work". This may make learners think the taught phrase is wrong.
  Fix: Note: Americans say both “the air conditioning” and “the A/C” (ay-see): “The A/C doesn't work.”
