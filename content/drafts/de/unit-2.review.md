# Unit 2: review notes

Read these before applying `content/drafts/de/unit-2.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is close but not ready for a speaker's final read. There are three real problems to fix first: the misleading “sh” respelling for möchte, the unnatural “Einen Kuchen, bitte” (a whole cake), and the illogical order of the lesson 4 server line. The remaining items are small wording improvements.

### Errors
- **guide, sounds, “Möchte”:** The respelling MUHSH-teh tells the learner to say “sh”. That is a common mistake, and it contradicts the tip text and the lesson 1 tip, which both describe the soft hiss like the h in “huge”.
  Fix: Change the respelling to: MUHH-teh (the hh is the soft hiss of the h in “huge”, not “sh”)
- **lesson 2, phrase 2 (also lesson 2 ask accept, guide note 2 example, checkpoint turn 2 note):** “Einen Kuchen, bitte” orders a whole cake. In a German café you order a slice: “Ein Stück Kuchen, bitte”. Learners would be taught an unnatural order.
  Fix: Phrase: {"es":"Ein Stück Kuchen, bitte","en":"A piece of cake, please"}. Guide note 2 example: replace with {"es":"Einen Tee, bitte","en":"A tea, please"}. Checkpoint turn 2 note: “Remember the whole phrases: ein Brötchen, ein Stück Kuchen, eine Brezel.” Keep the accept patterns; “kuchen” still matches.
- **lesson 4, ask q and reply:** The server gives the total before asking “together or separate?”, but the total depends on that answer. The order is illogical.
  Fix: q: “Zusammen oder getrennt?” / en: “Together or separate?”. reply: “Gut. Das macht sieben Euro.” / replyEn: “Good. That's seven euros.”

### Suggestions
- **lesson 2, ask tip:** “das Stück (piece) of der Apfelkuchen (apple cake)” mixes German articles into an English sentence. It is confusing and doesn't match the phrase as taught.
  Fix: Choose some food: das Brötchen, der Kuchen, die Brezel, or ein Stück Apfelkuchen (a piece of apple cake).
- **lesson 3, ask tip:** “Prices are in der Euro” is awkward English.
  Fix: Prices are in euros (der Euro).
- **checkpoint, turn 1 note:** The note offers “Ich möchte einen Tee” as an example of saying “bitte”, but that example contains no “bitte”. This is confusing.
  Fix: Or “Ich möchte einen Tee, bitte.” Add “bitte” to stay polite.
- **lesson 5 (review), phrase 6:** “Danke schön” is new. It is introduced in a review lesson and never practised before it appears in the checkpoint closing.
  Fix: Teach “Danke schön” in lesson 4 (e.g. replace “Zusammen, bitte”, which is already taught in the ask) and keep it in the review.
- **lesson 5, ask en:** “Guten Tag” is a general daytime greeting, not specifically “Good afternoon”. Learners may think it can only be used after noon.
  Fix: Hello! What would you like?
- **guide, regional, “The check, please”:** “Zahlen, bitte” is listed twice in the latam cell.
  Fix: latam: “Zahlen, bitte (Austria and Switzerland)”
