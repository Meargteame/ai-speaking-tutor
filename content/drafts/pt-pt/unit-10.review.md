# Unit 10: review notes

Read these before applying `content/drafts/pt-pt/unit-10.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The language is accurate European Portuguese and the checkpoint flows well. One ask in lesson 4 can get a reply that doesn't match the learner's question, and one accept list in lesson 5 rejects a correct answer. Fix these two, plus a few small reply and tip tweaks, and the unit is ready for a speaker's final read.

### Errors
- **Lesson 4, ask, reply:** The prompt invites any question, and the accept list takes “Tem varanda?”, “Tem garagem?” and “Posso ver o apartamento?”. The reply only gives the rent and fees. A learner who asks “Tem varanda?” hears an answer about money, which doesn't fit.
  Fix: Narrow the ask to the rent. Set q to “Este apartamento tem dois quartos e uma sala. O que quer saber sobre o preço?” and en to “This apartment has two bedrooms and a living room. What would you like to know about the price?”. Set the accept list to ["quanto e a renda","quanto custa a renda","o condominio esta incluido","condominio esta incluido","renda","condominio"]. Set the tip to “Ask about the price: “Quanto é a renda?” or “O condomínio está incluído?””
- **Lesson 5, ask, accept:** Lesson 2 accepts “tem um quarto” and “so um quarto”, but this list has nothing that matches answers with one bedroom and no “há”. So “Tem um quarto” and “Só tem um quarto” are marked wrong, while “Tem dois quartos” passes through “_ quartos”.
  Fix: Add "um quarto" and "1 quarto" to the accept list.

### Suggestions
- **Lesson 2, ask, reply:** “Que bom! Obrigada.” is unnatural. There is nothing to thank the learner for after they say how many bedrooms they have.
  Fix: Set reply to “Que bom!” and replyEn to “How nice!”
- **Lesson 1, tip:** Telling learners to close their lips at the end of “num” is misleading. In European Portuguese it is a nasal vowel, and “num apartamento” links straight into the next vowel. It also clashes with the lesson 3 tip, which says nasal “em” has no clear n.
  Fix: “Num” is a nasal sound: say “noo” through your nose, with no clear m, and glide into a-par-ta-MEN-too, with a light “oo” at the end. Hear it slowly, then try again.
- **Lesson 3, ask, reply:** “Na minha casa também!” does not fit the accepted answer “Não tenho sofá”.
  Fix: Set reply to “Muito bem!” and replyEn to “Very good!”
