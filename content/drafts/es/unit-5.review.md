# Unit 5: review notes

Read these before applying `content/drafts/es/unit-5.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Spanish is correct and clearly from Spain, and the guide's grammar and pronunciation notes are accurate. Two real problems remain: lesson 4 accepts a refusal but then replies as if the learner said yes, and checkpoint turn 1 accepts “busy” before a line that assumes the learner is free. Once those are fixed, the unit is ready for a speaker's final read.

### Errors
- **lesson 4, ask (tip, accept, reply):** The tip invites the learner to refuse with “Lo siento, no puedo”, and accept allows “no puedo” and “lo siento”. But the fixed reply is “¡Perfecto! Hasta mañana.”, which makes no sense after a refusal.
  Fix: Change the tip to: “Say yes: “Vale, perfecto” or “Vale, a las …”.” Remove "no puedo" and "lo siento" from accept.
- **checkpoint, turn 1 (keys):** The keys accept “ocupada” and “ocupado”. The next line is “¡Genial! ¿Qué hacemos?”, so a learner who says they are busy gets a reply that doesn't fit. The scene also says “Say you are free”.
  Fix: Set keys to ["libre","si","vale"]. Change doneWhen to “You said you are free”. Change the note to: ““Libre” is the same for everyone.”

### Suggestions
- **lesson 3, ask reply:** “¡Vale! Gracias.” is odd as a reaction to someone telling you whether they are free. You don't thank a friend for answering “are you free?”.
  Fix: Change the reply to “¡Ah, vale!” and replyEn to “Oh, okay!”
- **guide, note 3 (“Shall we…?” with -amos):** “tomamos (we have)” may make learners think tomar means “to have” in general. It only works for food and drink. Also, “Words ending in -amos” is too broad, because the rule is about verbs.
  Fix: “Verbs ending in -amos mean “we”: tomamos (we have, for food and drink), quedamos (we meet).”
- **checkpoint, turn 4 (hint):** The hint is empty on the last turn. Nervous learners have no prompt for how to agree and say goodbye, while every other turn has one.
  Fix: Set hint to “Vale, perfecto. Hasta …”
- **lesson 5, ask (accept):** The tip says “Say a time”, but accept also takes “por la tarde”, “por la mañana” and “por la noche” on their own, which do not give a time.
  Fix: Remove "por la manana", "por la tarde" and "por la noche" from accept, or keep them only after a time pattern, e.g. "a las _ por la tarde".
