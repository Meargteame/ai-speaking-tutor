# Unit 1: review notes

Read these before applying `content/drafts/de/unit-1.json`. The draft checks are automatic; the review is Claude's, so check it too.

## Must fix (blocks applying)
None.

## Automatic checks
None.

## Review
The German is correct, natural and standard German of Germany throughout, and the guide explanations are accurate. The main fix is the checkpoint keys: they reject short correct answers, most importantly bare country names from the learners’ own countries. After that fix, the unit is ready for a speaker’s final read.

### Errors
- **Checkpoint, turn 4 (keys):** A short answer with only the country name, like “Brasilien.”, “Vietnam.” or “Indonesien.”, contains none of the keys, so it is marked wrong. Lesson 3’s ask accepts a bare country, and these are the learners’ own countries.
  Fix: Change keys to: ["aus","komme","mexiko","england","brasilien","indonesien","vietnam","deutschland"]

### Suggestions
- **Checkpoint, turn 3 (keys):** A bare name, such as “Anna.” or “Maria.”, matches no key, so it is rejected. Lesson 2’s ask accepts a bare name with "_". This is inconsistent with the lesson, and a nervous learner may simply say their name.
  Fix: Add "_" to the keys if keys support the wildcard. If they do not, change the note to: “Say a full sentence: “Ich heiße …” or “Ich bin …”.”
- **Lessons 2, 3 and 5, ask accept lists:** The patterns "_" and "_ _" match any answer, because a pattern matches anywhere in the answer. Every other pattern in these lists is then redundant, and an answer to the wrong question still passes (for example, “Ich komme aus Mexiko” to “Wie heißt du?”).
  Fix: Remove "_ _". Keep "_" only if any answer should pass; otherwise remove it as well and rely on the full patterns.
- **Lesson 1, tip:** In the respelling “MOR-gen”, an English speaker may read “gen” as “jen”, as in “gentle”, and stress a full English r.
  Fix: Change “GOO-ten MOR-gen” to “GOO-ten MOR-gun”.
