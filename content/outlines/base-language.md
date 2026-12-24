# Base language: teaching English in the learner's own language

Every other Talkly course is taught in English: the `en` field of a phrase, the
explanations, hints, guides and checkpoint notes are English. The English course
(`en`) is taught to speakers of Spanish, French, Italian, German and Portuguese,
so those texts must come in the learner's own language, the **base language**.

The friend's final design for this is not available yet. This is the smallest
safe version. Nothing about the existing courses changes.

## What is built

- **Data model** (`src/lib/baseLanguage.ts`): `BaseLang` = `es | fr | it | de | pt-br`,
  `DEFAULT_BASE` = `es`, and `meaningOf(phrase, base)`. A phrase may carry
  `tr?: { es?: string; fr?: string; ... }`; with no `tr` (every other course) the
  existing `en` text is used. In the English course `es` holds the English phrase,
  as `es` always holds "the phrase in the course's language".
- **Setting** (`src/lib/baseStore.ts`, shown in Settings > Learning only when the
  course is English): kept on the device in `localStorage` key `talkly-base`.
  Only the English course reads it.
- **Content, today**: English units are drafted with English explanations. The
  `en` field of a phrase is a short plain-English gloss, and `tip`, `goal`,
  `scene`, guide notes, etc. are plain English.
- **Drafter** (`scripts/draft-unit.mts`): `npm run content:draft -- --course en --base es <n>`
  takes the existing English draft of unit n and writes its explanation fields
  (the `ENGLISH` set in the script: en, tip, title, goal, canDo, scene, headline,
  label, doneWhen, intro, text, note, who, replyEn...) in Spanish, to
  `content/drafts/en/base-es/unit-n.json`. English lines the learner reads or says
  are untouched. Works for any of the five bases.
- **Prompts**: the drafter and reviewer say "speakers of Spanish, French, Italian,
  German and Portuguese" for the English course instead of "English speakers".

## Spanish drafts

All 25 units have a Spanish draft in `content/drafts/en/base-es/` (made with `--base es`, not yet read by a Spanish speaker, not yet applied to the course).

## What is pending

1. Applying a base-language draft to the course: a `tr` on phrases, and per-base
   versions of the unit/lesson/guide/checkpoint/scenario/drill/phrasebook texts,
   chosen with `useBase()`. The app screens still show the `en` fields.
2. The base language synced to the account (like the `course` area).
3. A first-run choice of base language when someone starts the English course.
4. Reviewing the translations with a native speaker of each base.
5. Recorded audio is English only and does not depend on the base.
6. UI labels ("Check", "Continue"...) stay in the app's own interface language
   (`src/lib/i18n`); nothing here changes them.

## Product decisions made

- English is American English (en-US).
- `es` stays the field name for the course's own language, as in every course.
- Spanish is the default base and the first one to translate.
- The base language is a per-device setting for now, not a per-course progress field.
- Pronunciation problems are written for the five base languages together (th,
  short and long vowels, final consonants, -ed, word stress, the schwa, h, r).
