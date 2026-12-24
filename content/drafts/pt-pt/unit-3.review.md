# Unit 3: review notes

Read these before applying `content/drafts/pt-pt/unit-3.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The Portuguese is correct and European throughout, and the checkpoint flows well. Two problems must be fixed before a speaker's final read: the lesson 5 reply only fits the station, but any place is accepted, and the guide suggests "Vire em frente". A few smaller accept and wording tweaks would also help.

### Errors
- **Lesson 5, ask (accept + reply):** The patterns accept any place ("onde fica _", "onde fica a casa de banho") and even "fica longe", but the reply always says "A estação? Siga em frente e vire à direita." A learner who asks "Onde fica o museu?" gets an answer about the station. A short answer like "A estação, por favor" is also rejected.
  Fix: Use accept: ["estacao"]. It matches any answer that contains estação, such as "Com licença, onde fica a estação?", "Onde fica a estação?" or "A estação, por favor".
- **Guide, note 2 (À direita, à esquerda, em frente):** "Add 'Vire' (turn) or 'Siga' (go, keep going) in front of them" suggests that "Vire em frente" is possible. It is not natural. "Vire" goes with left and right, and "em frente" goes with "Siga".
  Fix: Add “Vire” (turn) in front of à direita or à esquerda, and “Siga” (go, keep going) in front of em frente.

### Suggestions
- **Lesson 4, ask reply:** "Boa ideia! Fica um pouco longe." contradicts the most likely answers, "A pé" or "Vou a pé". Calling walking a good idea and then saying the place is a little far sounds odd.
  Fix: Change the reply to "Boa ideia!" and replyEn to "Good idea!"
- **Guide, note 2:** "it always has the accent" could make learners put an accent on every "a", including the article in "a estação".
  Fix: “À” is a + a joined together, and this joined form always has the accent: à direita (on the right), à esquerda (on the left).
- **Lesson 3, ask accept:** Natural short answers such as "O museu, por favor" or "A estação" are rejected. Also, "fica longe" and "fica perto" are accepted, but they are not replies to "Posso ajudar?" and they don't fit the reply "Fica muito perto. Siga em frente."
  Fix: Remove "fica longe" and "fica perto", and add "o museu", "a estacao", "o hotel", "a farmacia" and "o supermercado".
- **Guide, regional, The metro note:** "a hat on the last 'o'" is unclear wording for the nervous non-native learners of English. It also doesn't say that Portugal stresses the first syllable.
  Fix: Same word, but Brazil writes “ô” at the end and stresses it: meh-TROH. Portugal stresses the start: MEH-troo.
