# Unit 11: review notes

Read these before applying `content/drafts/it/unit-11.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Italian in this unit is correct and natural, and the pronunciation tips are accurate. Most issues are small fits between replies and the learner's possible answers, plus one guide note that will lead learners to say “ho andato”. After these small fixes, the unit is ready for a speaker's final read.

### Errors
None.

### Suggestions
- **Checkpoint, turn 2 (Maya's line):** Maya always answers “Presto!”, but the learner may have said “Mi alzo alle nove” or “alle dieci”. Then “Presto!” is a wrong reply.
  Fix: Ah, bene! E poi, che cosa fai?
- **Checkpoint, turn 2 (keys vs doneWhen):** doneWhen says “You named two things, with prima and poi”, but a single key like “doccia” or “esco” completes the task. The task text and the check do not agree.
  Fix: Change doneWhen to “You said what you do in the morning (try “prima” and “poi”)”.
- **Guide, note “First past: ho + a past word”:** The rule says to use “ho” plus a past word, with no limit. Learners will build “ho andato” or “ho tornato a casa”, which are wrong. The accept pattern “ho _” in lesson 4 will also mark these as correct.
  Fix: Add: “Not every verb uses ho. Verbs like andare (to go) and tornare (to come back) use sono, for example “sono andato/andata”. You will learn these later.”
- **Lesson 3, ask reply:** “Ah, molto tranquillo!” does not fit answers like “Vado al bar” or “Studio italiano”. Also, “tranquillo” means quiet or calm, not “relaxing”.
  Fix: reply: “Ah, che bello!” / replyEn: “Oh, how nice!”
- **Lesson 3, ask accept:** “Vado a casa” is a natural answer, and alsoRight already lists “vado” for this phrase. But no accept pattern matches it.
  Fix: Add “vado a casa” to accept.
- **Lesson 4, ask reply:** “Che bello!” sounds odd if the learner answers “Ho lavorato”, which is the model phrase and the hint path.
  Fix: reply: “Ah, bene! Io ho cucinato.” / replyEn: “Oh, good! I cooked.”
- **Unit canDo:** The canDo leaves out the past (“what you did yesterday”), but this is in the goal, in lesson 4 and in a checkpoint task.
  Fix: I can talk about my daily routine, say how often, and say what I did yesterday
- **alsoRight, “Guardo la TV”:** “tv” is already a word in the phrase itself, so it does nothing in alsoRight.
  Fix: Keep only ["televisione"].
