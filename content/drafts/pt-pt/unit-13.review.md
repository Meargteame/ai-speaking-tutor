# Unit 13: review notes

Read these before applying `content/drafts/pt-pt/unit-13.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
- lesson 4 (Talking about the weather): the hint “Hoje está bastante ….” fails its own answers

## Automatic checks
None.

## Review
The unit is mostly accurate European Portuguese with good pronunciation tips. One reply contradicts its own model answer (lesson 5) and should be fixed. Congratulating someone the day before their birthday is culturally off in Portugal. After that fix and the smaller consistency and level tweaks, it is ready for a speaker's final read.

### Errors
- **lesson 5, ask reply:** The hint's model answer ends with “Está frio”, and the reply “Que bom! Eu gosto de calor” (Nice! I like hot weather) then contradicts the learner. It only fits a learner who said “calor”.
  Fix: reply: "Ah, obrigada! O meu aniversário é no inverno." / replyEn: "Oh, thanks! My birthday is in winter."

### Suggestions
- **checkpoint, turn 4:** In Portugal it is unnatural, and widely felt to be bad luck, to say “Parabéns!” before the birthday itself. Here Sunny says the birthday is tomorrow, and the learner is expected to congratulate her now.
  Fix: waiter: "Que bom! E o meu aniversário é hoje, dia três de junho!" / en: "Nice! And my birthday is today, June third!"
- **lesson 3, phrase 1 (also lesson 5, phrase 5, and guide examples):** “Que dia é hoje?” was already taught in the days-of-the-week unit, where the answer was “Hoje é quarta-feira”. Translating it here only as “What's the date today?” contradicts the earlier meaning.
  Fix: en: "What day is it today? / What's the date?"
- **lesson 2, phrases:** The unit's goal is to name the months, and the asks accept all twelve. But January is the only month taught as a phrase, so learners never see or hear most of the months before they must say one.
  Fix: Replace {"es":"Janeiro","en":"January"} with {"es":"Janeiro, fevereiro, março, abril…","en":"January, February, March, April…"}, or add a guide note that lists all twelve months.
- **lesson 2, ask accept:** Learners in Indonesia and Vietnam may answer “Está sempre calor” (It's always hot). No pattern matches it, because “calor” on its own is not in this list.
  Fix: Add "calor" and "sempre" to accept.
- **lesson 3, ask reply:** “Ah, que bom!” (Oh, nice!) is an odd reaction to someone simply naming a month.
  Fix: reply: "Ah! O meu aniversário é em outubro." / replyEn: "Oh! My birthday is in October."
- **guide, note 3 and regional row 2:** The note says that in Portugal the first of the month “is just um”. That overstates it: “primeiro” is also normal in Portugal, and May 1st is famously called “o Primeiro de Maio” there. Using May 1st as the example invites confusion.
  Fix: Change the example to "Hoje é dia um de julho" (Today is July first). Change the regional note to: "Brazil usually says “primeiro”; in Portugal “dia um” is very common, though “primeiro” is also heard."
- **lesson 4, phrase 2:** “Today is quite hot” is stiff English and does not match the course's style for weather (“It's hot”).
  Fix: en: "It's quite hot today"
- **checkpoint, turn 1 keys:** The keys “calor”, “frio”, “chover” and “sol” mark the “ask” task done even if the learner only states the weather, for example “Está frio”, without asking anything.
  Fix: keys: ["tempo","calor ou frio","esta calor","esta frio"]
