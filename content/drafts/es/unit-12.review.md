# Unit 12: review notes

Read these before applying `content/drafts/es/unit-12.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Spanish is correct, natural Peninsular Spanish, and the grammar notes are accurate. Before a speaker's final read, fix the misleading “HUE-go” respelling, the wrong “puedo” alternative, and the accept patterns that reject the hints' own model answers in lessons 3 and 4. The rest are small polish items: British-only English, wider accept lists, and a closing that fits any plan.

### Errors
- **lesson 3, tip:** The respelling “HUE-go” misleads English speakers. They will read “hue” as “hyoo”, as in the colour.
  Fix: “Juego” and “gimnasio” start with the same breathy sound from the throat, like a strong h: HWE-go, him-NA-sio. Hear it slowly, then try again.
- **alsoRight, “Sé nadar”:** “Puedo nadar” is not another way to say “Sé nadar”. “Puedo” means you are able or allowed right now; “sé” means you know how. Accepting it teaches a very common A1 mistake.
  Fix: Remove the alsoRight entry: "alsoRight":[]
- **lesson 3, ask, accept:** The hint tells the learner to say “Los fines de semana juego al …”. That answer starts with “los fines de semana”, so the patterns that begin with “juego _” and similar would mark it wrong.
  Fix: Add "los fines de semana _" to accept.
- **lesson 4, ask, accept:** The tip's own model for saying no, “Lo siento, no puedo. Otro día”, starts with “lo siento”, so it would not match “no puedo” or “otro dia”. The taught phrase “Sí, claro” would not match “claro” either.
  Fix: Add "lo siento _", "si _" and "vale _" to accept.

### Suggestions
- **lesson 2, ask, accept:** Natural answers such as “A mí me gusta mucho”, “A mí me encanta”, “A mí no me gusta” and “Yo tampoco” match no pattern.
  Fix: Add "a mi me gusta _", "a mi me encanta _", "a mi no me gusta _", "yo tampoco" and "a mi tampoco _" to accept.
- **lesson 5, ask, accept:** This list is narrower than lesson 3's list for nearly the same question. Answers like “Leo un libro”, “Veo la tele”, “Me encantan los deportes” or “Los fines de semana juego…” would be marked wrong.
  Fix: Add "me encantan _", "leo _", "veo _" and "los fines de semana _" to accept.
- **lesson 3, ask en; lesson 5, ask en; checkpoint, turn 1 en:** “At weekends” is British-only English.
  Fix: Use “on weekends”: “What do you do on weekends?”, “What do you like doing on weekends?”, “Hi! How are you? Hey, what do you like doing on weekends?”
- **lesson 3, phrase 2:** “I do sport” is British. Learners elsewhere won't recognise it.
  Fix: Change en to "I exercise" (or "I play sports").
- **checkpoint, closing:** The closing says the plan is the beach on Sunday, but turn 4's keys also accept the theatre, the museum, a coffee and other plans. For those answers the closing does not fit.
  Fix: waiter: "¡Perfecto! El sábado, cine, y el domingo, tu plan. ¡Hasta mañana!" en: "Perfect! The cinema on Saturday and your plan on Sunday. See you tomorrow!"
- **lesson 5, ask, reply:** The reply ends with a new question (“¿Quieres ir al cine el sábado?”), but the exchange ends there, so the learner is left with no chance to answer.
  Fix: reply: "¡Genial! A mí también me gusta leer." replyEn: "Great! I like reading too."
