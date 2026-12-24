# Unit 1 stories: review notes

Read these before applying `content/drafts/de/stories-1.json`. The checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic warnings
None.

## Review
The German is correct and natural throughout, the translations are accurate, and all answer indexes check out. Fix the ambiguous intro and add Paul to newSpeakers. With those changes and the optional polish on the endings, the stories are ready for a speaker's final read.

### Errors
- **story 2, intro:** "her friend Paul" is ambiguous: it can read as Greta's friend, but Paul is clearly Anna's friend, since he greets Anna by name and does not know Greta.
  Fix: One evening, Anna meets an older woman named Greta, and then Anna's friend Paul arrives.
- **newSpeakers:** Paul speaks in story 2 but is not listed as a new speaker. Tom and Greta are listed, so Paul will have no voice or gender assigned.
  Fix: Add {"name":"Paul","gender":"m"} to newSpeakers.

### Suggestions
- **story 2, last line:** The story ends abruptly. Greta says goodbye right after Paul's answer, and nobody answers her. A farewell exchange would give a natural close.
  Fix: After Greta's line, add Anna: "Auf Wiedersehen, Greta!" (en: "Goodbye, Greta!")
- **story 1, line 9 (Tom: "Ich wohne in Berlin."):** In answer to "Und du?" after Anna says she lives in Berlin, a German speaker would naturally say "auch". Without it the line sounds flat, and the small point of the story (they both live in Berlin) gets lost.
  Fix: Ich wohne auch in Berlin. (en: "I live in Berlin too.") Add glossary entry: {"word":"auch","meaning":"too, also"}
- **story 2, line 10 (Paul: "Gut, danke. Wie heißen Sie?"):** Paul repeats "Gut, danke", which he already said two lines earlier. Here he is not answering a question, because Greta's "Und Ihnen?" invites an answer he just gave to Anna. It reads as repetitive.
  Fix: Gut, danke. Ich bin Paul. Wie heißen Sie? Then change line 12 to: Freut mich, Greta. (en: "Nice to meet you, Greta.")
