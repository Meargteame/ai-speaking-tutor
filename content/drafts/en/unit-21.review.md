# Unit 21: review notes

Read these before applying `content/drafts/en/unit-21.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is close, but four things need fixing before a speaker's final read: the lesson 2 reply clashes with a “no” answer, checkpoint turn 3 rejects “I was very shy”, the closing doesn't answer the learner's question, and the guide misdescribes question word order. The remaining items are naturalness and answer-coverage polish.

### Errors
- **Lesson 2, ask, reply:** The reply starts “Me too!”, but the accept list includes “No”, “No, I didn't” and “No, I didn't use to”. After a no answer, “Me too!” makes no sense.
  Fix: Change reply to “Really? Kids don't play outside so much now.” and replyEn to “Reacts and says children play outside less today”.
- **Checkpoint, turn 3, keys:** “Yes, I was very shy” is a taught phrase and the twin of “I used to be shy”, but it matches none of the keys (used, use, now, didn't, did not), so it is marked wrong. “Yes, very different. I was very shy.” is also rejected.
  Fix: Add keys: "was", "shy", "different".
- **Checkpoint, closing:** The closing doesn't fit the model question “What did you use to do after school?” because reading every night is not an after-school activity. It also doesn't fit the note's alternative, “Did you use to play outside?”.
  Fix: “Oh, I used to ride my bike every day, and I played outside with my friends a lot!” with en “Says she rode her bike every day and played outside a lot as a child”.
- **Guide, note 1 (Was and were), last sentence:** “Questions put was or were first” is wrong for the example given: in “Where were you born?” the question word comes first, and was/were comes before the subject.
  Fix: “In questions, was or were goes before the subject: “Were you shy?”, “Where were you born?””

### Suggestions
- **Checkpoint, turn 2, keys:** Natural short answers like “Very beautiful” or “Very nice” match no key and are rejected.
  Fix: Add keys: "very", "nice", "beautiful", "noisy".
- **Lesson 5, ask, accept:** Answers with “now” at the end, such as “I live in Madrid now” or “I have two children now”, are rejected. Only “now” at the start is covered.
  Fix: Add patterns: "i _ _ now", "i _ _ _ now", "i m _ now", "i am _ now".
- **Lesson 3, ask, reply; checkpoint, turn 3:** “That sounds lovely” feels British. It also fits poorly if the learner describes a small or plain house.
  Fix: Lesson 3: “Oh, nice. Was it on a quiet street?” Checkpoint turn 3: “That sounds nice.”
- **Checkpoint, turn 3, waiter:** “And you? Are you different now?” is odd. “And you?” normally repeats the same question back, and Momo hasn't answered anything yet.
  Fix: “That sounds nice. What about you? Are you different now?”
- **Lesson 1, ask, reply:** “A big place or a small town” is unbalanced. It also repeats the question if the learner already said “a small town”.
  Fix: “Oh, nice! Was it a big city or a small town?”
- **Lesson 5, ask, reply:** “I love hearing that” only fits a positive change. Learners may describe a neutral or negative change, such as “I used to live in Lima”.
  Fix: “That's a big change! Interesting.” with replyEn “Says it's a big change and finds it interesting”.
- **Guide, regional, row 2 (A child):** This is not a regional difference: British speakers also say “kid” and Americans also say “child”. The latam column “A child (a kid)” is misleading.
  Fix: Remove this row and move the note into the sounds/notes section: “In everyday speech Americans often say “When I was a kid” instead of “When I was little”.”
