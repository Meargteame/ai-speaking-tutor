# Unit 14: review notes

Read these before applying `content/drafts/de/unit-14.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The unit is mostly accurate and natural. However, the required comma in 'Hast du Lust, ins Kino zu gehen?' is missing in several places, and several accept patterns reject common correct answers ('gerne', 'Heute Abend kann ich nicht', inverted word order). Fix these before a speaker's final read.

### Errors
- **unit example; lesson 4 phrase 1 and speak; lesson 4 ask q; lesson 5 phrase 3; checkpoint turn 3 'you':** Missing comma. The infinitive group depends on the noun 'Lust', so German spelling rules require a comma before it.
  Fix: Hast du Lust, ins Kino zu gehen?
- **lesson 4 ask accept; lesson 1 ask accept; checkpoint turns 1 and 4 keys:** 'Gerne' is a very common way to say yes, but the whole-word key 'gern' does not match it. In lesson 4, 'Gerne!' or 'Sehr gerne' is marked wrong, and in checkpoint turn 4 'Gerne!' fails.
  Fix: Add 'gerne' to the lesson 4 accept list and to the checkpoint turn 1 and turn 4 keys. Add 'ich _ gerne _' and 'ich _ gerne' to the lesson 1 accept list.
- **lesson 4 ask accept:** 'Heute Abend kann ich nicht' was taught as a way to decline, but it matches no pattern and would be marked wrong.
  Fix: Add 'kann ich nicht' and 'ich kann nicht'.
- **lesson 3 ask accept:** Natural answers with inverted word order or no 'gern' are rejected. Examples: 'Am Samstag spiele ich Fußball', 'Manchmal gehe ich ins Fitnessstudio', 'Ich schwimme', 'Ich gehe ins Kino', 'Ich sehe fern'.
  Fix: Add 'spiele ich _', 'fahre ich _', 'gehe ich ins _', 'ich gehe ins _', 'ich schwimme', 'ich sehe fern', 'ich koche'.

### Suggestions
- **lesson 1 ask accept:** 'Ich spiele Fußball' and 'Ich gehe ins Kino' are natural answers to 'Was machst du gern?' but are rejected.
  Fix: Add 'ich spiele _' and 'ich gehe ins _'.
- **checkpoint turn 4 hint:** The hint is empty, while every other turn has one.
  Fix: Ja, gern!
- **lesson 3 phrase 6:** In this lesson 'Fußball' is used as the sport ('Ich spiele Fußball'), but the vocabulary line translates it only as 'the soccer ball'.
  Fix: en: "Soccer / the soccer ball, the guitar, the bike"
- **guide, note 'Gern: I like doing it':** 'Put gern right after the verb' is wrong when the subject follows the verb, as in 'Am Wochenende spiele ich gern Fußball' or 'Spielst du gern Fußball?'. The course itself uses this word order.
  Fix: Replace with: 'put gern after the verb (and after ich or du if they come after the verb): “Am Wochenende spiele ich gern Fußball”.'
- **lesson 2 ask accept:** 'ich mag keine fische' is unnatural (Fische means live fish) and should not be presented as a model answer.
  Fix: Remove 'ich mag keine fische'.
