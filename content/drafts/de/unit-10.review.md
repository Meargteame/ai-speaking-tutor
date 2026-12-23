# Unit 10: review notes

Read these before applying `content/drafts/de/unit-10.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is mostly accurate and natural German of Germany, with sound grammar notes and pronunciation tips. One real error must be fixed first: checkpoint turn 4 answers “Ja” to “Is he tired?” with a different mood. Several replies also assume the learner gave one specific answer. Once those are fixed, it is ready for a speaker's final read.

### Errors
- **checkpoint, turn 4:** Sunny asks “Ist er müde?” and the model answer says “Ja” but then gives a different feeling (gestresst). A “yes” to “Is he tired?” should say he is tired. The closing line (“then he'd like a coffee”) also fits tiredness best.
  Fix: Change “you” to: “Ja, er ist ein bisschen müde.”

### Suggestions
- **checkpoint, turn 4 note + closing:** The note suggests “Er ist glücklich”, but the closing “Oh, dann möchte er einen Kaffee!” only makes sense after tired or stressed. It does not fit happy, sad or warm, which the keys also accept.
  Fix: Change the closing to: “Ah, da ist er! Hallo, Jan!” (en: “Ah, there he is! Hello, Jan!”), or change the note to “Or “Er ist gestresst” if he is stressed.”
- **lesson 3, ask reply:** “Ich auch.” assumes the learner said they are tired. The accept list also allows glücklich, traurig, mir ist warm and gut danke, so the reply often contradicts the learner.
  Fix: Change reply to “Ich bin ein bisschen müde. Ich möchte einen Kaffee!” with replyEn “I'm a little tired. I'd like a coffee!”
- **lesson 3, ask accept:** A natural short “Nein” is rejected. Answers like “Nein, ich bin nicht gestresst” or “Ich bin sehr glücklich” only pass if they contain an exact listed pattern.
  Fix: Add “nein”, “ich bin _”, “ich bin sehr _” and “ich bin nicht _” to accept.
- **lesson 2, ask reply:** “Ich bin auch lustig” assumes the learner said lustig. If they said “Ich bin ein bisschen schüchtern” or “ruhig”, the word “auch” is wrong.
  Fix: Change reply to “Super! Ich bin ziemlich ruhig.” with replyEn “Great! I'm pretty quiet.”
- **lesson 4, ask reply:** “Meine Chefin ist auch sehr nett” assumes the learner's boss is nice. It mismatches answers like “Er ist ein bisschen schüchtern”.
  Fix: Change reply to “Aha! Meine Chefin ist sehr nett.” with replyEn “I see! My boss is very nice.”
- **lesson 4, tip:** The respelling “vee ZEET air OWSS” puts main stress on “sieht”. In “Wie sieht er aus?” the main stress falls on the separable “aus”, so this misleads the learner.
  Fix: Use “vee zeet air OWSS” and add: “Stress the last word, aus.”
