# Unit 12: review notes

Read these before applying `content/drafts/it/unit-12.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Italian phrases, guide and pronunciation tips are accurate and natural. One real answer-matching bug needs fixing: “All'una” is rejected in the checkpoint. Several fixed replies also don't fit all the accepted answers. After these fixes, the unit is ready for a speaker's final read.

### Errors
- **checkpoint, turn 4 (keys):** “All'una” becomes “all una”. The key “l una” needs “l” as a separate word, so it never matches and a correct time is marked wrong.
  Fix: Change keys to ["alle","all una","l una"]
- **lesson 4, ask reply:** The reply “Perfetto! A sabato!” is fixed, but the accepted answers include refusals (“mi dispiace non posso”, “un altra volta”, “sabato lavoro”). Replying “See you Saturday!” to a refusal makes no sense.
  Fix: Change the reply to “Va bene!” / replyEn “OK!”, or remove the refusal patterns from accept and from the tip.

### Suggestions
- **lesson 5, ask accept:** “volentieri” is accepted as an answer to “Ti piace il cinema?”. That does not answer the question: the learner is being invited only in the reply that comes after.
  Fix: Remove "volentieri" from accept.
- **lesson 5, ask reply:** The reply “Vuoi venire?” also follows “No, non mi piace”. Inviting someone to the movies right after they say they don't like movies is unnatural.
  Fix: Use a neutral reply such as “Ah, ok!” / “Oh, OK!”, or accept only positive answers.
- **lesson 2, ask reply:** “Va bene!” (that's fine / agreed) is an odd reaction to someone saying whether they like soccer.
  Fix: Change reply to “Ah, bene!” / replyEn “Oh, good!”
- **lesson 3, ask accept:** alsoRight treats “bici” as correct, but no accept pattern contains it, so “Vado in bici” is marked wrong.
  Fix: Add "vado in bici" and "nel tempo libero vado in bici" to accept.
- **lesson 2, ask accept:** “sono d accordo” is accepted as an answer to “E a te?”, but “I agree” does not answer “And you?” about liking soccer. The lesson also teaches it as a reply in this context.
  Fix: Remove "sono d accordo" from accept.
- **lesson 5, ask accept:** “anche a me” answers a statement, not the question “Ti piace il cinema?”. It accepts an unnatural reply.
  Fix: Remove "anche a me" from accept.
