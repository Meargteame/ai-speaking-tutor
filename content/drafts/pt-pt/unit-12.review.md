# Unit 12: review notes

Read these before applying `content/drafts/pt-pt/unit-12.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Portuguese is accurate and properly European. However, several answer checks reject natural replies (gosto da/do…, nem eu), and the lesson 5 reply and checkpoint closing don't fit all accepted answers. Fix those errors and the British “at the weekend”, then it is ready for a speaker's final read.

### Errors
- **lesson 1, ask, accept:** Gostar de + o/a becomes do/da. Natural answers like “Gosto da praia” and “Gosto do Porto” are rejected, because “de _” never matches “da”/“do”. Hobby answers to “O que gostas de fazer?” such as “Leio muito” or “Jogo futebol” are also rejected.
  Fix: Add to accept: "gosto da _", "gosto do _", "gosto das _", "gosto dos _", "leio muito", "jogo _", "vejo _", "ouco _"
- **lesson 3, ask, en:** “at the weekend” is British-only English.
  Fix: "What do you do on the weekend?"
- **lesson 5, ask, accept / reply:** The reply “Boa ideia! Vamos!” only fits an invitation. The accept list also takes “Eu não”, “Não gosto de cinema” and a bare “Eu também”, which makes the reply nonsensical. The entries "eu tambem queres ir ao cinema" and "eu tambem vamos" are also redundant, because "eu tambem" already matches them.
  Fix: Set accept to ["queres ir ao cinema","queres ir _","queres","vamos ao cinema","vamos"] so an invitation is required, matching the hint and tip.
- **checkpoint, closing:** The closing hard-codes “Às sete e meia” and “sábado”. The learner may have said another time, and may not have mentioned a day in turn 3.
  Fix: Turn 4 waiter: "Sim, quero! Boa ideia. No sábado? A que horas?" (en: "Yes, I want to! Good idea. On Saturday? What time?"). Closing: "Combinado! Até sábado!" (en: "Deal! See you Saturday!")

### Suggestions
- **guide, note “Gostar de: always add de”:** The note says “de” is always followed by the thing, but never explains de + o = do and de + a = da. Learners will produce “gosto de a praia”.
  Fix: Add: “Before o or a, de joins with it: de + a praia = da praia, de + o cinema = do cinema: ‘Gosto da praia’.”
- **lesson 2, ask, reply:** “Pois é!” (That's right!) only fits agreement. The accept list also takes disagreement (“Eu sim”, “Eu gosto”), so the reply would sound odd.
  Fix: Change reply to "A sério?" / replyEn "Really?", or use a neutral "Ah, ok!" / "Oh, OK!"
- **lesson 2, ask, accept:** “Nem eu”, the very common European Portuguese way to say “me neither”, is rejected. So is a bare “Eu não”, which is a natural answer to “E tu?” after a negative.
  Fix: Add "nem eu" and "eu nao" to accept
- **lesson 3, ask, accept:** “Oiço”, a very common variant in Portugal, is rejected.
  Fix: Add "oico _" and "oico musica"
- **lesson 4, ask, accept:** “hoje nao posso” does not answer a question about Saturday. A refusal like “Não, desculpa” is also rejected.
  Fix: Replace "hoje nao posso" with "no sabado nao posso" and add "nao desculpa"
- **lesson 4, tip:** In “cinema” the stressed e is closed [e]. “NEH” suggests the open e of “net”.
  Fix: "see-NAY-muh"
