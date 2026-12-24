# Unit 22 stories: review notes

Read these before applying `content/drafts/de/stories-22.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The German in both stories is correct and natural, and all question answer indices are right. Story 2 has a small timeline inconsistency ("Gestern" vs. "Hast du schon gegessen?") and a few stiff English translations worth smoothing. After these quick fixes the stories are ready for a final read.

### Errors
None.

### Suggestions
- **story 2, lines 7–12:** The timeline jars. Paul says he came back "Gestern" and arrived at ten. Anna then asks "Hast du schon gegessen?" and he says he hasn't eaten yet and is hungry. That only makes sense if he has just arrived. It also clashes with story 1, where Paul is in town on Monday.
  Fix: Line 8: "Heute Morgen. Ich bin mit dem Zug gefahren." / "This morning. I came back by train." Remove the glossary entry "gestern" and add {"word":"morgen","meaning":"morning; heute Morgen = this morning"}.
- **story 2, line 8 (en):** "I went by train" answers "when did you come back?", so it reads oddly. Paul is describing the return trip.
  Fix: "Yesterday. I came back by train." (or "This morning. I came back by train." if the fix above is applied)
- **story 2, line 14 (en):** "Yes, gladly!" is stiff and unnatural as American English for "Ja, gern!"
  Fix: "Yes, I'd love to! I'd like a piece of cake."
- **story 2, line 15 (en):** "I'm coming along" sounds stilted as a reply to an invitation.
  Fix: "Good idea! I'll come too."
- **story 2, hero:** Anna is listed as the hero, but she only asks two questions. Paul and Lena drive the conversation and Paul is the story's focus.
  Fix: Give Anna the café suggestion: change line 13's speaker from Lena to Anna, and give line 15 to Lena: "Gute Idee! Ich komme mit."
