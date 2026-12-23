# Unit 12: review notes

Read these before applying `content/drafts/de/unit-12.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is correct and natural, the dative explanations are accurate, and the pronunciation respellings are sound. The main fix is the checkpoint keys, which reject the short answer 'hier' that lesson 5 accepts. After that and the small accept and translation tweaks, the unit is ready for a speaker's final read.

### Errors
- **Checkpoint, turns 1, 2 and 4 (keys):** Lesson 5 accepts 'hier', but the checkpoint keys do not include it. A learner who answers 'Hier!' or 'Es ist hier' about the phone, bag or book would be marked wrong.
  Fix: Add "hier" to keys in turns 1, 2 and 4, e.g. ["auf","in","im","neben","am","an","da","hier"]

### Suggestions
- **Lesson 2, phrase 2 (also review lesson phrase 4 and lesson 2 speak):** 'The picture hangs on the wall' sounds stiff in everyday English. A natural speaker says 'is on the wall' or 'is hanging on the wall'.
  Fix: The picture is hanging on the wall
- **alsoRight:** 'ist' is listed as also right for the other steht sentences, but not for 'Das Bild hängt an der Wand'. 'Das Bild ist an der Wand' is also correct, so 'ist' could be offered as a wrong choice.
  Fix: Add {"phrase":"Das Bild hängt an der Wand","words":["ist"]}
- **Lessons 1, 2 and 3, ask accept:** Short natural answers like 'Hier!', 'Er ist hier' or 'Es ist da' are rejected. The 'er ist _ _' and 'es ist _ _' patterns need two words, and 'hier' is only accepted in lesson 5.
  Fix: Add "hier" to the accept lists of lessons 1, 2 and 3 (and "da" in lessons 1 and 2)
- **Lesson 4, ask reply:** 'Bis dann! / See you then!' suggests a meeting time was agreed, but no meeting was mentioned. 'See you then' is slightly odd here.
  Fix: Keep 'Ah, super! Bis dann!' but change replyEn to "Oh, great! See you!"
