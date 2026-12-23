# Unit 24: review notes

Read these before applying `content/drafts/it/unit-24.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Milano è più cara di Roma.” uses words not taught: cara

## Review
The Italian is mostly correct and natural, and the pronunciation tips are accurate. Two things must be fixed first: the checkpoint closing contradicts a learner who chooses Milan, and the guide wrongly says Italian 'always' uses più. After those and the smaller tweaks, the unit is ready for a speaker's final read.

### Errors
- **checkpoint, closing:** The closing always says 'let's go to Rome', but turn 4 accepts 'Milano è meglio' (the note even suggests it). A learner who picks Milan gets a reply that contradicts them.
  Fix: Perfetto! Allora abbiamo deciso! / Perfect! So we've decided!
- **guide, note 'Più and meno … di':** 'Italian always uses più' is false, and the next note teaches meglio and peggio as exceptions. The guide contradicts itself.
  Fix: English often adds -er (bigger, faster), but Italian usually uses più. Two common exceptions are meglio and peggio (see below).

### Suggestions
- **checkpoint, turn 1 keys:** The note says city names are feminine, so say 'bella', not 'bello', yet 'bello' and 'buono' are keys, so the wrong form is accepted. 'buona' is also odd for a city ('Roma è buona').
  Fix: keys: ["secondo","per","bella","interessante","piace","grande","tranquilla"]
- **checkpoint, turns 3 and 4:** The hints are empty. Nervous A1 learners get no prompt here, unlike in turns 1 and 2.
  Fix: Turn 3 hint: "Sono d'accordo con te." Turn 4 hint: "Roma è meglio."
- **lesson 3, phrase 6 (and guide examples):** 'Milano è meno tranquilla di Napoli' is a debatable claim, since Naples is famously hectic. 'Milan is less quiet than Naples' is also awkward English for learners.
  Fix: Il treno è meno caro del taxi / The train is cheaper than the taxi
- **lesson 3, ask q:** 'Che cosa è meglio per te, il treno o l'aereo?' is stiff. A speaker would say it more simply.
  Fix: Per te è meglio il treno o l'aereo?
- **lesson 5, ask accept:** A simple 'Sì' (agreeing) is rejected, although lesson 2 accepts it.
  Fix: Add "si" to accept.
- **lesson 5, ask reply:** 'Interessante!' is an odd reaction when the learner simply agrees ('Hai ragione').
  Fix: Ah, va bene! Grazie. / Ah, okay! Thanks.
- **lesson 4, ask hint:** 'La mia città è … .' has a stray space and period after the ellipsis, which looks like an error.
  Fix: La mia città è piccola. Ci sono molti ristoranti.
- **checkpoint, task 'compare' doneWhen:** It says the learner must use più or meno … di, but the keys also accept meglio and peggio.
  Fix: You compared the two cities
