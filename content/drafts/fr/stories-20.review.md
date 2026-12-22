# Unit 20 stories: review notes

Read these before applying `content/drafts/fr/stories-20.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The French, the translations and all question answer indexes are correct. The main weakness is that the two stories share the same situation (a friend asking Ana about her last vacation), and a few glossary entries are missing or need tidying. After these small fixes, the stories are ready for a final read.

### Errors
None.

### Suggestions
- **story 1, intro:** "her vacation" is ambiguous: it could be Léa's or Ana's vacation.
  Fix: Léa meets Ana after Ana's vacation.
- **story 1, line 11:** "Pas de problème" is not a taught phrase and is not in the glossary. As a reply to "Quel dommage!" it is also less natural than "Ce n'est pas grave".
  Fix: Add a glossary entry: {"word":"problème","meaning":"problem (pas de problème = no problem)"}
- **story 1 vs story 2, situations:** Both stories use the same situation: a friend asks Ana where she went on her last vacation and how it was, with the same questions ("Tu es partie où?", "C'était comment?" / "Il a fait beau?"). They are also inconsistent as one hero's "last vacation" (Spain with family for a week vs. Paris with friends).
  Fix: Set story 2 in a different situation. For example, change the intro to "Back at the office, Ana tells her colleague Hugo about her weekend in Paris." and change line 3 to "Hugo: Qu'est-ce que tu as fait le week-end dernier?" / "What did you do last weekend?". Then adjust line 4 to "Ana: Je suis allée à Paris avec des amis."
- **glossary, "espagne":** Country names take a capital letter in French.
  Fix: {"word":"Espagne","meaning":"Spain"}
- **glossary:** "on" (On a visité la ville) is missing. Learners need to know it means "we" here, not "one".
  Fix: Add {"word":"on","meaning":"we (informal), one"}
