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
| `es` | 25 (13/12) | grammar order only (the lessons are live) |
| `pt-br`, `pt-pt`, `en` | 25 (13/12) | grammar order only |
| `de` | 29 (15/14) | grammar order only |
| `ja` | 32 (15/17) | grammar order only |

Add a course's lesson detail when it is about to be built. The drafter stops at
a unit that has none.

### Japanese kana track

Runs beside the units and never blocks speaking: hiragana first (with slots
1–7), then katakana (slots 8–13). Kanji appear as whole words with their
reading, for recognition only. The learner chooses romaji, kana, or kanji with
furigana.

## Where `fr.json` differs from the live French course

The live French course follows the Spanish grammar order. The outline is the
better order for French and has **not** been applied: no lesson or recording has
changed.

| Topic | Live course | Outline |
|---|---|---|
| Numbers 70–99 | no lesson teaches them | Unit 4 |
| "Je vais" + action for plans | Unit 18 | Unit 5 (again in 18) |
| Past with j'ai | Unit 17 | from Unit 11 |
| Past with je suis | from Unit 17 | Unit 19 |
| Unit 25 | "Putting it all together" | "Keep talking" |

Spanish is the same course as `es.json` except Unit 25, which the app calls
"Putting it all together".

## Before lessons can be generated for a new language

- A course pack: `CourseId`, a `PROFILE` entry in `scripts/contentRules.ts` and
  `src/lib/courses/<id>/`.
- Japanese: answer matching based on kana (`norm()` in `src/lib/textNorm.ts`
  removes all Japanese text).
- English: a phrase type with a meaning in each learner language.
