# Unit 26: review notes

Read these before applying `content/drafts/de/unit-26.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Oh! Hast du Fieber?” uses words not taught: oh

## Review
The German is correct and the material is well chosen. However, the stress on “geradeaus” is wrong in two places, and several accept lists and checkpoint keys reject natural answers (the -e command forms, “Geh früh ins Bett”, “Nimm die U-Bahn”). The checkpoint closing also only fits one answer. After these fixes it is ready for a speaker's final read.

### Errors
- **Lesson 5 tip and guide, sounds › Geradeaus:** The stress is wrong. In standard German, “geradeaus” is stressed on the last part (-aus), not the second. The respelling also puts both RAH and OWSS in capitals, which gives two stresses.
  Fix: Lesson 5 tip: “Geradeaus” has four parts, and “au” sounds like “ow” in “now”. The stress is at the end: guh-rah-deh-OWSS. Guide: Four parts, stress on the last one, and au sounds like “ow” in “now”: guh-rah-deh-OWSS.
- **Lesson 1, ask, accept:** A natural du answer like “Nimm die U-Bahn” or “Nimm den Bus” matches no pattern. It has no geradeaus/links/rechts, and the nimm patterns all need “strasse”. “Gehe bis zur Kreuzung” is also rejected, because “geh bis zur kreuzung” does not match “gehe”.
  Fix: Add: "nimm die _", "nimm den _", "u bahn", "ubahn", "gehe _", "biege _ ab", "kreuzung", "ampel"
- **Lesson 3, ask, accept:** Natural advice in the taught forms is rejected: “Geh früh ins Bett”, “Geh zum Arzt”, “Schlaf mehr”, “Trinke viel Wasser”, “Mache eine Pause”. Prefixes don't match, so “trink _” misses “trinke” and “schlafen” misses “schlaf”.
  Fix: Add: "geh _", "gehe _", "schlaf mehr", "schlaf _", "trinke _", "mach _", "mache _", "arzt", "bett"
- **Lesson 5, ask, accept:** These natural answers are rejected: “Geh früh ins Bett”, “Mach mehr Sport”, “Mache eine Pause”, “Trinke viel Wasser”, “Schlaf mehr”.
  Fix: Add: "geh _", "gehe _", "mach _", "mache _", "trinke _", "schlaf _", "pause"
- **Lesson 4, ask, accept:** alsoRight allows “Mache”/“Koche”, but the accept patterns don't. “Mache den Herd an” and “Koche die Nudeln zehn Minuten” match nothing, because “mach _ herd an” and “koch _ nudeln” don't match the -e forms. A natural first step, “Koch Wasser”, is also rejected.
  Fix: Add: "mache _ herd an", "herd an", "koche _ nudeln", "koch wasser", "koche wasser", "wasser", "ruhre alles gut um", "schneid die zwiebel"
- **Checkpoint, turn 4 keys:** “Geh früh ins Bett” and “Schlaf mehr” are natural du-command advice, but they contain no key, so the advice task fails.
  Fix: Add keys: "geh", "gehe", "bett", "schlaf", "sport"
- **Checkpoint, closing:** “Heute gehe ich früh ins Bett” only fits sleep advice. If the learner says “Trink viel Wasser” or “Du solltest zum Arzt gehen”, the closing doesn't follow.
  Fix: Gute Idee, das mache ich! Danke, tschüss!  /  Good idea, I'll do that! Thanks, bye!

### Suggestions
- **Lesson 4, ask, reply:** The reply “Und dann koche ich die Nudeln zehn Minuten” doesn't fit if the learner's answer was itself “Koch die Nudeln zehn Minuten”. The hint and accept list allow that answer.
  Fix: Okay, danke! Das mache ich.
- **Checkpoint, turn 3 → turn 4:** Sunny's line “Nein, kein Fieber” only fits the model question. If the learner asks “Hast du Kopfschmerzen?” or “Bist du krank?”, the reply is odd.
  Fix: Turn 4 waiter: "Nein, nein. Aber ich bin immer so müde. Was soll ich tun?" / en: "No, no. But I'm always so tired. What should I do?"
- **Checkpoint, turn 1:** Sunny is your friend, so opening with “Entschuldigung” sounds odd. It's what you say to a stranger.
  Fix: Hallo! Du, wie komme ich zum Bahnhof?  /  Hi! Hey, how do I get to the station?
- **Checkpoint, tasks › ask:** The label “Find out what she needs” doesn't match the scene (“find out how she feels”) or the model question “Hast du Fieber?”.
  Fix: label: "Ask how she feels"
- **Guide, note “Two-part verbs in commands”:** The note says the verb goes first in a command, but the third example starts with “Bitte”. This could confuse learners.
  Fix: Change the example to "Füllen Sie bitte das Formular aus", or add to the text: "(bitte can come before it)".
- **Lesson 3, phrase 5 and guide example:** The English “do more sports” is unnatural.
  Fix: You should exercise more (polite)
