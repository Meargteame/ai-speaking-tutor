# Unit 6: review notes

Read these before applying `content/drafts/es/unit-6.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Spanish is natural, correct and Spain-appropriate overall. Before a speaker's final read, fix the misleading respellings (the “th” sound, the wifi respellings, the lesson 5 stress tip), the checkpoint turn 1 keys that reject name-only answers, and the lesson 3 reply that doesn't fit most accepted answers. The remaining items are polish.

### Errors
- **lesson 3, tip:** “as-then-SOR” suggests the voiced “th” of “then”. Spanish c/z in Spain is the unvoiced “th” of “think”, so the respelling misleads.
  Fix: In Spain the “c” in “ascensor” sounds like the “th” in “think”: as-thehn-SOR. Hear it slowly, then try again.
- **lesson 3, ask, reply:** “¡Claro! Aquí tiene. Buenas noches.” only fits a request for the password. It does not fit “Nada más, gracias” or a question about the elevator. Also, “Buenas noches” clashes with the afternoon check-in in lesson 1.
  Fix: reply: "Muy bien. Si necesita algo, llame a recepción." / replyEn: "Very good. If you need anything, call reception."
- **lesson 5, tip:** “Stress the middle of each long word” is wrong for “noches”, which has two syllables and is stressed on the first. The rule should be the second-to-last syllable.
  Fix: Keep it smooth in one breath, and stress the second-to-last syllable: re-SER-va, NO-ches. Hear it slowly, then try again.
- **checkpoint, turn 1, keys:** The task says done when “you mentioned your booking or your name”. But “Me llamo Ana” or “Soy Ana” matches no key, so a correct answer would be marked wrong.
  Fix: keys: ["reserva","nombre","habitacion","llamo","soy"]
- **guide, regional, Wifi:** “GUI-fi” reads to an English speaker as “gooey-fee” or “guy-fee”. “UAI-fai” is Spanish spelling that English readers will not decode.
  Fix: spain: "El wifi, said “WEE-fee” (often almost “GWEE-fee”)" / latam: "El wifi, said “WHY-fy”"

### Suggestions
- **lesson 2, tip; guide, sounds, Habitación:** “THION” does not say which “th” to use, and an English reader may say “THAI-on”. The Spanish sound is the unvoiced “th” of “think”, and “-ción” is one syllable.
  Fix: The “h” in “habitación” is silent, and in Spain “ci” sounds like the “th” in “think”: a-bi-ta-THYON. Hear it slowly, then try again.
- **lesson 3, phrase 5 (Está en la primera planta):** “First floor” means the ground floor in American English. In Spain, “primera planta” is one floor up, so learners may go to the wrong floor.
  Fix: en: "It is on the first floor (one floor up)"
- **lesson 3, ask, accept:** “internet” is listed in alsoRight for “¿Hay wifi?” and in the checkpoint keys, but not here, so “¿Hay internet?” would be marked wrong.
  Fix: Add "internet" to accept.
- **lesson 4, ask, q; checkpoint, turn 4, waiter:** “¿Qué pasa?” from a receptionist sounds blunt or casual, like “What's up?”. It is not the polite register staff use.
  Fix: "Recepción, buenas noches. ¿Hay algún problema?" / en: "Reception, good evening. Is there a problem?"
- **lesson 5, ask, reply:** “¿A nombre de quién?” is odd if the learner has already given a name (“Tengo una reserva a nombre de Ana”). It also does not fit “¿Tiene una habitación?”.
  Fix: reply: "Muy bien. Un momento, por favor." / replyEn: "Very good. One moment, please."
- **checkpoint, turn 1, hint:** The hint is empty, while every other turn has one. Nervous learners get no help on the first turn.
  Fix: hint: "Tengo una reserva"
- **checkpoint, turn 4, waiter:** The learner's question “¿Hay wifi?” gets no answer. The next line jumps straight to a phone call.
  Fix: Begin turn 4 with an answer before the call, e.g. "Sí, la contraseña está en la llave. … Recepción, buenas noches. ¿Hay algún problema?" (en: "Yes, the password is on the key. … Reception, good evening. Is there a problem?")
- **checkpoint, turn 4, note:** The note is about the “h” in “hay”, but the model answer is “La ducha no funciona”, which has no “hay”.
  Fix: note: "Name the thing first, then say “no funciona”."
