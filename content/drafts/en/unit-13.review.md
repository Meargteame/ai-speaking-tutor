# Unit 13: review notes

Read these before applying `content/drafts/en/unit-13.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is well built and mostly accurate, but it teaches "Lovely day, isn't it?" as the core small-talk phrase, which its own guide labels as British-sounding. That should be changed to "Beautiful day" throughout. After that fix and the minor naturalness and answer-coverage tweaks, it is ready for a speaker's final read.

### Errors
- **lesson 4, phrase 5 (also lesson 4 speak, lesson 5 reply, checkpoint turn 2, guide note 3, alsoRight):** The course teaches US English, but the key small-talk phrase uses "Lovely". The guide's own regional table says Americans say "nice/beautiful" and that "lovely" sounds a little British, putting "Lovely day" in the other-variety column. The unit teaches the form it marks as non-US.
  Fix: Replace "Lovely day, isn't it?" with "Beautiful day, isn't it?" in lesson 4 (phrase 5 and speak), the lesson 5 reply, checkpoint turn 2, guide note 3 (text and example), and the alsoRight entry (words: ["Nice","Lovely","Great"]). Keep the regional row as it is.

### Suggestions
- **lesson 4, ask reply:** "Take an umbrella!" is advice to the learner, but the rain is coming where the speaker is ("here"), not where the learner is. The reply doesn't make sense.
  Fix: "Oh! Today it's going to rain here." / replyEn: "Oh! Here, rain is coming today."
- **checkpoint, turn 2, you:** "Here it was cold yesterday" has unnatural word order for a model answer.
  Fix: "Yes, it's beautiful. It was cold here yesterday."
- **checkpoint, closing:** The note on turn 4 invites "It's in March", but the closing repeats "March tenth?". That doesn't fit a month-only answer.
  Fix: waiter: "Great! See you later!" / en: "Great! Talk to you soon!"
- **lesson 3, ask accept:** A one-word answer with just the month ("March.") matches no pattern, because "_ _" needs two words. This is a correct answer to "When's your birthday?"
  Fix: Add the twelve month names to accept: "january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december".
- **guide, note 2 (Saying dates):** The list of irregular ordinals leaves out eighth and ninth (common learner errors: "eightth", "nineth"). It also doesn't say that 21, 22 and 23 use first, second and third.
  Fix: "Watch these: five becomes fifth, eight becomes eighth, nine becomes ninth, twelve becomes twelfth, twenty becomes twentieth. For 21, 22, 23 say twenty-first, twenty-second, twenty-third."
- **guide, note 3, last sentence:** "which is polite, not formal" is confusing, since sir/ma'am are formal-polite. It is also off-topic for weather small talk.
  Fix: Delete the sentence, or use: "In a shop, staff may call you “sir” or “ma'am”. This is normal and polite."
- **guide, sounds, "Fifth, sixth, twelfth":** The respellings "Fifth: fifth" and "Twelfth: twelfth" just repeat the word, so they give the learner no guidance.
  Fix: "Fifth: fif-th, not “fif”. Sixth: siks-th, slow at first. Twelfth: twelf-th. Finish with your tongue out and air, no voice. Tenth: ten-th, not “tent”."
