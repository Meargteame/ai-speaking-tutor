# Unit 23 stories: review notes

Read these before applying `content/drafts/pt-pt/stories-23.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
Story 1 is clean and ready. Story 2 needs one fix before the final read: Tiago praises the food and feels better without having eaten, so add a line where Júlia serves it.

### Errors
- **story 2, line 14 (Tiago: "Está delicioso! Sinto-me melhor."):** The food has only just gone into the oven for twenty minutes, and Tiago has been offered tea, not food. He suddenly calls something delicious without eating anything, so the ending does not follow from the scene.
  Fix: Insert a line before Tiago's last line: {"who":"Júlia","es":"Já está! Tiago, come um pouco.","en":"It's ready! Tiago, eat a little."}

### Suggestions
- **story 2, line 1:** "Gosto de cozinhar. Podes ajudar-me?" is a slightly odd link: she likes cooking, so she asks for help. It also does not set up the intro, where Júlia is teaching Marta a recipe.
  Fix: Júlia, gosto de cozinhar, mas não sei esta receita. Podes ajudar-me? / Júlia, I like cooking, but I don't know this recipe. Can you help me? (or keep it simpler: "Júlia, podes ajudar-me a cozinhar?" / "Júlia, can you help me cook?")
- **story 1, line 3:** "Vou a pé?" works as an echo of the taught phrase, but a Portuguese speaker would more naturally ask "Posso ir a pé?" when checking whether a place is within walking distance.
  Fix: Posso ir a pé? / Can I walk there?
