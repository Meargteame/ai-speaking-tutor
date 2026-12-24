# Unit 2: review notes

Read these before applying `content/drafts/en/unit-2.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “can i have a tea” is translated 2 ways: “Another way to ask for a tea”, “Another polite way to order”
- “how much is a coffee” is translated 2 ways: “Asking the price of a coffee”, “The price of one thing”
- “how much are the cookies” is translated 2 ways: “Asking the price of many things”, “The price of many things”
- “can i pay by card” is translated 2 ways: “Asking to pay with a card”, “A polite question about paying”
- “i d like a coffee please” is translated 2 ways: “Ordering a coffee politely”, “A polite order”
- lesson 3 hint “No, thanks. How much is it?” uses words not taught: no
- checkpoint answer “No, thanks. How much is it?” uses words not taught: no

## Review
The unit is natural and level-appropriate US English, and the checkpoint flows well. It needs one real fix first: lesson 2's “thats all” pattern never matches “That's all” after normalization. The remaining items are minor consistency and coverage tweaks, after which the unit is ready for a speaker's final read.

### Errors
- **Lesson 2, ask, accept:** Apostrophes become spaces, so “That's all, thanks” is normalized to “that s all thanks”. The pattern “thats all” never matches it, so a learner using the lesson's own phrase is marked wrong.
  Fix: Replace "thats all" with "that s all" (keep "that is all")

### Suggestions
- **Lesson 5, tip:** The tip says to stress “COF”, but the respelling just before it is “KAW-fee”. “SAND” also clashes with lesson 2, which says most Americans drop the d (SAN-wich).
  Fix: …Say “and” and “a” short and soft, and stress KAW and SAN. Say it all in one breath. Hear it slowly, then try again.
- **Lesson 4, phrase 3 (Here you are) / guide regional row 5:** The course teaches US English, and the guide itself says Americans say “Here you go” a lot. But the lesson teaches “Here you are” and puts it in the other-variety column. Also, a learner who says “Here you go” in the ask gets no match.
  Fix: Change the phrase to {"es":"Here you go","en":"What you say when you give money"}. Set alsoRight to {"phrase":"Here you go","words":["are"]}. In the lesson 4 accept list, replace "here you are" with "here you". In checkpoint turn 4 note, say “Here you go.” In the regional row, set spain to “Here you go” and keep latam as “Here you are”.
- **Guide, note “A or an?”:** Listing letters in brackets (a, e, i, o, u) contradicts the next sentence, “It's about the sound, not the letter.”
  Fix: Use “a” before a consonant sound: a coffee, a tea, a sandwich. Use “an” before a vowel sound: an orange juice, an egg sandwich. It's about the sound, not the letter.
- **Lesson 5, ask, accept:** Prefixes don't match, so plural answers like “two cookies” or “sandwiches” are rejected.
  Fix: Add "cookies", "sandwiches", "coffees" to accept
