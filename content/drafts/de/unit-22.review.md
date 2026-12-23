# Unit 22: review notes

Read these before applying `content/drafts/de/unit-22.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German phrases are correct and natural. Several accept lists and checkpoint keys would reject natural answers (with family members, 'Ich war in …', 'um zehn'), and the Angekommen sound tip is wrong. After these fixes, the unit is ready for a speaker's final read.

### Errors
- **guide, sounds, Angekommen:** Angekommen has no 'ng' sound. The n ends the prefix 'an' and the g starts '-ge-', so it is a hard g. 'Keep the ng soft, as in singer' tells learners to say it wrong.
  Fix: Stress the first part, an: AHN-geh-kom-men. Say the n and then a hard g, as in 'an' + 'get'.
- **checkpoint, turn 3 keys:** Natural answers like 'Nein, mit meiner Frau', 'Mit meinem Mann', 'Mit meiner Familie' or 'Mit meinen Eltern' contain no key and would be marked wrong. Frau, Mann, Eltern, Schwester and Bruder are all taught.
  Fix: keys: ["allein","freunden","freund","freundin","ja","nein","mit","frau","mann","familie","eltern","schwester","bruder"]
- **checkpoint, turn 1 keys:** 'Ich war in Berlin' is a natural answer but has no key, so it is rejected.
  Fix: Add "war" to keys: ["nach","ins","stadt","kino","park","hause","gefahren","geflogen","gegangen","war"]
- **lesson 3, ask accept:** 'Ich bin um zehn zurückgekommen' and 'Letzten Sonntag' match no pattern ('ich bin _ zuruckgekommen' allows one word only), so they are rejected.
  Fix: Add "um _" and "letzten _".
- **lesson 1, ask accept:** 'Ich war zu Hause', 'Ich war in Hamburg' and 'Ich war bei meiner Oma' are natural answers to 'Wo warst du?' (some taught in Unit 21), but all are rejected.
  Fix: Add "zu hause", "ich war in _", "bei _".
- **lessons 4 and 5, ask accept:** 'Ich war in Spanien' / 'Ich war in Berlin' are natural answers but are rejected.
  Fix: Add "ich war in _" to both lists.

### Suggestions
- **checkpoint, task 'where' and turn 1 keys:** doneWhen and the 'geblieben' key allow 'I stayed home'. But the scene is about a trip, and the next line 'Und wie bist du gefahren?' makes no sense after staying home.
  Fix: doneWhen: "You named a place"; remove "geblieben" from turn 1 keys.
- **checkpoint, turn 2:** 'Wie bist du gefahren?' is odd if the learner flew. The note even suggests 'Ich bin nach Wien geflogen'.
  Fix: Toll! Und wie bist du gereist?
- **checkpoint, turn 4 keys:** 'Letzten Dienstag', 'Letzten Mittwoch', 'Letzten Donnerstag' and 'Letztes Wochenende' contain no key and are rejected.
  Fix: Add "dienstag","mittwoch","donnerstag","wochenende" to keys.
- **lesson 3, ask accept:** 'ich bin zu hause geblieben' contradicts the question's premise ('Du warst in Hamburg'), and the reply 'Und wie war es?' doesn't fit it.
  Fix: Remove "ich bin zu hause geblieben".
- **lesson 1, ask q:** 'Wo warst du am Samstag?' asks where you were, but the lesson practices where you went.
  Fix: q: "Wohin bist du am Samstag gegangen?", en: "Where did you go on Saturday?"
- **lessons 4 and 5, ask reply:** 'zu hause' / 'ich bin zu hause geblieben' are accepted, but the replies 'Da möchte ich auch hin' and 'Das klingt super' don't fit staying home.
  Fix: Remove "zu hause" and "ich bin zu hause geblieben" from both accept lists, or use a neutral reply such as "Ach so! Und wie war es?"
- **lesson 2, ask accept:** 'Ich arbeite heute zu Hause' is rejected. Only 'von zu hause' is listed.
  Fix: Add "zu hause".
- **lesson 1, phrase 2:** 'We drove' is too narrow. Fahren covers bus, train and bike (the guide says so), and 'Er ist nach Hamburg gefahren' is translated 'went'.
  Fix: en: "We went into town" (also in guide note 1 example).
- **guide, note 2:** 'Use gehen for walking' clashes with 'Ich bin ins Kino gegangen', which is used whatever the transport.
  Fix: Use gehen for walking and for going out (ins Kino gehen), and fahren for any car, bus, train or bike.
- **guide, note 3:** Only 'mit dem' is taught, but the accepts allow 'mit der', and U-Bahn is already known.
  Fix: Add: "With die words it is mit der: mit der U-Bahn."
- **lesson 3, tip:** 'ie is always a long ee' overclaims.
  Fix: "ie" is usually a long ee sound: ge-BLEE-ben.
- **unit title:** '(level A2)' contradicts the A1 course.
  Fix: Where did you go?
