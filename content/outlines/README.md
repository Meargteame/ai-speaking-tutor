# Course outlines

One shared spine of situations (`spine.json`), and one outline per language.
The drafter (`npm run content:draft`) reads the language's outline, so a new
course no longer copies Spanish.

These outlines are AI-written from the research in `reports/`. **A fluent
speaker of each language should check them before lessons are generated.**

## Rules

- The spine has 25 slots in four sections. Slots 1–13 are A1, 14–25 are A2.
- Each slot fixes the situation, what the learner can do, the checkpoint type,
  the character, the icon and the lesson themes.
- Each language owns its grammar, phrases and titles. A unit may move up to 2
  places, within its level.
- A language may add units of its own (`"slot": null`). German has 4 and
  Japanese 7.
- Slot 25 is "Keep talking": coping when stuck. No course is built around an exam.
- Can-dos are in our own words. Don't copy text from the CEFR or an exam syllabus.

## How much is written

| Course | Units (A1/A2) | Detail |
|---|---|---|
| `fr`, `it` | 25 (13/12) | grammar, guide points, checkpoint, lessons with anchor phrases |
| `de` | 29 (15/14) | the same, written by AI, to be read by a German speaker |
| `es` | 25 (13/12) | grammar order only (the lessons are live) |
| `pt-br` | 25 (13/12) | the same, written by AI, to be read by a Brazilian speaker |
| `pt-pt` | 25 (13/12) | the same, written by AI, to be read by a speaker from Portugal |
| `en` | 25 (13/12) | grammar order only |
| `ja` | 32 (15/17) | grammar order only |

Add a course's lesson detail when it is about to be built. The drafter stops at
a unit that has none.

### Japanese kana track

Runs beside the units and never blocks speaking: hiragana first (with slots
1–7), then katakana (slots 8–13). Kanji appear as whole words with their
reading, for recognition only. The learner chooses romaji, kana, or kanji with
furigana.

## What is live

The Spanish and French courses follow their outlines: the same unit titles,
lesson themes and checkpoint characters, and in French the anchor phrases too.
`tests/outlines.test.ts` checks this, so change the outline and the course
together.

New and reworded lines have no recording until `npm run audio` is run. Until
then the app reads them with the browser's voice.

## Before lessons can be generated for a new language

- A course pack: `CourseId`, a `PROFILE` entry in `scripts/contentRules.ts` and
  `src/lib/courses/<id>/`.
- Japanese: answer matching based on kana (`norm()` in `src/lib/textNorm.ts`
  removes all Japanese text).
- English: a phrase type with a meaning in each learner language.
