# Unit 23 stories: review notes

Read these before applying `content/drafts/pt-br/stories-23.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The Portuguese is natural Brazilian Portuguese, the translations are accurate, and every answer index checks out against the text. Story 1 is clean. Story 2 has a minor continuity issue with the onion and an abrupt jump to the food being served; small fixes would smooth both before the final read.

### Errors
None.

### Suggestions
- **story 2, lines 13–15:** The ending jumps from 'Put it in the oven for twenty minutes' and Pedro's tea advice straight to Ana saying 'It's delicious!' The food is never served, so the time skip feels abrupt and the ending is confusing.
  Fix: Insert a line before Ana's last line: {"who":"Pedro","es":"Aqui está!","en":"Here you go!"}
- **story 2, line 7:** Ana lists only eggs and tomatoes, but the steps then use an onion that was never mentioned.
  Fix: Ana: "Estou com fome. Tem ovos, tomate e cebola." / "I'm hungry. There are eggs, tomatoes, and an onion."
- **story 2, line 8:** Pedro tells Ana to sit down, then asks 'Can you help me?' This sounds like he wants her to do physical work. In context he really means 'tell me what to do'. The English could make that clearer.
  Fix: Keep the Portuguese and change the English to: "Sit down, please. I like to cook. Can you help me? (Tell me what to do.)". Alternatively, simply translate 'Pode me ajudar?' as "Can you help me with the steps?"
