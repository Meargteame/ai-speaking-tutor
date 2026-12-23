# Unit 25: review notes

Read these before applying `content/drafts/it/unit-25.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
- checkpoint answer “Piacere mio. Che cosa significa “tovaglia”?” uses words not taught: tovaglia

## Review
The unit is accurate and well matched to the level. The main fix needed is the checkpoint describe turn: its keys reject natural answers like "Si usa per…" and "il cavatappi", and the corkscrew request needs a reason in Maya's line. After the keys and a few replies are fixed, the unit is ready for a speaker's final read.

### Errors
- **checkpoint, turn 4 keys:** Natural correct answers contain no key and are marked wrong: "Si usa per aprire le bottiglie" (si, usa, per, aprire, le, bottiglie) and "Il cavatappi, per favore". Describing the thing with "Si usa per…", or knowing the word, should complete the task.
  Fix: "keys":["cosa","parola","come","dice","attimo","usa","aprire","cavatappi"]

### Suggestions
- **checkpoint, turn 4 (Maya's line):** Maya offers wine, and the model answer suddenly describes a corkscrew with no reason. Nothing in the scene tells the learner the bottle is closed, so the describe task doesn't follow from her line.
  Fix: Maya: "Sì, sembrano contenti! Vuole un bicchiere di vino? Oh, la bottiglia è chiusa…" / en: "Yes, they look happy! Would you like a glass of wine? Oh, the bottle is closed…"
- **lesson 5, ask accept:** "Si usa per aprire le bottiglie" is taught in lesson 2 as a way to describe a thing, but it matches no pattern and is rejected.
  Fix: Add "si usa per _" to accept.
- **lesson 5, ask reply:** "Sì!" sounds odd after accepted answers like "Non lo so" or "Cerco la parola".
  Fix: "Si dice “il cavatappi”!" / replyEn: "It's called “il cavatappi” (corkscrew)!"
- **lesson 2, ask reply:** "Bravissimo!" is masculine, but many learners are women.
  Fix: "Ah, ho capito! Molto bene!" / replyEn: "Ah, I understand! Very good!"
- **lesson 4, ask reply:** "Anch'io sto parlando italiano con te" only makes sense if the learner said they are speaking Italian. After an accepted answer like "Sto cucinando", "anch'io" (me too) is wrong.
  Fix: "Che bello! Io sto parlando italiano con te." / replyEn: "How nice! I'm speaking Italian with you."
- **checkpoint, turn 2 keys:** The keys "che" and "cosa" are so general that any answer with "che" (for example "Sì, che bello") completes the meaning task without asking what the word means.
  Fix: "keys":["significa"]
- **lesson 5, tip (cerco):** The respelling "CHAIR-ko" suggests an English "air" sound with an r-coloured glide. The e in "cerco" is a short, clean e.
  Fix: "In “cerco”, c before e sounds like “ch”, and the second c is a hard k: CHER-ko. Hear it slowly, then try again."
