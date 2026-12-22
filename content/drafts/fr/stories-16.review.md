# Unit 16 stories: review notes

Read these before applying `content/drafts/fr/stories-16.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The French in both stories is correct and natural, the questions are answerable with correct answer indices, and the glossary is accurate. Before the final read, add the missing Réceptionniste speaker and make the small naturalness fixes to the receptionist's directions and the English "Since when?".

### Errors
- **newSpeakers:** The speaker "Réceptionniste" appears in story 2 but is missing from newSpeakers, so the speaker has no voice or gender assigned.
  Fix: Add {"name":"Réceptionniste","gender":"f"} to newSpeakers.

### Suggestions
- **story 2, line 4:** "Le médecin est à droite" sounds odd in France, as if the doctor himself were standing to the right. A receptionist would point to the room, not the person.
  Fix: D'accord. C'est à droite, madame. / All right. It's on the right, ma'am.
- **story 1, line 4 and story 2, line 7 (English):** In American English, "Since when?" sounds sarcastic or challenging. It is not how a pharmacist or doctor asks about how long symptoms have lasted.
  Fix: How long have you had it?
- **story 2, line 2 (English):** "What name is it under?" implies an existing reservation or appointment. Ana has just walked in, so the receptionist is simply registering her name.
  Fix: What's your name?
