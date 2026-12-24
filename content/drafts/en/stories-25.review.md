# Unit 25 stories: review notes

Read these before applying `content/drafts/en/stories-25.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
Story 1 works, though its juice clue is weak. Story 2 has a real logic error: Tom tells Emma to add the pepper, but she hands it to him. Its tasting ending also comes right after 'cook it for ten minutes.' After these small line fixes, both stories are ready for a final read.

### Errors
- **story 2, lines 9 and 12–13:** Tom tells Emma to add the salt and pepper, but then she hands the pepper to him and he thanks her. The lines contradict who is adding it.
  Fix: Line 12 Emma: "Oh, this one? OK, I'll add it." (en: "Finds it and puts it in.") Line 13 Tom: "Great. Now we cook it for ten minutes." (en: "Says how long to cook it.")

### Suggestions
- **story 1, line 7:** The clue doesn't separate oranges from apples. Apples are also small and round, and people make apple juice, so Sam's jump to 'oranges' isn't earned.
  Fix: Emma: "No. It's orange, and you use it for juice." (en: "Gives its color and says what people do with it.")
- **story 2, line 14:** Tom has just said to cook it for ten minutes, and Emma asks to taste it right away. No time passes, so the ending doesn't follow.
  Fix: Emma: "Is it ready now? Can I try it?" (en: "Asks if it's ready and asks to taste it.") Line 15 Tom: "Yes, but if it's too hot, wait!"
- **glossary:** If the fix for line 12 is used, "I'll" needs a glossary entry. "Great" and "ready" from the other fixes also need entries.
  Fix: Add {"word":"i'll","meaning":"I will"}, {"word":"great","meaning":"very good"}, {"word":"ready","meaning":"done, finished, OK to eat"}.
