# Unit 21: review notes

Read these before applying `content/drafts/es/unit-21.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Spanish, the Spain-specific choices and the grammar notes are correct and natural. The main problems are accept patterns and checkpoint keys that reject short, correct answers like "En Kenia" or "Muy grande", plus a habit key list in turn 3 that is narrower than the one in lesson 4. Fix those, then it is ready for a speaker's final read.

### Errors
- **Lesson 1, ask, accept:** A short, correct answer that names only the place, such as "En Kenia" or "En Londres", matches no pattern. Only a few set places are listed.
  Fix: Add "en _" to accept: ["vivia _","viviamos _","en _"]
- **Lesson 2, ask, accept:** A short answer to "¿Dónde trabajabas?", such as "En un banco" or "En una oficina", is marked wrong.
  Fix: Add "en _" to accept.
- **Lesson 3, ask, accept:** Natural short answers to "¿Cómo era tu casa?", such as "Muy grande", "Grande" or "Pequeña", are marked wrong because every pattern needs a verb.
  Fix: Add "muy _", "grande", "pequena" and "bonita" to accept.
- **Checkpoint, turn 1, keys:** "En Kenia" or "En Londres" answers the question correctly but contains none of the keys.
  Fix: keys: ["vivia","viviamos","pueblo","ciudad","campo","en"]
- **Checkpoint, turn 2, keys:** "Muy grande" or "Grande" is a natural, correct reply but contains no key.
  Fix: keys: ["era","tenia","habia","estaba","muy","grande","pequena","bonita"]
- **Checkpoint, turn 3, keys:** This list is shorter than the list in lesson 4 for the same question. Correct answers such as "Viajaba con mi familia", "Me gustaba leer", "Nadábamos en el mar" or "Salía con amigos" fail.
  Fix: Use the same list as the lesson 4 accept: add "nadabamos","veiamos","visitabamos","viajaba","viajabamos","gustaba","haciamos","estabamos","pasaba","pasabamos","salia","saliamos","cocinaba","bailaba","tocaba","vivia","viviamos","estudiaba","trabajaba".

### Suggestions
- **Checkpoint, turn 4, waiter line:** "ese pueblo" assumes the learner said a village. The keys in turn 1 also accept "ciudad", so the question can contradict the learner's own answer.
  Fix: ¿Y todavía vives allí? / en: And do you still live there?
- **Checkpoint, closing:** "¡Qué bonito!" is an odd reply to "I don't live there any more, now I live in Madrid". It also repeats turn 2 word for word.
  Fix: ¡Qué interesante! Me encanta escuchar tus historias. ¿Un poco más de café? / en: How interesting! I love hearing your stories. A little more coffee?
- **Lesson 3, phrase 4 (en):** "The school was near" sounds unnatural in English. Learners who are not native speakers may copy it.
  Fix: The school was close by
- **Lesson 2, phrase 6 / Lesson 5, phrase 4 / guide note 3 (en):** "any more" written as two words is British spelling, and "do not" is stiff. Learners worldwide more often see "anymore".
  Fix: I don't live there anymore
- **alsoRight:** There are no variants for "Iba al colegio andando" or "El colegio estaba cerca". "caminando", "a pie" and "escuela" are all correct, and "caminando" is used in Spain too.
  Fix: Add {"phrase":"Iba al colegio andando","words":["caminando","pie","escuela"]} and {"phrase":"El colegio estaba cerca","words":["escuela"]}
