# Unit 24 stories: review notes

Read these before applying `content/drafts/es/stories-24.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
Story 1 is clean and ready. Story 2 needs one fix before the speaker's final read: the abrupt jump to the ticket counter, with Ana speaking twice in a row and an unnatural ticket request. It also needs the missing 'Empleado' speaker added to newSpeakers.

### Errors
- **story 2, lines 9–10:** Ana speaks twice in a row, and the scene jumps from chatting with Lucía to the ticket counter with no transition. 'Para Valencia, para dos personas, por favor' is also not how you buy train tickets in Spain; you ask for 'billetes'.
  Fix: Keep line 9 as is. Change line 10 to: Ana: 'Hola. Dos billetes para Valencia, por favor.' / 'Hello. Two tickets to Valencia, please.' If possible, also insert an Empleado line before it: 'Buenos días.' / 'Good morning.'
- **story 2, newSpeakers:** The speaker 'Empleado' appears in story 2 but newSpeakers is empty.
  Fix: Add 'Empleado' (ticket clerk at the station) to newSpeakers.

### Suggestions
- **story 2, line 3 (en):** 'I prefer to go to Valencia' is stiff American English for a counter-suggestion.
  Fix: I'd rather go to Valencia.
- **story 2, question 1:** 'want to go first' is slightly ambiguous; it could be read as the first stop of the trip.
  Fix: Where does Lucía suggest going?
