# Unit 10 stories: review notes

Read these before applying `content/drafts/ja/stories-10.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The Japanese is mostly natural and at the right level, and the questions and answer indexes are correct. The one real problem is Yui's "Asoko desu." used to point out a person, which should become "Ano hito wa…". After that fix, both stories are ready for a final read.

### Errors
- **story 2, line 6 (Yui: "Asoko desu. Tanaka-san desu ka?"):** "Asoko desu" means "It's over there" and answers a where-question. As an exclamation pointing out a person it sounds unnatural. Pointing out someone needs "ano hito" (that person).
  Fix: es: "Ano hito wa Tanaka-san desu ka?" / en: "Is that person Tanaka-san?" Add the glossary entry {"word":"ano","meaning":"that (over there)"}.

### Suggestions
- **story 2, line 7 (Takeshi: "Iie, chigaimasu. Kami ga nagai desu."):** Without a topic, "Kami ga nagai desu" floats. The English says "That woman has long hair," but the Japanese never marks who has long hair, so the contrast with Tanaka is weak.
  Fix: es: "Iie, chigaimasu. Ano hito wa kami ga nagai desu." / en: "No, it isn't. That person has long hair."
- **story 2, question 3, option 2:** The distractor "She is a man" contradicts itself and reads as a joke.
  Fix: Replace it with "She is short."
