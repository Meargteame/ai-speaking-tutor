# Unit 17: review notes

Read these before applying `content/drafts/en/unit-17.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
Not ready yet. The main news phrase uses the British 'I've got' instead of a US form, the checkpoint contradicts itself (breakfast vs. 'I haven't eaten yet'), two respellings mislead Romance-language speakers, and several accept lists reject natural answers. After these fixes it should be ready for a speaker's final read.

### Errors
- **Lesson 4, phrase 1 (also unit example, lesson 4 hint/tip, lesson 5 hint, checkpoint turn 4 'you' and hint):** For news, 'I've got a new job' is British. In the US 'I've got' means 'I have', which the guide's own regional note says. The course would teach the non-US form as its main news phrase.
  Fix: Replace 'I've got a new job' with 'I've found a new job' everywhere. Unit example: 'I've had breakfast. Guess what! I've found a new job.' Lesson 4 hint: 'Guess what! I've found a new …' Lesson 5 hint: 'I've got news! I've found a new …' Checkpoint turn 4: 'Guess what! I've found a new job.' Add 'find → found' to the guide's irregular list. Change the alsoRight entry to {"phrase":"I've found a new job","words":["got"]}.
- **Guide, regional row 3:** This row no longer matches the taught phrase. Its note also says Americans say 'I've gotten a new job', but the usual US way to share this news is 'I got a new job'.
  Fix: en: 'I have a new job (news)', spain: 'I got a new job', latam: 'I've got a new job', note: 'In the US, "I've got" usually just means "I have", so Americans share this news with "I got a new job" or "I've found a new job". "I've got news" (= I have news) is very natural.'
- **Checkpoint, turn 2 'you':** In turn 1 the learner said 'I've had breakfast', so 'I haven't eaten yet' contradicts it.
  Fix: Not yet. I haven't had lunch yet.
- **Checkpoint, turn 2 note:** The alternative 'Yes, I've already had lunch' does not complete the task 'Say what you haven't done yet'. Momo's next line 'Me neither!' also does not fit it.
  Fix: Or “No, I haven't had lunch yet.”
- **Lesson 1 tip; Guide, sounds 'I've':** The respelling 'eyv' will be read as /eiv/ by Spanish, Italian, German and Portuguese speakers. 'I've' is /aɪv/.
  Fix: Replace 'like “eyv”' with 'like “aiv” (ai as in Spanish “hay”)' in both places.
- **Lesson 4 tip:** In 'GES-wut', the 'ge' will be read soft (/dʒ/, /x/, /ʒ/) by Italian, Spanish, French and Portuguese speakers.
  Fix: Join “Guess what” into one quick “GHESS-wut” (hard g, as in “go”).
- **Lesson 1 ask, accept:** 'I've finished.' and 'I've just finished my work' are rejected, because 'i ve finished _' needs a word straight after 'finished'. 'I've eaten a sandwich' and 'I worked a lot today' are also rejected.
  Fix: Add: "i ve finished", "i have finished", "finished my work", "i ve eaten", "i have eaten", "worked a lot".
- **Lesson 2 ask, accept:** The natural US answer 'I called her this morning' matches no pattern.
  Fix: Add: "called her", "i called".
- **Lesson 4 ask, accept:** Natural answers are rejected: 'I have a new job', 'I got a new job', 'I passed my exam', 'I bought a car', 'I've found a new job'.
  Fix: Add: "a new _", "i ve found a _", "i have found a _", "passed my _", "bought a _", "moved to _".
- **Lesson 5 ask, accept:** The same natural answers are rejected here ('I have a new job', 'I passed my exam', 'I've found a new job'). The list is also missing 'i have got _' and 'she s moved to _', which lesson 4 accepts.
  Fix: Add: "a new _", "i ve found a _", "i have found a _", "passed my _", "bought a _", "moved to _", "i have got _", "she s moved to _", "she has moved to _".

### Suggestions
- **Lesson 3 ask, reply:** 'Cool!' sounds wrong after the accepted answers 'No, I haven't' and 'Never'.
  Fix: Okay! There's a lot to see there.
- **Lesson 1 ask, reply:** 'You've had a busy morning' does not fit the accepted answers 'Not much', 'I've just arrived' or 'I haven't eaten yet'.
  Fix: Okay! Thanks for telling me.
- **Guide, note 1:** Adding 'ma'am' is off-topic for a present perfect note. 'Have you finished, ma'am?' is also an odd model, since the unit is about chatting with a friend.
  Fix: Delete the sentence 'To be polite, add sir or ma'am: “Have you finished, ma'am?”'
- **Checkpoint, turn 1 keys:** 'I've eaten a sandwich' and 'I've been to the gym' are rejected.
  Fix: Add "eaten" and "been" to keys.
- **Lessons 1 and 5, phrase 'I've had breakfast' (gloss):** The gloss 'My breakfast is done today' is unnatural and unclear.
  Fix: I ate breakfast earlier today
