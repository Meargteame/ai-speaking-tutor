# Unit 3: review notes

Read these before applying `content/drafts/de/unit-3.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is accurate and natural, the genders and pronunciation guidance are correct, and the checkpoint flows well. Fix the rejected one-word “Dankeschön” in the checkpoint keys, and consider moving “Vielen Dank” out of the review lesson. After that, the unit is ready for a speaker's final read.

### Errors
- **checkpoint, turn 4, keys:** “Dankeschön” written as one word is a common spelling. It normalizes to “dankeschon”, which matches neither “danke” nor “dank” because prefixes never match, so a correct thank-you would be rejected.
  Fix: "keys":["danke","dank","dankeschon"]

### Suggestions
- **lesson 5, phrase 6:** “Vielen Dank” is a new phrase that appears for the first time in the review lesson. It is not taught earlier in this unit or in the course. The checkpoint then models and hints it, so the review is not purely a review.
  Fix: Teach “Vielen Dank” / “Thanks a lot” in lesson 3 (for example, in place of “Wie komme ich zum Hotel?”). Alternatively, use the taught “Danke schön” in lesson 5 and in the checkpoint hint and model.
- **lesson 3, ask:** The register is inconsistent. The prompt addresses the learner with du (“Wohin möchtest du?”), but the reply comes from a stranger using Sie (“Gehen Sie geradeaus”). Nervous learners will not know who is speaking.
  Fix: Make the prompt a passer-by line: "q":"Hallo! Kann ich Ihnen helfen?","en":"Hello! Can I help you?"
- **lesson 4, ask, en:** “Guten Tag” is used all day in Germany and is not specifically “Good afternoon”. This can mislead learners about when to use it.
  Fix: "en":"Hello! Where would you like to go?"
