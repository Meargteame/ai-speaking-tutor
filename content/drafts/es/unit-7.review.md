# Unit 7: review notes

Read these before applying `content/drafts/es/unit-7.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Tengo veintiocho años.” uses words not taught: veintiocho

## Review
The Spanish is mostly correct and the grammar notes are accurate, but the checkpoint has real problems. Pablo calls the learner “Ana”, the closing “¡Genial!” jars after “estoy soltera”, and several accept lists and keys reject short correct answers, especially one-word numbers like “veintiocho”, “hijo único”, and plain sí or no. Fix these, then it is ready for a speaker’s final read.

### Errors
- **checkpoint, turn 2:** Pablo calls the learner “Ana”, but the scene says you have only just met him and you never tell him your name. Learners who are not called Ana will be confused.
  Fix: ¡Mucho gusto, Marta! Esta es mi hermana, Laura. ¿Y tú? ¿Tienes hermanos? (en: Nice to meet you, Marta! This is my sister, Laura. And you? Do you have any brothers or sisters?)
- **checkpoint, turn 2, keys:** “hija unica” is a key but “hijo unico” is not, so a man who answers “Soy hijo único” is marked wrong. A bare “No” or “Sí, dos” also fails.
  Fix: Add "hijo unico", "si", "no" and "dos" to keys.
- **checkpoint, closing:** “¡Genial!” is an odd reply to “No, estoy soltera. No tengo hijos”. It sounds like Pablo is celebrating that you are single, or even flirting.
  Fix: ¡Ah, vale! Ven, te presento a mis padres. (en: Ah, okay! Come on, let me introduce you to my parents.)
- **lesson 2, ask, accept:** A short answer with only the number is accepted for the tens, but not for 16–29 or other one-word numbers. “Veintiocho” or “dieciocho” on its own is marked wrong, because it does not contain “veinte”.
  Fix: Add "dieciseis", "diecisiete", "dieciocho", "diecinueve", "veintiuno", "veintidos", "veintitres", "veinticuatro", "veinticinco", "veintiseis", "veintisiete", "veintiocho", "veintinueve", "y" patterns such as "_ y _" and "diez".
- **checkpoint, turn 3, keys:** A bare number answer such as “Veintiocho” or “Sesenta y dos” matches no key. Only “veinte” to “cincuenta” are listed, and “veintiocho” does not contain “veinte”.
  Fix: Add "veinti", "dieci", "sesenta", "setenta", "ochenta", "noventa" (or the full one-word numbers 16–29) to keys.
- **lesson 3, ask, accept:** “¿Estás casada?” is a yes/no question, but a plain “Sí” or “No” is marked wrong.
  Fix: Add "si" and "no" to accept (or at least "si" and "no estoy").

### Suggestions
- **checkpoint, turn 4, keys:** A plain “Sí.” or “No.” to “¿Estás casada?” matches no key.
  Fix: Add "si" and "no" to keys.
- **alsoRight, “Estoy casada” → soy:** “Soy casada” sounds wrong in Spain. The guide only says you will hear “Soy soltera”, so accepting “soy” for casada teaches a non-Spain form.
  Fix: Remove {"phrase":"Estoy casada","words":["soy"]} and keep only the “soy” alternative for “Estoy soltera”.
- **lesson 2, ask, reply:** “¡Muy bien!” after someone says their age sounds like praising them, as a teacher would. It is not a natural reply.
  Fix: ¡Ah, vale! Yo tengo veinticinco años. (replyEn: Ah, okay! I am twenty-five.)
- **lesson 1 phrase 5, lesson 1 speak, lesson 5 phrase 2:** “siblings” is hard English for these learners. It is also inconsistent with the ask and the checkpoint, which use “brothers or sisters”.
  Fix: en: "I have two brothers or sisters"
- **lesson 4, ask, accept:** A learner who answers with only the name (e.g. “Marta”) is marked wrong. The tip also says to start with “Se llama…” while the hint starts with “Mi mejor amiga se llama…”.
  Fix: Add "_" (a bare name) to accept if the matcher allows it, and change the tip to: Say “Se llama…” or “Mi mejor amiga se llama…”, then the name.
- **lesson 1 ask accept; lesson 5 ask accept:** A bare “No” or “Sí, dos” to “¿Tienes hermanos?” and a bare “Sí” or “No” to “¿Tienes una familia grande?” are marked wrong.
  Fix: Lesson 1: add "si", "no", "dos", "uno", "una". Lesson 5: add "si", "no".
