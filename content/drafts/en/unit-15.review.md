# Unit 15: review notes

Read these before applying `content/drafts/en/unit-15.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “could we have some more bread” is translated 2 ways: “Asking for extra bread”, “Asking for extra bread for the table”
- “could we have the check please” is translated 2 ways: “Asking for the bill to pay”, “Politely asking for the bill”
- “excuse me could we have some water” is translated 2 ways: “Getting the waiter's attention to ask for water”, “Politely getting the waiter's attention”

## Review
The unit is close, but several accept lists and checkpoint keys reject natural correct answers, and two replies (lessons 2 and 5) don't fit common answers. Fix those, the checkpoint gloss and the contradictory regional row, then it is ready for a speaker's final read.

### Errors
- **lesson 2, ask, reply:** Most learners will answer “No” (the first accepted answer). “Thanks for telling me. I'll tell the chef” makes no sense after “No, I don't.”
  Fix: "reply":"OK, thanks for letting me know.","replyEn":"OK, thank you for telling me."
- **lesson 2, ask, accept:** Natural answers without “no” are rejected. “I don't” and “I don't have any allergies” match no pattern, and neither does “None.”
  Fix: Add "i don t", "i do not" and "none" to accept.
- **lesson 3, ask, accept:** Orders without “the” are rejected: “I'll have soup”, “I'll have a salad” and “I'd like a sandwich” match no pattern. “Can I get the chicken?”, which the guide teaches as typical American, is also rejected.
  Fix: Add "i ll have _", "i will have _", "i d like _", "i would like _", "can i have _", "can i get the _", "can i get _" and "could i get the _".
- **lesson 5, ask, accept / tip / reply:** The accept list and the tip invite “What do you recommend?”, but the reply “Very good. It's coming right up!” only fits a food order.
  Fix: Remove "what do you recommend" from accept and change the tip to: "Order a dish: “I'll have the fish, please.”" Also add "i ll have _", "i d like _" and "can i get the _" to accept.
- **lesson 4, ask, accept:** Common positive answers are rejected: “It's very nice”, “Perfect” and “Excellent, thanks” contain no pattern.
  Fix: Add "nice", "perfect" and "excellent" to accept.
- **checkpoint, turn 1, en:** The gloss “Hello, this evening!” is wrong and ungrammatical.
  Fix: "en":"Good evening! What can I do for you?"
- **checkpoint, turn 1, keys:** “We are five” or “Five people” matches no key. Meanwhile “for” and “table” alone accept answers with no number, so the doneWhen goal isn't checked.
  Fix: "keys":["one","two","three","four","five","six","just me"]
- **guide, regional, row 4:** The latam column is for the other variety, but “Could I have the chicken?” is taught in this unit as US English, and the note itself says it is used everywhere. This contradicts the course.
  Fix: Remove this row, or set "latam":"Could I have the chicken, please?" and change the note to: "Both are used in the US and the UK; “Can I get…?” is more typical of the US."

### Suggestions
- **checkpoint, turn 1, you:** You are already standing in the restaurant. “I'd like to book a table” is for a future reservation, not a walk-in, so a speaker wouldn't say it here.
  Fix: "you":"Hi. A table for two, please.","note":"Or “Could I have a table for two?”"
- **checkpoint, turn 3, keys:** “Could I get some fries?” and “Fries, please” match only because of the very loose key “please”. Without “please”, an order like “Some fries” or “A pizza” is rejected. Keys like “the” and “please” also accept almost anything.
  Fix: "keys":["have","get","like","ll","fish","soup","chicken","salad","fries","sandwich","me"]
- **lesson 4, phrase 4:** “Is service included?” is a European question. In US restaurants service is almost never included, and the American question is about the tip.
  Fix: {"es":"Is the tip included?","en":"Asking if the tip is already in the check"}
- **lesson 1, tip:** “BOO-ka” suggests the long vowel of “boot”, but “book” has the short vowel of “good”.
  Fix: Join “book a” into one sound: BOOK-uh, with the short “oo” of “good”, not the long “oo” of “food”.
- **guide, sounds, items 2–3:** “dessert”, “desert” and “ordered” never appear in the unit's phrases, so the learner can't practice them here.
  Fix: Replace them with unit words, e.g. {"word":"Delicious","tip":"Stress the middle: dih-LISH-us. The c sounds like sh."} and {"word":"Vegetarian","tip":"Stress the third part: vej-uh-TAIR-ee-un. The g sounds like j."}
