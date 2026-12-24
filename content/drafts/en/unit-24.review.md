# Unit 24: review notes

Read these before applying `content/drafts/en/unit-24.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- guide.regional.3.note: “queue” is British English; use “line”
- checkpoint answer “Rosa's Café. It's cheaper than the hotel.” uses words not taught: rosa, cafe

## Review
The English, region and level are sound. Fix these before a speaker's final read: answer patterns in lessons 1 and 5 that reject natural replies, and checkpoint turn 4 keys that reject “And you?”. The other points are small polish to replies and pattern scope.

### Errors
- **Lesson 5, ask, accept:** Short, natural answers to “Let's eat at Luigi's… What do you think?” are rejected. “It's great!”, “Great!”, “OK!” and “Sure!” match no pattern: “it s too _” needs “too”, and the other “it s” patterns need “I think” or “in my opinion” first.
  Fix: Add these patterns: "it s _", "it is _", "great", "ok", "okay", "sure", "why not"
- **Checkpoint, turn 4, keys:** The task is to ask Pip's opinion, but the keys are only “think” and “opinion”. Taught ways to ask, such as “I like the museum. And you?” or “What about you?”, are marked wrong. Also, “I think the museum is good” passes without asking anything.
  Fix: keys: ["what do you think", "and you", "what about you", "opinion"]
- **Lesson 1, ask, accept:** “I love it!” and “I like it” are natural, taught replies to “What do you think of your city?”, but no pattern matches them.
  Fix: Add these patterns: "i love it", "i like it", "i don t like it"

### Suggestions
- **Lesson 3 and lesson 4, ask, accept:** The bare pattern "_" matches any answer of one word or more, because patterns match anywhere. So every answer is accepted, even off-topic ones, and all the other patterns do nothing.
  Fix: Remove "_" from both lists and keep the "the _" / "the _ _" patterns. In lesson 3, add "_ _" only if one-word place names must pass, or list typical ones: "park", "museum", "beach", "market".
- **Lesson 1, ask, reply:** “Oh, nice!” clashes with the negative answers the lesson teaches and accepts, such as “I don't think it's good” or “It's too busy”.
  Fix: "Oh, interesting! I'd like to see it one day."
- **Lesson 5, ask, reply:** “Great! Let's go on Saturday.” doesn't fit if the learner disagrees (“I don't agree”, “I think the hotel is better”), and those answers are accepted.
  Fix: "OK! Let's try it on Saturday and see!" (replyEn: "Maya says: let's try it on Saturday.")
- **Guide, regional, “Strong agreement” row:** “Absolutely!” is very common American English, so it doesn't work as the non-US variety in the latam column.
  Fix: latam: "Too right!" — note: "Americans often agree with “Yeah, totally!” or “For sure!”. “Too right!” is British. “I agree” is fine everywhere."
- **Lesson 5 tip and guide, sounds, “Interesting, beautiful”:** The respelling “BYOO-tuh-full” suggests a full, stressed “full” at the end. That contradicts “Don't stress the end”.
  Fix: Use "BYOO-tuh-fuhl" in both places.
