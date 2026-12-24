# Unit 2 stories: review notes

Read these before applying `content/drafts/de/stories-2.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The German is largely correct and on level. The questions are all answerable, with correct answer indices. The waiter's reply to the card question in story 1 needs fixing, and story 2 would read more naturally with a short serving beat before the bill. With those changes, the stories are ready for a final read.

### Errors
- **story 1, line 9 (Kellner):** "Mit Karte? Sehr gut." is not how a German waiter agrees to card payment. "Sehr gut" sounds like praise, not permission. It also leaves the payment unresolved for the question "How does Anna pay?".
  Fix: Replace with: {"who":"Kellner","es":"Ja, gern. Mit Karte.","en":"Yes, of course. By card."}

### Suggestions
- **story 2, lines 9–10:** Paul asks for the check right after the waitress repeats the order. Nothing is served or eaten in between, so the scene jumps without a transition.
  Fix: Insert after line 9: {"who":"Kellnerin","es":"Bitte schön!","en":"Here you go!"}. This shows the order being served before the bill is requested.
- **story 2, line 3 (Paul):** "Gut, danke, Anna." Repeating the name right after Anna's greeting sounds stiff in spoken German.
  Fix: "Gut, danke." with en "Good, thanks."
- **glossary, "geht's":** "goes it" is not meaningful English and may confuse learners.
  Fix: "short for geht es; wie geht's? = how are you? (informal)"
