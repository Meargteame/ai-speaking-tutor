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
| `en` | 25 (13/12) | guide point (a pronunciation problem), checkpoint, lessons with anchor phrases, written by AI, to be read by an English speaker |
| `ja` | 32 (15/17) | grammar, guide points, checkpoint, lessons with anchor phrases (house romaji; to be read by a Japanese speaker) |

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
- English: taught in each learner's own language. The base-language setting, data model and drafter option (`--base <code>`) exist; applying translated text to the course is pending. See `base-language.md`.

### Japanese house romaji

Phrases in `ja` are written in romaji, so every exercise works on words as it
does for the other courses. The voice is given kana (`romajiToKana` in
`src/lib/textNorm.ts`), and `norm()` reads kana a learner types or says into
the same romaji. Rules: modified Hepburn, one space between words (-san, -jin
may use a hyphen), particles as pronounced (wa, e, o), a long o that is おう is
ō, every other long vowel is doubled (koohii, okaasan, juu, keeki), ん before a
vowel or y is n', っ doubles the next consonant (ち gives tch: sandoitchi). No
ā, ī, ū or ē. Whole-word matching of spoken kana (which has no spaces) is
approximate: see the comment in `textNorm.ts`.
