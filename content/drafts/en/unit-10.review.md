# Unit 10: review notes

Read these before applying `content/drafts/en/unit-10.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “there are two bedrooms” is translated 2 ways: “Saying how many bedrooms”, “Two or more: there are”
- “there s a big living room” is translated 2 ways: “Saying what your home has”, “One room: there's”
- “it has a balcony” is translated 2 ways: “Saying what your home has”, “Another way to say what your home has”
- “the sofa is next to the window” is translated 2 ways: “Saying where something is”, “At the side of the window”
- “the lamp is on the table” is translated 2 ways: “Saying where something is”, “On top of the table”
- “the keys are in the drawer” is translated 2 ways: “Saying where something is”, “Inside the drawer”
- “can i see it tomorrow” is translated 2 ways: “Arranging a visit”, “A friendly way to ask for a visit”

## Review
The content and grammar notes are mostly sound, but several answer checks reject correct, natural replies: lesson 3 needs “your”, lesson 4 needs “could” and “utilities”, lesson 5 needs “a small apartment”, and checkpoint turn 4 is missing most day names. The lesson 4 reply and the checkpoint closing don't fit all the answers the course invites. Fix these before a speaker's final read.

### Errors
- **lesson 3 ask, accept:** Every pattern needs "the" before the place. Natural correct answers such as "They're in your bag", "They're on your desk" or "Here they are" are rejected.
  Fix: Add: "they re in your _", "they are in your _", "they re on your _", "they are on your _", "in your _", "on your _", "here they are", "they re here", "they re there".
- **lesson 4 ask, accept:** The guide teaches "Could I see it tomorrow, please?" and the checkpoint note recommends "utilities", but "Could I see it tomorrow?" and "Are utilities included?" are both rejected.
  Fix: Add: "could i see it", "could i see it _", "are utilities included", "are the utilities included", "what s the rent", "what is the rent".
- **lesson 4 ask, reply:** The reply always gives the rent price. It makes no sense after "Are bills included?", "When can I move in?" or "Can I see it tomorrow?", which the prompt invites.
  Fix: reply: "Good question! Let's ask him." / replyEn: "Maya says it's a good question and you can ask the landlord."
- **lesson 5 ask, accept:** Correct, natural descriptions are rejected. "I live in a small apartment" fails because the pattern requires "an apartment". "My home is small" and "I have two bedrooms" have no matching pattern.
  Fix: Add: "i live in a _", "i live in a _ _", "my home is _", "i have _ bedrooms", "it has _ bedrooms", "it s very _".
- **checkpoint, turn 4 keys:** The note invites naming a day, but only Saturday and Monday are keys. "Can I come on Friday?" or "Yes, on Sunday, please" would fail.
  Fix: keys: ["see","tomorrow","visit","come","monday","tuesday","wednesday","thursday","friday","saturday","sunday","free","today"]
- **checkpoint, closing:** "See you tomorrow at ten" contradicts any learner who asked for another day, which the turn 4 note encourages ("Can I see it on Saturday?").
  Fix: waiter: "Sure! See you then, at ten. Have a nice day!" / en: "Pip agrees, says he'll see you then at ten and says goodbye."

### Suggestions
- **lesson 1 ask, accept (last pattern) and lesson 2 ask, accept (last pattern):** A bare "_" matches any single word anywhere in the answer, so every answer passes, including off-topic ones like "coffee" or "hello". The other patterns in these lists become pointless.
  Fix: Remove "_" from both accept lists. In lesson 1, keep "_ bedrooms" and add "just one" and "only one". In lesson 2, keep "very _" and the "it s" patterns.
- **lesson 1 tip and guide sounds "there is / there are":** The respelling "thair-ruh" suggests a dropped final r (British-like). Spanish, Italian and Portuguese speakers would likely tap the r and add an "uh". American "there are" ends in an r-coloured vowel.
  Fix: Replace "thair-ruh" with "THAIR-er" (the r is not rolled) in both places.
- **lesson 2 tip:** Capitalizing "it-SON" signals stress on "on". In "It's on the second floor" the stress falls on "second" and "floor", so this misleads about rhythm.
  Fix: Join “it's on” into one sound: “it-son”.
- **lesson 2 title:** "What it is like" sounds unnatural as a title. A speaker would contract it.
  Fix: What it's like
- **lesson 4 phrase 2 / guide regional "utilities" row:** The regional table puts "Bills" in the non-US column, yet the course teaches "Are bills included?" as the main US phrase. In US rentals the standard wording is "Are utilities included?" This is inconsistent.
  Fix: Change the regional note to: "Americans usually say “utilities” for rentals: “Are utilities included?” “Bills” is also understood."
