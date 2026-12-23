# Unit 13: review notes

Read these before applying `content/drafts/it/unit-13.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Italian is mostly correct and natural. But several accept patterns and checkpoint keys reject correct answers ("ad agosto", "Tanti auguri!"), and some replies with "Che bello!" or "Ah, bene!" clash with bad-weather answers. Fix the errors and the reply wording, then it is ready for a speaker's final read.

### Errors
- **lesson 2, ask, accept:** Before a vowel, Italians normally say "ad" (ad aprile, ad agosto, ad ottobre). "a _" does not match "ad agosto". "In agosto" on its own and "d'estate" / "d'inverno" are also rejected unless followed by "fa caldo".
  Fix: Add patterns: "ad _", "ad _ fa caldo", "in _", "d estate", "d inverno"
- **lesson 3, ask, accept:** "Il mio compleanno è ad aprile" or "È ad agosto" is rejected, because "a _" does not match "ad".
  Fix: Add patterns: "ad _", "e ad _", "il mio compleanno e ad _"
- **checkpoint, turn 3, keys:** "Tanti auguri!" is a very common correct reply, and the guide itself teaches it in the regional table. The keys reject it.
  Fix: keys: ["buon","compleanno","auguri"]

### Suggestions
- **guide, note 2 (Dates):** The note says "Use a with months" but does not mention "ad" before a vowel, so learners will say "a agosto". The months are also used in hints and checkpoint keys, but only marzo, maggio, luglio and dicembre are ever shown.
  Fix: Add: "Before a vowel, a becomes ad: ad aprile, ad agosto, ad ottobre." Also add a line listing the months: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre.
- **lesson 2, ask, q:** "Dove abiti, quando fa caldo?" is unnatural. It reads like "Where do you live, when it's hot?"
  Fix: "Da te, quando fa caldo?"
- **lesson 1, ask, reply:** "Ah, bene!" sounds odd if the learner says it is raining or cold.
  Fix: "Ah, capisco! Qui oggi piove." (replyEn: "Ah, I see! Here it's raining today.")
- **checkpoint, turn 2, waiter:** "Che bello!" does not fit if the learner said "Piove" or "Fa freddo". The note invites exactly those answers.
  Fix: "Ah, capisco! Qui piove. Senti, quand'è il tuo compleanno?" (en: "Ah, I see! Here it's raining. Listen, when is your birthday?")
- **checkpoint, closing:** "Che bello!" does not fit if the learner said "Ha piovuto" or "Ha fatto freddo". The note offers "Ha piovuto".
  Fix: "Ah, capisco! Qui ha piovuto. A presto!" (en: "Ah, I see! Here it rained. See you soon!")
- **lesson 5, ask, reply:** "Bravo!" and "come un italiano" are masculine, so they don't fit female learners.
  Fix: "Perfetto! Parli già del tempo in italiano!" (replyEn: "Perfect! You already talk about the weather in Italian!")
- **lesson 5, ask, accept:** "Ieri è piovuto" is also correct and common in Italy, but no pattern matches it here. Lesson 4 accepts the bare word "piovuto".
  Fix: Add pattern: "piovuto"
