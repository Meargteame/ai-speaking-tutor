# Unit 14: review notes

Read these before applying `content/drafts/en/unit-14.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- “it s too small” is translated 2 ways: “Says it is smaller than you need”, “It is smaller than you need”
- “it s too expensive” is translated 2 ways: “Says the price is too high”, “The price is too high for you”

## Review
The language is mostly correct and natural, and the grammar notes are sound. Several replies don't fit the answers the unit accepts, and the checkpoint hard-codes black and medium. 'Shop' also contradicts the guide's US 'store' rule. Fix the replies, the checkpoint lines and the over-permissive "_" patterns before a speaker's final read.

### Errors
- **checkpoint, scene:** The scene says a clothes shop, but the guide's regional table says Americans use 'store' every day and 'shop' is the British column. The scene contradicts the course's own US standard.
  Fix: You're in a clothing store in Chicago, and you need a new jacket. Maya works there. Ask for a jacket in your color, say your size, try it on, and buy it.
- **checkpoint, turn 2 waiter:** The keys accept blue, white, red and so on, but Maya always answers 'we have it in black'. A learner who asks for blue gets a reply that doesn't match.
  Fix: Sure, we have that. What size are you?
- **checkpoint, turn 3 waiter:** Maya always says 'here's a medium in black', even if the learner said small or large, or asked for another color.
  Fix: OK, here's one in your size.
- **checkpoint, turn 4 keys:** Natural answers like 'It's perfect', 'It's great' or 'It doesn't fit' contain no key, because 'fit' is not 'fits'. These answers are rejected.
  Fix: Add keys: "fit", "great", "good", "perfect", "well"
- **lesson 5 ask reply:** 'OK, no problem!' only fits a 'no' answer. The hint and the main answer, 'Yes, I'll take it', get a reply that sounds like a refusal.
  Fix: reply: "OK, thank you!" / replyEn: "Good, thank you!"
- **lesson 3 ask reply:** 'Great! It looks nice on you.' replies to every answer, including 'It doesn't fit' and 'It's too small'. Those are accepted answers and the tip even suggests them.
  Fix: reply: "OK! Tell me if you need another size." / replyEn: "Good! Tell me if you want a different size."

### Suggestions
- **lesson 1 ask replyEn; lesson 3 phrase 1 en; lesson 5 phrase 3 en:** These glosses use 'shop' ('this part of the shop', 'in the shop'), which goes against the guide's note that 'store' is the everyday US word.
  Fix: Use 'store': 'They are in this part of the store.' / 'Asks to put it on in the store' / 'Asks to put this on in the store'
- **checkpoint, turn 1 you:** 'I'm looking for a jacket. Do you have this in black?' is odd. The learner has no jacket in hand yet, so 'this' points to nothing.
  Fix: Yes, I'm looking for a jacket. Do you have one in black?
- **lesson 1 ask reply:** 'Sure! They're over here.' doesn't fit 'I'm just looking' or 'I need a jacket' (singular). Both are accepted answers and are given in the tip.
  Fix: reply: "Sure! Take a look around." / replyEn: "Of course! Look at the clothes."
- **lessons 1, 2 and 4, accept:** A bare "_" (and "_ _" in lesson 2) matches any word anywhere, so every answer is accepted, even unrelated ones. This makes all the other patterns pointless.
  Fix: Remove "_" from lessons 1, 2 and 4, and "_ _" from lesson 2. Add explicit short answers instead: "small", "medium", "large", "jeans", "a jacket", "blue", "black".
- **lesson 5 ask accept:** 'Can I pay by card?' on its own is a natural way to accept, but it only matches when it comes after 'yes' or 'I'll take it'.
  Fix: Add "can i pay by card" and "can i pay in cash".
- **guide, regional, 'I'll take it' note:** The respelling 'all-TAY-kit' tells learners that 'I'll' sounds like 'all'. This misleads Romance-language speakers, who will say 'al'. 'I'll' starts with the 'I' sound.
  Fix: The same in both. In everyday speech Americans join the words: “I'll-TAY-kit” (start with “I”, then a soft l).
