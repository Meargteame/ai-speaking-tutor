# Unit 24 stories: review notes

Read these before applying `content/drafts/pt-pt/stories-24.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
Story 1 is clean and its answer keys are correct. Story 2 needs two gender-agreement fixes, because o Porto is masculine. It also needs a rewrite of Marta's beach line so that Tiago's "Não concordo" and question 3 make sense. After these fixes, both stories are ready for a final read.

### Errors
- **story 2, line 3:** Agreement: the subject is "o Porto" (masculine), so "É muito bonita" sounds wrong. A native speaker would say "bonito" or name "a cidade" outright.
  Fix: Antes vivia no Porto. É muito bonito.
- **story 2, line 6:** Same agreement problem: the implied subject is still o Porto, so the adjective should be masculine. (The taught phrase "É mais calma do que Lisboa" is about "a minha cidade", which is feminine.)
  Fix: Não. É mais calmo do que Lisboa.
- **story 2, lines 9–10:** The exchange doesn't follow. Marta answers "Porto is cheaper" with "I'm not sure. Lisbon has a beach," which is a non sequitur. Tiago's "Não concordo" then has no clear opinion to disagree with. Question 3 relies on this disagreement.
  Fix: Line 9: "Acho que Lisboa é melhor. Tem praia." / "I think Lisbon is better. It has a beach." Keep line 10 as is.
- **glossary, bonita / calma:** Once lines 3 and 6 are corrected, the glossary forms no longer match the text.
  Fix: Change to {"word":"bonito","meaning":"pretty, beautiful"} and {"word":"calmo","meaning":"calm, quiet"}.

### Suggestions
- **glossary, a:** In "ir a pé", "a" is a preposition, not the article. The entry only gives "the (feminine)".
  Fix: {"word":"a","meaning":"the (feminine); to, at (a pé = on foot)"}
