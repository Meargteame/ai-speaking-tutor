# Unit 15: review notes

Read these before applying `content/drafts/it/unit-15.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Italian phrases are correct and natural, and the region is right. However, the guide's -issimo rule is wrong, the Vorrei pronunciation tips contradict each other, and the last checkpoint turn has no hint. After these fixes and the accept/key additions for short number answers, the unit is ready for a speaker's final read.

### Errors
- **guide, note 'Buonissimo: very, very good':** The rule says to add -issimo to the end of the word. Followed literally, buono becomes 'buonoissimo'. You must drop the final vowel first.
  Fix: Take off the last letter of a describing word and add -issimo, and it means “very”. Buono (good) becomes buonissimo (very good, delicious).
- **lesson 1 tip vs guide sounds 'Vorrei':** The lesson tip says to 'tap' the double r. The guide says to tap it 'two or three times' (a roll). Italian rr is rolled, so the lesson tip contradicts the guide and is wrong.
  Fix: “Vorrei” has a double r: roll it a little longer, vor-RAY. Then put the stress in the middle of the long word: pre-no-TAH-reh. Hear it slowly, then try again.
- **checkpoint, turn 4:** The hint is empty. Every other turn gives the model answer as a hint.
  Fix: "hint":"È buonissima!"

### Suggestions
- **checkpoint, turn 1 keys:** The short, natural answer 'Per due' (or 'Due, per favore') matches no key and would be marked wrong.
  Fix: Add "due", "tre", "quattro" to keys: ["tavolo","persone","persona","prenotare","due","tre","quattro"]
- **lesson 1, ask accept:** The answer 'Due.' (or 'Due, per favore') matches no pattern, because '_ persone' needs the word persone. Plain numbers are a very natural answer to 'Per quante persone?'.
  Fix: Add "due", "tre", "quattro", "cinque" to accept.
- **lesson 1, ask q:** On the phone, the restaurant asks 'Per quante persone?' before the caller has said they want to book. This is unnatural, and accept lists 'vorrei prenotare un tavolo…' as an answer to it.
  Fix: Buonasera, Ristorante Da Gino. Vuole prenotare? Per quante persone? / en: Good evening, Da Gino Restaurant. Would you like to book? For how many people?
- **lesson 4, ask reply:** Accept includes 'no grazie', 'è buonissimo' and 'il conto per favore'. The fixed reply 'Certo, subito!' does not fit 'no grazie' or a compliment.
  Fix: "reply":"Va bene, grazie!","replyEn":"All right, thank you!"
