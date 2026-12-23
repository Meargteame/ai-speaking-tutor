# Unit 23: review notes

Read these before applying `content/drafts/de/unit-23.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is correct and natural, and the guide's grammar notes are accurate. Several accept lists and checkpoint keys reject natural answers. The "nichts" answer also gets a mismatched "I'm sorry" reply. Fix the answer lists and that reply, then the unit is ready for a speaker's final read.

### Errors
- **Lesson 3, ask, accept:** Pip's reply is "Oh nein! Das tut mir leid." The answer "nichts" is accepted, but "I'm sorry" makes no sense after "Nothing went wrong."
  Fix: Remove "nichts" from accept, or give it its own reply. Do not leave it with "Oh nein! Das tut mir leid."
- **Checkpoint, turn 3, keys:** The key "nichts" accepts "Nichts". Pip then answers "Oh nein! Das tut mir leid.", which contradicts the learner's answer.
  Fix: Remove "nichts" from keys: ["geregnet","koffer","angekommen","verloren","verspatung","krank","leider"]
- **Lesson 3, ask, accept:** Natural answers like "Leider hat es jeden Tag geregnet" or "Es hat die ganze Woche geregnet" are rejected. Only "viel" can come between hat/es and geregnet.
  Fix: Add "hat es _ geregnet", "hat es _ _ geregnet", "es hat _ _ geregnet"
- **Lesson 3, ask, accept:** "Meine Tasche ist nicht angekommen" and "Leider ist mein Koffer nicht angekommen" are rejected.
  Fix: Add "ist nicht angekommen"
- **Lesson 2, ask, accept:** "Wir sind im Meer geschwommen" and "Ich bin viel geschwommen" are rejected, because the patterns need "sind/bin" right before "geschwommen". Answers with past forms the learner already knows are also rejected, such as "Wir haben Pizza gegessen" and "Ich habe lange geschlafen".
  Fix: Add "wir sind _ geschwommen", "ich bin _ geschwommen", "wir sind _ _ geschwommen", "ich bin _ _ geschwommen", "gegessen", "getrunken", "geschlafen", "gelesen", "gebucht"
- **Checkpoint, turn 2, keys:** "Did one thing in the Perfekt" rejects taught answers like "Wir haben viel gegessen", "Ich habe lange geschlafen" and "Ich habe ein Buch gelesen".
  Fix: Add keys "gegessen", "getrunken", "geschlafen", "gelesen", "gebucht", "gegangen"
- **Lesson 5, ask, accept:** Answers built from this unit's own phrases are rejected: "Es hat jeden Tag geregnet", "Leider ist der Koffer nicht angekommen", "Wir sind nach Spanien gefahren".
  Fix: Add "hat es _ geregnet", "es hat _ _ geregnet", "nicht angekommen", "wir sind nach _ gefahren", "ich bin nach _ gefahren"

### Suggestions
- **Lesson 1, ask, reply:** "Ich bin zu Hause geblieben" and "am Meer" are accepted, but the reply "Da war ich noch nie" (I've never been there) doesn't fit them.
  Fix: Change the reply to "Wie schön!" / "How nice!", or remove "ich bin zu hause geblieben" from accept.
- **Lesson 4, ask, accept / reply:** "es war _" also accepts "Es war schlecht", and Pip then says "Das freut mich!"
  Fix: Change the reply to something neutral, such as "Danke fürs Erzählen!" / "Thanks for telling me!", or keep it and accept the risk.
- **Lesson 3, phrase 5:** "Plötzlich war ich krank" sounds a little stiff. Germans would more often say it with "dann" in front.
  Fix: "Dann war ich plötzlich krank" / "Then suddenly I was sick" (update the accept list and guide example to match)
- **Guide, sounds, Plötzlich:** In "PLERTS-likh" the r tempts American and Brazilian learners to say an English r.
  Fix: Use "PLUHTS-likh (lips rounded, no r)"
