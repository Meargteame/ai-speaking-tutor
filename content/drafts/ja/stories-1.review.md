# Unit 1 stories: review notes

Read these before applying `content/drafts/ja/stories-1.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review


### Errors
- **story 2, line 9 (Kimura):** Without the particle 'mo', 'Watashi no shusshin wa Rondon desu!' does not say 'too'. Here it sounds unnatural, even contrastive, and does not match the English 'I'm from London too!'
  Fix: Watashi no shusshin mo Rondon desu! (and add 'mo' to the glossary: 'too, also')
- **glossary:** If the fix above is applied, the new word 'mo' has no glossary entry.
  Fix: Add {"word":"mo","meaning":"too, also (replaces wa)"}

### Suggestions
- **story 1, line 4 (Yui):** 'I look forward to working with you' implies a work relationship that the story never sets up.
  Fix: en: "I'm Yui. Pleased to meet you."
- **story 2, ending:** Kimura is dropped after the introductions, and Yui says goodbye only to Tanaka. The surprise meeting does not get a natural close.
  Fix: Change the last line to: {"who":"Yui","es":"Oyasumi nasai. Tanaka-san, Kimura-san, dewa, mata.","en":"Good night. Mr. Tanaka, Ms. Kimura, see you later."}
- **story 1, line 10 (Tanaka):** Thanking Yui right after she says where she is from feels abrupt and slightly unnatural as a closing.
  Fix: Tanaka: "Sō desu ka. Dewa, mata." / en: "I see. See you later."
