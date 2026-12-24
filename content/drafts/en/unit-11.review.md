# Unit 11: review notes

Read these before applying `content/drafts/en/unit-11.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “i get up at seven” is translated 2 ways: “I leave my bed at 7:00”, “Me: no -s”
- “i cook dinner at seven” is translated 2 ways: “I make my evening meal at 7:00”, “At + a clock time”
- “i always have coffee” is translated 2 ways: “I drink coffee every day”, “Every day”
- “i usually walk to work” is translated 2 ways: “Most days, I go to work on foot”, “Most days”
- “i sometimes go to the gym” is translated 2 ways: “I go to the gym some days”, “Some days”
- “i never eat meat” is translated 2 ways: “I don't eat meat at all”, “Not at all”
- “i go to the gym twice a week” is translated 2 ways: “I go to the gym two times every week”, “Two times every week”
- “in the evening i relax” is translated 2 ways: “After work, I rest and take it easy”, “In the + part of the day”
- “first i have breakfast then i go to work” is translated 2 ways: “Breakfast first, then my job”, “Two steps in order”
- “yesterday i got up at nine” is translated 2 ways: “The day before today, I left my bed at 9:00”, “Yesterday: get up becomes got up”

## Review
The unit is close, but it is not ready. It teaches British forms ("I have a shower", "half past eight") that its own regional guide says Americans don't use, and the checkpoint has an illogical "First" answer and an unnatural "how do you go to work". Several fixed replies ("That's early", "slow morning", "Me too, sometimes") will clash with learners' real answers, and the review lesson adds past tense that hasn't been taught.

### Errors
- **lesson 1, phrase 2:** "I have a shower" is British. The course teaches US English, and the guide's own regional table says most Americans say "I take a shower". The lesson contradicts the guide.
  Fix: Change the phrase to "I take a shower" and change the alsoRight entry to {"phrase":"I take a shower","words":["have"]}
- **lesson 1, phrase 4:** "Half past eight" is the British default. The guide's regional table says Americans usually say "eight thirty", and the course already taught "It's three thirty".
  Fix: I leave home at eight thirty
- **guide, note 3 (At seven, in the evening), text:** It uses the British time form "at half past eight" as the model.
  Fix: Use “at” with a clock time: at seven, at eight thirty.
- **checkpoint, turn 2, waiter:** "How do you go to work?" is not the natural question. Americans say "How do you get to work?", which is also the wording of the task label.
  Fix: Oh, nice! And how do you get to work?
- **checkpoint, turn 3, you and hint:** The answer to "what do you do after that?" starts with "First", which is illogical here. The learner has already described the start of the day.
  Fix: you: "Then I work until five, and after that I go home." hint: "Then I work until five, and after that I go home."
- **checkpoint, turn 2, keys:** Common correct answers contain no key and are rejected, for example "I drive", "I drive to work" and "By subway".
  Fix: Add "drive", "by", "subway", "bike" and "work" to the keys.
- **lesson 1, ask reply; checkpoint, turn 2, waiter:** "That's early" is said whatever time the learner gives. It is wrong if they say nine or ten.
  Fix: Lesson 1 reply: "Oh, nice!" with replyEn "Maya says nice". Checkpoint turn 2 opening: "Oh, nice! And how do you get to work?"

### Suggestions
- **lesson 3, ask reply:** "Great! Me too, sometimes." does not fit if the learner says "I never go to the gym" or "every day".
  Fix: reply: "OK! I go sometimes." replyEn: "Maya says she goes sometimes"
- **lesson 5, ask reply:** "A slow morning" is wrong if the learner got up at five or six.
  Fix: reply: "Nice, thanks!" replyEn: "Maya thanks you"
- **lesson 5, phrase 6 and ask:** The review lesson introduces new grammar: the past simple "got up", which has not been taught. It is outside the unit goal (daily routine), yet the learner must produce it.
  Fix: Replace the phrase with "I sometimes go to the gym". Change the ask to q "And on the weekend? What time do you get up?" with hint "On the weekend I get up at …". Reuse the lesson 1 accept list and use reply "Nice!".
- **lesson 3, ask accept:** Some natural answers are rejected: "I don't go", "No, I don't", "Every morning", "Once a month".
  Fix: Add "i don t go", "i don t", "every _" and "_ a month".
- **lesson 2, phrase 5, en:** "I look at TV" models a wrong collocation for learners.
  Fix: In the evening, I sit and enjoy TV shows
- **guide, note 2, text:** "Put them after I and before the action" is wrong with the verb be, which learners already use (I'm tired, I'm busy). The correct order is "I'm always tired".
  Fix: These words say how often. Put them before the action: “I always have coffee”, not “I have always coffee”. With am, is or are, put them after: “I'm always tired.”
- **guide, sounds, "At seven, in the morning":** The respelling "MOR-nin" teaches a dropped g as the norm. "uh-SEV-un" drops the t completely.
  Fix: “At seven” sounds like “ut-SEV-un”, and “in the morning” sounds like “in-thuh-MOR-ning”.
- **guide, regional, row 5 note:** "Always" is overstated. Some Americans, especially in rural areas and the South, call the midday meal dinner and the evening meal supper.
  Fix: In the US, dinner is usually the evening meal.
