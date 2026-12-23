# Unit 28: review notes

Read these before applying `content/drafts/de/unit-28.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is largely correct and the grammar notes are accurate. Two ask replies and the checkpoint's second turn do not fit all accepted answers, and one alsoRight entry endorses a wrong use of 'finden'. After these fixes, the unit is ready for a speaker's final read.

### Errors
- **lesson 2, ask reply:** The reply 'Geht es dir jetzt besser?' only fits an answer about being sick. Accepted answers like 'Weil ich keine Zeit hatte' or 'Ich musste arbeiten' get a reply that makes no sense.
  Fix: reply: "Oh, schade! Vielleicht nächstes Mal." / replyEn: "Oh, what a pity! Maybe next time."
- **lesson 5, ask reply:** Accepted answers include yes ('Ja, gern!', 'Ich komme mit'). 'Danke, dass du es mir sagst' (Thanks for telling me) does not fit a yes, and it is odd even after a no.
  Fix: reply: "Alles klar!" / replyEn: "All right!"
- **checkpoint, turn 1 keys / turn 2:** The keys accept any reason (krank, zeit, arbeiten, erkältet, or just 'weil'). Pip's next line then always asks 'Warum bist du müde?', which makes no sense after 'Weil ich krank bin' or 'Weil ich keine Zeit habe'.
  Fix: Limit the turn 1 keys to tiredness: ["mude"]. The scene already tells the learner to say they are tired.
- **alsoRight, "Ich glaube, dass es morgen regnet":** 'finde' is marked as also right, but 'Ich finde, dass es morgen regnet' is wrong. The course's own guide says finden is for opinions, not predictions.
  Fix: words: ["denke"]

### Suggestions
- **lesson 4, ask accept:** Natural news answers with no 'dass' or 'gehört' are rejected, for example 'Ich habe eine neue Arbeit gefunden' (a taught phrase) or 'Anna wohnt jetzt in Berlin'. The reply 'Wirklich? Das habe ich nicht gewusst!' fits them too.
  Fix: Add patterns: "ich habe _ _ gefunden", "ich habe _ gekauft", "wohnt jetzt", "ist neu"
- **checkpoint, turn 3 keys:** A short, natural yes such as 'Ja, super!' or 'Ja, toll!' is rejected.
  Fix: Add keys: "super", "toll", "ja"
- **lesson 4, phrase 3 'en' and guide note 3 example:** The English is spelled 'cafe' here but 'café' in the checkpoint and regional table.
  Fix: "I heard that the café is new"
- **lesson 2, phrase 2:** 'Wir sind geblieben' with no place is incomplete. A speaker would say where they stayed.
  Fix: es: "Wir sind zu Hause geblieben, weil es geregnet hat" / en: "We stayed home because it rained" (update the guide note 1 example to match)
- **lesson 4, phrase 4:** For sharing news, Germans more naturally say 'Wusstest du, dass…?'. 'Weißt du, dass…' sounds slightly off, though it is still acceptable.
  Fix: Optional: keep as is for level, or use "Weißt du schon, dass Anna in Berlin wohnt?" / "Did you know that Anna lives in Berlin?"
