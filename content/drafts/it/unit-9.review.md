# Unit 9: review notes

Read these before applying `content/drafts/it/unit-9.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “e gentile” is translated 2 ways: “She is kind”, “He is kind / She is kind”

## Review
The Italian is correct and natural, and the grammar notes are sound. Fix the lesson 4 accept list, which lets in answers the fixed reply can't follow, and the missing "fame" key in the checkpoint. After those fixes and the small reply/closing tweaks, the unit is ready for a speaker's final read.

### Errors
- **lesson 4, ask (accept + reply):** The accept list includes "chi e", "chi e marco", "come sta" and "come sta marco". The fixed reply "È alto e molto simpatico!" only answers "Com'è?". After "Chi è?" or "Come sta Marco?" it makes no sense, and the tip itself asks for "Com'è?". The list also misses the common learner spelling "Come è?".
  Fix: Change accept to: ["com e","come e","com e marco","come e marco"]
- **checkpoint, turn 4 keys:** "Ho fame" is taught in lesson 3, so a learner may answer "Ha fame". The keys contain no form of fame, so this correct answer is rejected.
  Fix: Add "fame" to the keys: ["stanco","stanca","contento","contenta","bene","malato","malata","fame"]

### Suggestions
- **lesson 3, ask reply:** "Oh! Un caffè?" only fits a tired or unwell answer. Many accepted answers are positive ("Molto bene", "Sono contento"), and after those "Oh!" sounds odd.
  Fix: Change the reply to "Ah, capisco. Un caffè?" / replyEn "Ah, I see. A coffee?"
- **checkpoint, closing:** "Un caffè per lui" only follows from the model answer (stanco). After "Sta bene" or "È contento" it doesn't fit. "Va bene" also repeats turn 2.
  Fix: "Perfetto, grazie! A presto!" / en "Perfect, thanks! See you soon!"
- **checkpoint, turn 3 waiter:** Turn 1 already asked "com'è?" and meant looks. Now "E com'è?" asks about character, which may confuse the learner.
  Fix: "E com'è di carattere? È simpatico?" / en "And what is he like as a person? Is he nice?" (or drop "E com'è?" and keep just "È simpatico?")
- **guide, regional, row 2:** The note says both words are heard in both places, yet "ammalato" is listed only in the Ticino column. This contradicts the note.
  Fix: Put "È malato (also: ammalato)" in both columns, or drop the row.
- **alsoRight, "Com'è?" entry:** "Com'è?" contains neither "lei" nor "lui", so this entry does nothing. The phrase that does contain "lei" is "Chi è lei?".
  Fix: Change to {"phrase":"Chi è lei?","words":["lui"]}
