# Unit 1: review notes

Read these before applying `content/drafts/it/unit-1.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint.who: “traveller” is British English; use “traveled”, “traveling”
- checkpoint.scene: “traveller” is British English; use “traveled”, “traveling”
- checkpoint.tasks.0.doneWhen: “traveller” is British English; use “traveled”, “traveling”
- checkpoint.turns.0.note: “traveller” is British English; use “traveled”, “traveling”

## Review
The Italian is correct and natural, and the region is right. The main fix is the misleading “grazie” respelling, plus the arrivederci r tip that contradicts the double-consonant note. After tightening the over-permissive "_" accept patterns and the small checkpoint tweaks, it is ready for a speaker's final read.

### Errors
- **Lesson 4, tip:** “Grazie” is said as two syllables (GRAH-tsyeh), not three beats. “GRAHT-see-eh” teaches an English-style three-syllable “gra-tsee-eh” that sounds foreign.
  Fix: “Grazie” has two beats, and the z sounds like “ts”: GRAH-tsyeh. Hear it slowly, then try again.

### Suggestions
- **Lesson 1, tip:** “Arrivederci” has a double rr. The guide says double consonants are held longer. Telling learners to “tap the r” contradicts that.
  Fix: Roll the double rr a little longer, and say “ci” like “chee”: ah-rree-veh-DEHR-chee. Hear it slowly, then try again.
- **Lesson 2 ask, accept and Lesson 3 ask, accept:** A lone "_" matches any word anywhere, so every answer is accepted, even “Come stai?” or an English sentence. The other patterns become pointless.
  Fix: Remove "_" and "_ _" from both accept lists. In Lesson 3, keep "di _" and "di _ _" for short answers.
- **Checkpoint, who / turn 1 note:** “traveller” is the British spelling. The guide uses American “travelers”, so the unit is inconsistent.
  Fix: Use “traveler” in "who" and "A traveler your age says tu, so “Ciao” is perfect."; also use “a traveler” in the scene.
- **Checkpoint, turn 3 keys:** A short natural answer with just the city (e.g. “Londra.”) contains neither "di" nor "abito" and is marked wrong. Lesson 3 accepted bare city names.
  Fix: Add "sono" to keys and accept a bare city name; or at least keys: ["di","abito","sono"]
- **Checkpoint, closing:** Pip has just sat down next to you. Saying “A presto!” (leaving) right after answering is abrupt. It is more natural to answer and return the question.
  Fix: "waiter":"Molto bene, grazie! E tu?","en":"Very well, thanks! And you?"
- **Checkpoint, turn 1 keys:** The scene is in the evening, but "buongiorno" is accepted with no feedback.
  Fix: Keep "buongiorno" in keys but add a note: "In the evening, say “Buonasera”."
