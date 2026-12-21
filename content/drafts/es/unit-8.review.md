# Unit 8: review notes

Read these before applying `content/drafts/es/unit-8.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Vivo en la calle Mayor, número diez.” uses words not taught: diez

## Review
Most of the unit is accurate, natural Spain Spanish, and the guide and checkpoint flow well. Before a speaker's final read, fix two things. First, the checkpoint needs digits 0–9 the learner has never been taught, and its keys are too narrow. Second, several accept lists mark natural short answers wrong.

### Errors
- **Lesson 1, ask, accept:** A short one-word answer such as "Estudiante." or "Profesora." is marked wrong. Only "soy _" and "trabajo _" catch job answers.
  Fix: Add to accept: "estudiante", "profesora", "profesor", "medico", "medica", "camarero", "camarera"
- **Lesson 3, ask, accept:** Natural answers are marked wrong. "En la calle Mayor", "En la avenida…" and "Mi dirección es…" match no pattern, because "calle _" only matches if it comes first in the answer.
  Fix: accept: ["vivo en _","en la calle _","en la avenida _","en la plaza _","en el paseo _","calle _","avenida _","plaza _","paseo _","mi direccion es _"]
- **Checkpoint, turn 3 (model answer and keys):** Level: the model answer 612 345 678 needs tres, cuatro and siete, and the note asks for digit-by-digit numbers. The learner has never been taught cero, tres, cuatro or siete. The keys also miss real answers: a number with no 6 or 7 said digit by digit ("nueve, uno, dos…") fails, and so does a transcript in figures.
  Fix: Add a guide note or phrase teaching 0–9 (cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve). Change keys to ["numero","es el","movil","telefono","cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve","0","1","2","3","4","5","6","7","8","9"]

### Suggestions
- **Lesson 1, ask, reply:** "¡Qué interesante!" does not fit several accepted answers, such as "No trabajo", "En paro" or "Busco trabajo".
  Fix: Change reply to "¡Ah, muy bien!" / replyEn "Oh, very good!"
- **Guide, note 1 text:** "Jobs ending in -e … stay the same" is too absolute. Common jobs in Spain change: dependiente/dependienta, jefe/jefa, presidente/presidenta.
  Fix: "Most jobs ending in -e or -ista stay the same: estudiante, periodista."
- **Lesson 5, ask, reply:** "Me encanta" has not been taught. The reply also has the tutor say "Yo soy profesora", which mirrors the learner's own job and feels odd.
  Fix: "¡Qué bien! Mi trabajo también es interesante." / replyEn "Great! My job is interesting too."
