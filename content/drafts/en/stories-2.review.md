# Unit 2 stories: review notes

Read these before applying `content/drafts/en/stories-2.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The English is correct and natural, every answer index matches the text, and story 2 is clearly longer and richer than story 1. The remaining points are polish: replies to "Have a nice day!", a missing price step in story 2, one fragment answer, and the British "notes" in the glossary. The stories are ready for a final read once those small fixes are made.

### Errors
None.

### Suggestions
- **story 1, last line:** The story ends on Sam's "Have a nice day!" and Emma never answers. The taught reply "Thanks, you too" is a natural close and is not used.
  Fix: Add a final line: {"who":"Emma","es":"Thanks, you too.","en":"She thanks him and wishes him a nice day too."}
- **story 1, question 3:** "How much is it?" copies the story line, but outside the dialogue "it" has no clear referent.
  Fix: How much does Emma pay?
- **story 1, question 2:** "Two coffees" is not a size, so it is a weak distractor for a size question.
  Fix: Change the options to ["Large","Small","Medium"] and keep answer 1.
- **story 2, line 7 (Sam):** "An egg sandwich or a cheese sandwich." is a bare fragment. It is not the most natural way to answer "What do you have?"
  Fix: We have an egg sandwich and a cheese sandwich. (Also add the glossary entry {"word":"we","meaning":"we, I and other people"}.)
- **story 2, lines 12–14:** Emma pays ("Here you are") without anyone saying the total. The payment step feels skipped.
  Fix: After "That's all, thanks." add an Emma line "How much is it?" and a Sam line "It's ten dollars." Then continue with "Can I pay in cash?"
- **story 2, last line:** As in story 1, Sam's "Have a nice day!" gets no reply, so the ending feels cut off.
  Fix: Add a final line: {"who":"Emma","es":"Thanks, you too.","en":"She thanks him and wishes him a nice day too."}
- **glossary, "cash":** "Notes" is British usage. American English says "bills".
  Fix: money in bills and coins
