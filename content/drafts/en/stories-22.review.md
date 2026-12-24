# Unit 22 stories: review notes

Read these before applying `content/drafts/en/stories-22.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
Both stories are close to ready. Before a final read, fix the illogical "Sorry, I'm free after five" in story 1 and the missing clerk response after the stamps request in story 2. The remaining points are small naturalness tweaks.

### Errors
- **story 1, line 6:** "Sorry, I'm free after five." is illogical: "Sorry" signals a refusal, but the sentence only states availability. A native speaker would say they are busy at three and free later.
  Fix: Sorry, I'm busy at three. I'm free after five.
- **story 2, lines 12–13:** Emma speaks twice in a row. The clerk never responds to the request for stamps, so the exchange feels broken.
  Fix: Insert a Clerk line between them: {"who":"Clerk","es":"Sure. Here you are.","en":"He gives her the stamps."}

### Suggestions
- **story 2, line 3:** "What's this?" followed by "They're presents" is a singular/plural mismatch. A clerk would also naturally ask what is inside the package.
  Fix: Sure. What's in it?
- **story 2, line 9:** "This one" has no referent; no option has been shown or named, so the clerk's offer is unclear.
  Fix: There's a faster one. It's two days, but it's thirty dollars.
- **story 2, line 8, en:** The translation has a comma splice.
  Fix: Emma is worried because the birthday is soon.
- **glossary, sister:** The meaning "a girl" is too narrow; a sister can be an adult woman.
  Fix: a girl or woman with the same parents as you
