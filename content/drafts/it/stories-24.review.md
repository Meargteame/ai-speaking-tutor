# Unit 24 stories: review notes

Read these before applying `content/drafts/it/stories-24.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The Italian is correct and at the right level, and the questions and answer indexes are all right. Story 1 has one logic error: the bus comparison comes from nowhere and needs fixing. Story 2 needs small tweaks to make the argument flow clearly. After these edits, both stories are ready for a final read.

### Errors
- **story 1, line 6 (Ana):** Nobody has mentioned the bus, so 'La metro è più veloce dell'autobus?' comes from nowhere. The choice is between the taxi and the subway. Marco's answer about traffic also only makes sense as a comparison with the taxi.
  Fix: Hai ragione. La metro è più veloce del taxi? / You're right. Is the subway faster than a taxi?

### Suggestions
- **story 1, glossary:** If line 6 is changed to 'del taxi', the glossary needs 'del'. 'dell'autobus' would then be unused in story 1, though story 2 still uses it.
  Fix: Add {"word":"del","meaning":"than the, of the"}
- **story 2, line 8 (Giulia):** 'Non sono d'accordo. Firenze è piccola.' does not really disagree with Marco's point that Florence is quieter. Being small is not the opposite of being quiet, so the argument is illogical.
  Fix: Sì, ma Firenze è piccola. / Yes, but Florence is small.
- **story 2, line 11 (Giulia):** In 'Va bene, hai ragione', the singular 'hai' is unclear: it could be meant for Marco or for Ana. Then 'Come ci vai?' is clearly meant for Ana, so the line is confusing.
  Fix: Va bene, Ana, hai ragione. Come ci vai? / Okay, Ana, you're right. How are you getting there?
- **story 2, line 1 (Giulia):** Asking about the coming weekend with 'il fine settimana' plus the future tense sounds slightly stiff. Italians usually say 'questo fine settimana'.
  Fix: Ana, dove andrai questo fine settimana?
