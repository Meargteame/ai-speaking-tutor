# Review, vocabulary practice, and translator and reference tools in language-learning apps (status as of 2026-12-12)

Legend used throughout: **[HAVE]** means our app already has the feature; **[NEW]** means it does not. I checked our app's current behaviour in the code:
- Review intervals are `[1, 3, 7, 21]` days (`src/lib/mock/course.ts`).
- A miss resets a card to stage 0. Due cards are sorted weakest first, and "Practise anyway" takes the 10 weakest cards by stage, then by misses (`src/lib/progressStore.ts`, `src/components/learn/ReviewScreen.tsx`).
- The translator prompt asks Claude for "natural, everyday Spanish (as spoken in Spain) for a beginner learner" and for "the Spanish translation only: no quotes, no explanations, no alternatives" (`src/app/api/translate/route.ts`).

Sources marked "(search excerpt)" are pages that blocked direct fetching or that I saw only through search-result summaries. Treat them with more caution than pages I fetched and read.

## 1. How do apps schedule review and show memory strength?

### Takeaway
Apps use two kinds of scheduling:
- **Fixed interval ladders:** Babbel (next day → 4 → 7 → 14 → 60 days → 6 months), Clozemaster (1 → 10 → 30 → 180 days), Pimsleur's pre-recorded "graduated intervals", and our own 1 → 3 → 7 → 21 days.
- **Adaptive models that predict recall for each learner and item:** Duolingo's half-life regression and later Birdbrain, Busuu's AI strength levels, Lingvist, and Anki's FSRS.

Strength is shown in coarse buckets: Busuu's Weak/Medium/Strong, Clozemaster's % mastered, and Duolingo's former 4-bar skill meters. Duolingo retired its strength meters and its "practise weakest words" button. Its 18 Feb 2026 guide says the Practice tab (Mistakes, Words, Speak, Listen) is now free for all learners; it used to be a Super perk.

### Cited Findings

#### Duolingo
- **Practice tab, Duolingo's own guide dated 18 Feb 2026:**
  - On access: "for the first time, we've made these practice sessions available to all learners, for free!"
  - Mistakes: "Review previous mistakes, so they won't trip you up next time." The example shows a set of 10 mistakes.
  - Words: "Study recommended words to bolster your vocabulary." The example shows 58 French words, a 10 XP session, and exercises that match words to their English meanings.
  - Speak: repeat sentences after a character using the microphone. Listen: answer audio-only prompts.
  - Stories, Radio and Adventures can be revisited. Max subscribers can also review Video Call and Roleplay sessions.
  - Learners open it from the barbell icon. It covers all courses on iOS and Android.
  - The article does not say how words or mistakes are selected.
  - [Duolingo blog: Guide to the Practice tab (18 Feb 2026)](https://blog.duolingo.com/guide-to-duolingo-practice-hub/)
- **CHANGED (Feb 2026):** The Practice Hub used to be a Super (paid) feature. A Duolingo post presented it as a Super feature, and Words was added to the hub's collections in August 2023 (search excerpts). — [Duolingo blog (PT): post presenting the new Practice Hub ("Central da Prática") as a Super feature](https://blog.duolingo.com/recurso-incrivel-do-super-conheca-a-nova-central-da-pratica/); [Duolingo blog (KO) guide](https://blog.duolingo.com/ko/guide-to-duolingo-practice-hub)
- **CHANGED:** Duolingo made "Explain My Answer", an in-lesson feedback feature, "free for all Duolingo learners" shortly before Feb 2026. — [Duolingo blog (18 Feb 2026)](https://blog.duolingo.com/guide-to-duolingo-practice-hub/)
- **RETIRED: strength meter and "Practice weakest words":**
  - A fan wiki calls the skill strength meter "a discontinued feature" and says "The 'Practice weakest words' button is also no longer available" (search excerpt). — [Duolingo Wiki](https://duolingo.fandom.com/wiki/File:Strengthen-skills.png)
  - Duolingo's own post on the redesigned home screen (the path) says "Practice is built into your path (so you won't have to worry about jumping around or going back to 'cracked' skills)". — [Duolingo blog: new home screen design](https://blog.duolingo.com/new-duolingo-home-screen-design/?lang=en)
  - A UX review reports that the word list is gone from mobile, and that clicking a word on web no longer shows its definition or example sentences. — [UX Planet](https://uxplanet.org/duolingo-ux-breakdown-1-year-of-daily-use-a290f461de2d)
- **How the original strength meters worked (2016 paper):**
  - After a lesson, all of its target words enter a "student model".
  - Meters "represent the average probability that the student can, at any moment, correctly recall a random target word from the lessons in this skill". Four bars meant "golden"; fewer bars meant the skill "has grown stale".
  - Tapping a skill started practice targeting "her weakest words". Practice sessions were "identical to lessons, except that the exercises are taken from those indexed with words ... due for practice according to student model".
  - At launch Duolingo used a Leitner variant. It was replaced because of "student complaints that the Leitner-based skill meters did not adequately reflect what they had learned."
  - [Settles & Meeder 2016, ACL](https://aclanthology.org/P16-1174.pdf)
- **Half-life regression (HLR):**
  - Recall probability is p = 2^(−Δ/h), where Δ is the time since the word was last practised and h is its half-life.
  - The half-life is estimated as ĥ = 2^(Θ·x). The feature vector x combines "interaction features" (counters of each student's practice history with each word) with about 20k "lexeme tag" indicator features for word difficulty.
  - The Pimsleur and Leitner methods are "special cases" with "fixed, hand-picked weights".
  - [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **Birdbrain (IEEE Spectrum, 5 Feb 2023):**
  - It predicts how likely a learner is to answer a given exercise correctly, from the exercise's difficulty and the learner's proficiency. A session generator uses this to pick exercises at "the edge of their ability".
  - The opening lesson includes "a review of recently missed words and concepts".
  - V1 (2020) used an IRT/Elo-like logistic regression. V2 uses an LSTM with a 40-dimension ability vector per learner, and Duolingo fully switched to it in May 2022.
  - Scale is about 1 billion exercises a day.
  - Controlled tests showed gains in engagement and learning, but the article gives no figures.
  - [IEEE Spectrum](https://spectrum.ieee.org/duolingo)
- **User complaint (2023):** a paying user said "Practice your words" kept featuring "the same exact handful of words" from early in the course. — [Ask MetaFilter](https://ask.metafilter.com/375496/The-Duolingo-Practice-your-Words-feature-reviews-same-early-words)

#### Babbel
- **Intervals:** a word answered correctly the first time is "scheduled for review the next day". With further correct answers the gap grows to "four days, seven days, 14 days, 60 days and then six months".
  - The page calls the activity a "Vocab workout" and says Babbel "isn't just a spaced repetition app".
  - It gives no Babbel-specific effectiveness data and does not say what happens after a wrong answer.
  - [Babbel: spaced repetition page (© 2026)](https://www.babbel.com/spaced-repetition-language-learning)
- **Help Center (search excerpts; direct fetch returned 403):** "Every time you complete a lesson, new vocabulary will be added to your Review manager". The intervals match the page above. There are four review methods:
  - Flashcards: recall the translation, then turn the card over to check.
  - Writing: type the words or phrases to remember and spell them.
  - Speaking: "repeat the learnt word or phrase out loud".
  - Listening.
  - [Babbel Help: Review](https://support.babbel.com/hc/articles/205600228); [Babbel Help: Memorizing vocabulary](https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary)

#### Busuu
- **Review section (search excerpts; help pages returned 403):**
  - "Only Premium subscribers have full access to the Review section".
  - In the app, learners pick Vocabulary from a slider at the top of the Review tab; on web it is the default.
  - They filter by strength with **Weak / Medium / Strong** buttons, then start a quiz on that set.
  - Words can be saved to favourites "so you can review them more often regardless of the algorithm".
  - Placement tests can mark earlier-level words as mastered.
  - [Busuu Help: How can I review my vocabulary](https://help.busuu.com/hc/en-gb/articles/16941990776593-How-can-I-review-my-vocabulary); [Busuu Help: review specific words](https://help.busuu.com/hc/en-gb/articles/16941530623249-How-do-I-review-specific-words-in-Vocabulary-Review)
- **Strength levels:** "Busuu's AI will assign a strength level to words and phrases, showing how well you understand them based on quiz and exercise results", and it "will then feature the terms you need the most help with in review sessions" (search excerpt). — [Busuu: Vocabulary trainer](https://www.busuu.com/en/how-to/vocabulary-trainer)
- **"Smart Review":** an older App Store listing describes it as saving the grammar and vocabulary learnt in lessons in one place (search excerpt). — [Busuu App Store listing](https://apps.apple.com/kz/app/id379968583)

#### Memrise
- **CHANGED (2025): "new experience".** The page was updated 17 Sep 2025, with a gradual rollout to existing users starting "end of October".
  - **Removed:** Points (progress is now measured by "words learned and how ready users are to use them"), the Mini-Player, and Scenarios (replaced by Wordlists).
  - **Added:** My Lessons (still spaced repetition and native-speaker videos, with more speaking), Wordlists (organised by goal), My Words (a personal dictionary of learned words for practice on demand), and My Activities (tracks words learned, "words heard in real content", and words spoken aloud).
  - PRO subscribers keep access.
  - [Memrise: new experience](https://explore.memrise.com/new-experience)
- **Changelog (updated 29 Nov 2025, search excerpt):** "Everything you have previously learned will appear in the 'Review' section, including Difficult Words and Speed Review." — [Memrise blog: Changes to the Memrise app](https://www.memrise.com/blog/changes-to-the-memrise-app)
- **Older help doc:** Difficult Words collects words you got wrong and caps a session at 20 words. This may be out of date. — [Memrise help (older)](https://memrise.zendesk.com/hc/en-us/articles/360015887577)
- **Jan 2026, unofficial:** a support reply on a complaints site calls Difficult Words a Pro feature and mentions "Quick Review". — [Sikayetvar](https://www.sikayetvar.com/en/memrise-us/how-can-i-change-the-difficulty-level-or-review-previously-learned-words-in-memrise-q-31668)

#### Lingvist
- Lingvist's blog says its designers took memory researchers' findings into account when building the algorithm. — [Lingvist blog](https://lingvist.com/blog/spaced-repetition-in-learning/)
- Reviews describe an algorithm that "optimises everything for your learner profile" rather than using fixed delays, with all answers acting as inputs. One reviewer found it "a little bit frustrating, waiting for the spaced repetition algorithm to sort things out" at first. The Actual Fluency review discloses that Lingvist paid a sponsorship fee. — [Actual Fluency](https://actualfluency.com/?p=8215); [FluentU Lingvist review](https://www.fluentu.com/blog/lingvist-review/)

#### Anki (SM-2 vs FSRS)
- **FSRS in Anki:**
  - It is supported in Anki 23.10+, AnkiMobile 23.10+ and AnkiWeb, and in AnkiDroid 2.17+.
  - "Desired retention" is "the proportion of cards recalled successfully when they are due". The default is 90%, and the manual advises staying below 97%. "Higher retention leads to shorter intervals and more reviews per day."
  - Learners should optimise parameters about monthly, use separate presets for decks of different difficulty, and "Do not change the parameters manually or copy them from someone else".
  - Low review counts (under a few hundred) are a common cause of poor fit.
  - FSRS "can adapt to almost any habit, except for one": pressing Hard instead of Again when you forget.
  - [Anki Manual: Deck options](https://docs.ankiweb.net/deck-options.html)
- **Anki FAQ:** "preliminary tests seem to indicate" FSRS is "roughly on par with SM-17". — [Anki FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)
- **Open benchmark (Expertium):**
  - Data: 9,999 Anki collections, about 350M reviews after filtering (out of about 727M).
  - FSRS-6 beats Anki SM-2 for 99.6% of users. The caveat is that SM-2 does not predict probabilities, and "There is no way to have a truly fair, no caveats, comparison between FSRS and SM-2."
  - FSRS-6 beats FSRS-5 for 88.2% of users. Optimised parameters beat defaults for 84.3%.
  - The neural RWKV model beats FSRS on all metrics.
  - HLR scores an AUC of 0.6333, above the 0.54 that Duolingo reported. AUC is low for all spaced-repetition algorithms.
  - The page is marked "(UNFINISHED)" and mentions Anki 25.06 and an upcoming "FSRS-7 is the final version".
  - [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- **Fewer reviews (2022 simulation, not live):** a simulator post said FSRS needed roughly half the repetitions of Anki's SM-2. — [Anki forums](https://forums.ankiweb.net/t/update-simulator-for-fsrs-to-compare-with-ankis-built-in-scheduler/23793)
- **Implementations:** the fsrs4anki README points to "Awesome FSRS" for implementations in other programming languages. — [fsrs4anki README](https://github.com/open-spaced-repetition/fsrs4anki)

#### Clozemaster
- The default intervals are "1 day, 10 days, 30 days, and 180 days based on how many times a sentence is answered correctly in a row".
- A wrong answer at any point sends the sentence back to 0% mastered. A 100%-mastered sentence "will continue to come up for review every 180 days" while it is answered correctly.
- Custom intervals are a Pro feature. An opt-in setting lets the interval keep growing at 100%.
- [Clozemaster FAQ](https://www.clozemaster.com/faq); [Clozemaster Pro](https://clozemaster.com/pro); [Clozemaster docs: review intervals](https://docs.clozemaster.com/article/40-how-do-i-change-review-interval-settings); [Clozemaster forum](https://forum.clozemaster.com/t/the-100-learned-issue-and-suggested-solutions/9655/29)

#### Speak
- **Winter 2025 release:** "new vocab side quests", described as "bite-sized lessons ... tailored to what you're learning now", plus unit refreshers. — [Speak blog: winter 2025](https://www.speak.com/blog/winter-2025)
- **Third-party reviews disagree (search excerpts):**
  - One describes matching and fill-in exercises drawn from recent sessions, working as "a light flashcard system".
  - Another says the Review tab "simply offers Speaking Drill-style exercises", and that saved phrases go to a Phrasebook with no long-term retention tracker.
  - "Made for You" lessons need a completed Free Talk first. Premium allows 3 custom lessons a day; Premium Plus is unlimited.
  - I could not check which of the two pages makes which claim: [LanguaTalk Speak review (2026)](https://languatalk.com/blog/speak-app-review/); [Headway Speak review](https://makeheadway.com/blog/speak-app-review/)

#### Pimsleur
- **Original method:** "graduated-interval recall", in which new vocabulary is tested "at exponentially increasing intervals". The schedule "is pre-recorded and cannot adapt to the learner's actual ability". — [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **App:**
  - Digital flashcards ("Just listen and respond as you hear and see the words"), Quick Match and Speed Round games, and Reading Lessons.
  - These are listed as part of the Premium/All Access tier, and not all features exist for every language.
  - There is no public description of how flashcards are scheduled.
  - [Pimsleur.com](https://pimsleur.com/); [Pimsleur App Store listing](https://apps.apple.com/us/app/pimsleur-language-learning-app/id1405735469)

#### Others
- **SpanishDict:** "Quizzes on thousands of words, using spaced repetition and personalizable settings". — [SpanishDict App Store listing](https://apps.apple.com/us/app/spanishdictionary-com-learning/id332510494)
- **Google Translate Practice (beta):** a progress icon tracks daily progress, and each completed activity earns a "daily activities star". — [Google Translate Help: Practice](https://support.google.com/translate/answer/16475590?hl=en)

### Inferences
- **Scheduling comparison** (sources cited above):

| Product | Type | Intervals / target | Strength shown to learner | Our status |
|---|---|---|---|---|
| Our app | Fixed ladder; a miss resets to stage 0 | 1 → 3 → 7 → 21 days, then 21 days forever | "Missed last time" / "Learned" chips, an interval ladder, and "phrases mastered" (stage ≥ 2) | [HAVE] |
| Babbel | Fixed ladder | next day → 4 → 7 → 14 → 60 days → 6 months | Not verified | — |
| Clozemaster | Fixed ladder; a miss resets to 0% | 1 → 10 → 30 → 180 days; optional growth after that | % mastered (0–100%) | — |
| Leitner (Duolingo at launch) | Boxes; promote on correct, demote on wrong | 1, 2, 4, 8, 16 days in the paper's figure | Skill bars | — |
| Duolingo HLR (2016) / Birdbrain | Adaptive per learner and word | Predicted recall p = 2^(−Δ/h) | 4-bar skill meters (now retired); the Practice tab picks "recommended" words | — |
| Busuu | Adaptive ("AI" strength) | Not published | Weak / Medium / Strong filter | [NEW] filter |
| Anki FSRS | Adaptive per user (optimiser) | Targets desired retention (default 90%) | Not covered in this research | [NEW] |

- **Our ladder stops at 21 days.** Mature phrases keep returning every 3 weeks and never graduate, while Babbel goes to 6 months and Clozemaster to 180 days. Adding 60-day and 180-day stages is a cheap change consistent with the spacing evidence (see Q6).
- **Lapses.** Resetting to stage 0 on a miss matches Clozemaster. Leitner instead demotes to a shorter box, so one slip in a long-known phrase costs less. Dropping a card one or two stages is an option for [NEW] stages beyond 21 days.
- **Adaptive scheduling.** FSRS is open source with implementations in several languages, so it could run in the browser. But FSRS optimisation is meant to work from a user's own review history (Anki points to "under a few hundred" reviews as a cause of poor fit). For an A1 deck of a few hundred phrases, a fixed ladder may be "good enough" at first. FSRS with default parameters could come later.
- **How to show strength.** Busuu-style buckets map directly onto our stages (0 = weak, 1 = medium, 2–3 = strong). A browsable "My words/phrases" list with a strength badge and filter is [NEW]. Duolingo, Memrise's My Words and Busuu all have one, and Duolingo removed its web version to criticism. Showing "next review in N days" in plain words, as we already do with the ladder [HAVE], is more transparent than an opaque probability meter. Duolingo's 2016 paper records complaints when meters did not "reflect what they had learned".
- **Market signal.** Duolingo made mistakes and words review free in Feb 2026, which suggests these are now basic features rather than premium differentiators.

### Gaps
- **Babbel:** what happens after a wrong answer; whether review is free or subscription-only; whether "Review manager" (help centre) or "Vocab workout" (marketing page) is the current in-app name. The help pages returned 403.
- **Busuu:** the strength algorithm, and whether "Smart Review" is still the product name (help pages blocked).
- **Duolingo:**
  - How the current Words and Mistakes sessions choose items. The Feb 2026 guide does not say.
  - Whether HLR still runs underneath; the 2023 IEEE article does not mention it.
  - The exact dates when strength meters, cracked skills and the web word list were retired. I did not verify these this session; the evidence comes from a fan wiki, a UX blog and an undated Duolingo post.
- **Lingvist:** whether its cards are cloze (fill-in-the-blank) sentences, and its algorithm details. No primary source was found.
- **Memrise:** whether Speed Review keeps its timed, lives-based mechanics after the 2025 redesign.
- **Speak:** an official description of its Review tab.
- **Pimsleur:** how its flashcards are scheduled.

## 2. Which review modes exist, and how are they mixed or chosen?

### Takeaway
Across the apps, the review modes are:
- self-graded flashcards (Anki, Babbel) [HAVE]
- typing or writing (Babbel; Duolingo's typed answers with "diff" feedback)
- speaking or repeat-aloud (Babbel, Duolingo Speak, Pimsleur, Speak) [HAVE]
- listening (Babbel; Duolingo Listen; Google Translate's "tap the words you hear")
- cloze sentences (Clozemaster)
- matching or multiple choice (Duolingo Words, SpanishDict quizzes, Pimsleur Quick Match)
- timed rounds (Memrise Speed Review, Pimsleur Speed Round)
- conjugation drills (SpanishDict)
- AI scenario conversation (Google Translate Practice, Speak)

Modes are mixed in one of two ways. Either the learner picks a mode or filter (Babbel's 4 modes, Busuu's strength filter, Duolingo's separate Mistakes, Words, Speak and Listen tiles), or an algorithm picks exercises by predicted difficulty (Duolingo's Birdbrain, Google's adaptive scenarios). Our review has two modes: reveal, and say it aloud.

### Cited Findings
- **Babbel:** four review methods, all from the same Review manager: flashcards (recall, then flip), writing (type to remember and spell), speaking (repeat aloud), and listening (search excerpt). — [Babbel Help: Memorizing vocabulary](https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary)
- **Duolingo Practice tab modes:** Words (match words to their English meanings), Speak (repeat sentences after a character), Listen (audio-only prompts), and Mistakes (redo earlier mistakes). Each is a separate tile the learner chooses. — [Duolingo blog (18 Feb 2026)](https://blog.duolingo.com/guide-to-duolingo-practice-hub/)
- **Duolingo feedback on typed answers (2016):**
  - If a known grammatical mistake is detected, the learner gets "an explanation in plain language".
  - Otherwise Duolingo shows "a 'diff' of the student's response with the closest acceptable answer in the corpus (using Levenshtein distance)".
  - Each lesson "continues until the student masters all of the target words being taught in the session".
  - [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **Duolingo exercise choice:** Birdbrain's predictions let the session generator choose exercises that keep learners engaged "while still challenging them at the edge of their ability". — [IEEE Spectrum (Feb 2023)](https://spectrum.ieee.org/duolingo)
- **Google Translate Practice:**
  - Listening: "Play a short audio clip in the target language, then select the words that appear in the story", and make the next round harder or easier.
  - Speaking: hold a conversation with the AI to complete assigned tasks.
  - Scenarios are generated from the level and motivation the learner chooses, or the learner creates their own.
  - [Google Translate Help](https://support.google.com/translate/answer/16475590?hl=en)
  - The launch post says scenarios "adapt to your skill level" and speaking practice comes "with hints available when you need them". — [Google blog (26 Aug 2025)](https://blog.google/products/translate/language-learning-live-translate/)
- **Memrise:** after the 2025 redesign, Review holds Difficult Words and Speed Review, and My Lessons includes pronunciation practice and sentence building. — [Memrise blog](https://www.memrise.com/blog/changes-to-the-memrise-app); [Memrise new experience](https://explore.memrise.com/new-experience)
- **Pimsleur:** flashcards ("listen and respond as you hear and see the words"), plus Quick Match and Speed Round games. — [Pimsleur.com](https://pimsleur.com/); [Pimsleur App Store](https://apps.apple.com/us/app/pimsleur-language-learning-app/id1405735469)
- **SpanishDict:**
  - The App Store listing mentions vocabulary quizzes with spaced repetition and "Interactive practice questions for any verb and tense" (conjugation drills). — [SpanishDict App Store listing](https://apps.apple.com/us/app/spanishdictionary-com-learning/id332510494)
  - The help centre said word-list quizzes can be answered "either by writing your answers or doing multiple choice", and that each conjugation page links to a Conjugation Drill (search excerpt; the page now returns 404). — [SpanishDict Help](https://help.spanishdict.com/article/202-resources-on-spanishdictionarycom)
  - Free accounts can do themed vocabulary quizzes and conjugation drills. — [FluentU SpanishDict review](https://fluentu.com/blog/reviews/spanishdict)
- **Reverso:** "Flashcards and quizzes" are built from your search history and favourites, and version 18.4 added "learning activities". — [Reverso App Store listing](https://apps.apple.com/us/app/reverso-translate-and-learn/id919979642)
- **Clozemaster:** practice is sentence-based fill-in-the-gap (cloze), scheduled per sentence. — [Clozemaster FAQ](https://www.clozemaster.com/faq); [StoryLearning Clozemaster review](https://storylearning.com/clozemaster-review)
- **Anki:** self-grading with Again, Hard, Good and Easy. — [Anki Manual](https://docs.ankiweb.net/deck-options.html)
- **Speak:** vocabulary "side quests" tailored to the current material. — [Speak blog: winter 2025](https://www.speak.com/blog/winter-2025)
- **Speak (third-party):** a Review tab of Speaking Drill-style exercises, plus matching and fill-in exercises (the two reviews disagree). — [LanguaTalk](https://languatalk.com/blog/speak-app-review/); [Headway](https://makeheadway.com/blog/speak-app-review/)

### Inferences
- **Modes catalogue for our review screen.** Everything below runs in a browser. Speech recognition support varies by browser; our app already handles that.

| Mode | Who has it | Learner steps | Free/paid elsewhere | PWA-feasible | Ours |
|---|---|---|---|---|---|
| Reveal flashcard (self-graded) | Babbel, Anki, Pimsleur | See the prompt → recall → flip → mark right or wrong | Anki free; Babbel paid | Yes | [HAVE] |
| Say it aloud (speech recognition) | Babbel, Duolingo Speak, Pimsleur, Speak | See English → say the Spanish → auto-scored | Duolingo free since Feb 2026 | Yes (browser support varies) | [HAVE] |
| Listen first (hear Spanish → give meaning or pick words) | Babbel, Duolingo Listen, Google Translate Practice | Play audio → choose meaning or tap words heard | Duolingo free; Google beta | Yes (text-to-speech) | [NEW] |
| Type it (spelling and accents) with diff feedback | Babbel writing, Duolingo | See English → type the Spanish → see the diff and the correct answer | Babbel paid | Yes | [NEW] |
| Cloze in the lesson's sentence | Clozemaster, Lingvist (format unverified) | See the sentence with a gap → fill it | Clozemaster free + Pro | Yes | [NEW] |
| Matching / multiple choice (warm-up) | Duolingo Words, SpanishDict, Pimsleur Quick Match | Tap pairs or pick 1 of 4 | Mostly free | Yes | [NEW] |
| Timed speed round | Memrise Speed Review, Pimsleur Speed Round | Answer as many as possible before the timer ends | Pimsleur Premium | Yes | [NEW] |
| Conjugation drill | SpanishDict | Pick a verb and tense → fill in the forms | Free | Yes | [NEW] |
| "Mistakes" review (redo exact misses) | Duolingo Mistakes, Memrise Difficult Words | Replay recently missed items | Duolingo free | Yes | Partly [HAVE]: missed phrases come back first, and "Practise anyway" picks the weakest |

- **Choosing modes.** Choose the mode by the card's stage instead of making the learner pick. Use easier recognition (listen-and-choose, matching) at stages 0–1 and harder production (say it, type it, cloze) at stages 2–3. This follows Birdbrain's "edge of ability" principle and the testing-effect evidence in Q6. Babbel-style manual mode choice can stay as an option.
- **Typed answers.** Grade accents leniently but show them (for example, accept "esta" for "está" but highlight the accent). Duolingo's Levenshtein "diff" is a proven pattern for this.
- **Timed rounds.** They suit warm-ups for confident learners. I found no evidence on whether they help or deter A1 adults, so they should stay optional.

### Gaps
- No app publishes data comparing how different mode mixes affect retention.
- **Babbel:** exactly how the listening mode works (one third-party excerpt says it is multiple choice, which I could not verify), and whether Babbel ever mixes modes automatically.
- I did not search for research comparing productive and receptive retrieval for L2 vocabulary.

## 3. How do apps capture words from outside lessons and turn them into practice?

### Takeaway
The usual pattern is "tap to translate, auto-save, review later as flashcards":
- Reverso saves your searches with examples and audio, then builds flashcards and quizzes from them.
- Readlang saves every word you translate while reading.
- Language Reactor saves words from Netflix and YouTube subtitles, with learning stages and flashcards, and exports to Anki or CSV. Users often complain about the export.
- Toucan (by Babbel) swaps target-language words into pages you browse and lets you save them. Its listing describes no spaced repetition.
- Memrise now tracks "words heard in real content".
- Google Translate's Practice help page does not mention using your saved translations.

Our "Save to review" button on the translator belongs to the same family [HAVE]. It saves the English and Spanish pair only: no context sentence, no source tag, and no word-level saves.

### Cited Findings
- **Reverso:**
  - Favourites phrasebook and search history (history works offline).
  - "Flashcards and quizzes based on your search history and favorites".
  - Custom vocabulary lists built from chosen examples, usable offline.
  - Text can be sent from other apps through the iOS Share menu.
  - Version 18.4 added picture translation with OCR, voice search and "learning activities". It was released about 3 days before this check (around early Dec 2026); v18.3 is dated Nov 10.
  - Free with ads. Premium costs €4.99 a month (7-day trial) or €39.99 a year, and Lifetime Access is $99.99. Rated 4.7/5 from 3.7K ratings.
  - [Reverso App Store listing](https://apps.apple.com/us/app/reverso-translate-and-learn/id919979642)
- **Reverso (search excerpt):** each word is saved automatically with its translation, examples and audio, for review as a list or as flashcards. It also offers "custom flashcards and quizzes using the exact sentence from your text". — [Reverso Context](https://context.reverso.net/translation/)
- **Readlang:**
  - Click any word or phrase on a page to translate it. "Every word you translate is saved for flashcard practice."
  - Free accounts get unlimited single-word translations, 10 phrase translations a day (up to 6 words each), and 10 AI explanations a day.
  - Premium costs $6 a month or $48 a year: unlimited use, phrases up to 12 words, better AI, book-specific flashcard practice and export, and high-quality voices. Premium Plus costs $15 a month or $120 a year.
  - It runs as a web reader, a Chrome extension and an iOS app.
  - It claims "over 550,000 people have translated over 53 million words from more than 521,000 texts". It offers testimonials only, no controlled study.
  - [Readlang](https://readlang.com/)
- **Language Reactor:**
  - A forum thread titled "Update: Learning stages, flashcards, All Words panel, PhrasePump, API" shows that these features were added. — [LR forum](https://forum.languagelearningwithnetflix.com/t/update-learning-stages-flashcards-all-words-panel-phrasepump-api/7991?page=7)
  - Official export help. — [Language Reactor help: export](https://languagereactor.com/help/export)
  - A community guide lists five export formats: Print, Excel, Anki, CSV and JSON. — [LR forum: How to Export (Guide)](https://forum.languagelearningwithnetflix.com/t/how-to-export-guide/19596)
  - Users call the Anki export "completely broken" and "hard to set up", and report that the word itself is missing from exports. — [LR forum: Anki Export/Import](https://forum.languagelearningwithnetflix.com/t/anki-export-import/7422/18); [LR forum: export saved words](https://forum.languagelearningwithnetflix.com/t/how-do-i-export-saved-words-actually-including-the-words/24938)
  - A review roundup describes dual subtitles and a pop-up dictionary on Netflix and YouTube (vendor blog). — [Lingopie: best Chrome extensions](https://lingopie.com/blog/best-chrome-extensions-for-language-learning/)
- **Toucan by Babbel:**
  - On each site you visit it "swaps certain words and phrases into your target language" so you can infer their meaning from context.
  - "Shortcuts" teach phrases for everyday situations.
  - "Extra Practice" mini-sessions appear on Google, Twitter and Reddit and cover conjugation, grammar and sentence structure.
  - You can save a translation to review later. The listing says Toucan works "instead of quizzes, tests and grades" and describes no spaced repetition.
  - It supports 12 languages, including Spanish, and has about 200,000 users. It was rated **3.5/5 from about 1.4k ratings** when I fetched the listing, and was last updated **15 July 2025** (v2.19.8). The developer is Babbel GmbH. The listing gives no price.
  - [Chrome Web Store: Toucan by Babbel](https://chromewebstore.google.com/detail/toucan-by-babbel-language/lokjgaehpcnlmkebpmjiofccpklbmoci?hl=en-GB)
  - The saved words list can be managed from settings (search excerpt). — [Babbel Help: Toucan browser extension](https://support.babbel.com/hc/en-gb/articles/18269893246738-Toucan-browser-extension)
  - Conflict: a search excerpt reported a 4.6 rating, but the live listing showed 3.5.
- **Anki add-ons:**
  - The "Anki Dictionary" extension advertises one-click export to Anki that captures the context sentence (search excerpt). — [Chrome Web Store: Anki Dictionary](https://chromewebstore.google.com/detail/anki-dictionary/gaccjmdadomgjfnncbcecicngpkfepgg)
  - A free extension saves words from video subtitles together with the sentence and exports them to Anki. — [Anki forums](https://forums.ankiweb.net/t/free-chrome-extension-save-words-from-video-subtitles-with-the-sentence-export-to-anki/71239)
- **Memrise (2025):** My Words is "a personal dictionary of learned words", and My Activities tracks "words heard in real content" and words spoken aloud. — [Memrise new experience](https://explore.memrise.com/new-experience)
- **Google Translate:**
  - The Practice help page links to an article on managing Translate history but does not describe saved translations feeding Practice. — [Google Translate Help](https://support.google.com/translate/answer/16475590?hl=en)
  - TechCrunch reported at launch that Practice "keeps track of goals and words learned" (search excerpt). The help page mentions only daily progress and stars. — [TechCrunch (26 Aug 2025)](https://www.techcrunch.com/2025/08/26/google-translate-takes-on-duolingo-with-new-language-learning-tools/)

### Inferences
- **Capture features for our translator, in rough priority order:**
  1. **[NEW] Save with context.** Store the English prompt, the Spanish output, the date and a source tag ("from translator") on the card, so review can say where the phrase came from. We already store es/en [HAVE].
  2. **[NEW] Save part of a translation.** Let learners save a single word or chunk from a word-by-word breakdown (see Q4), not only the whole sentence. Reverso and Readlang save at word level.
  3. **[NEW] Persistent lookup history, separate from the review deck.** Readlang and Reverso save everything automatically. For A1 learners, keeping an explicit "save" step stops the deck filling with one-off sentences, while still keeping history. In our code the history is the last 10 translations, held in component state (`TranslateScreen.tsx`), so it may not survive a reload. This needs checking.
  4. **[NEW] Daily cap and de-duplication** for saved cards, so translator saves do not swamp the lesson deck.
- **How saved cards are scheduled.** Our saved translations enter the deck at stage 0, due tomorrow (`progressStore.ts`). That matches how missed items are handled and is reasonable for new material.
- **Capturing outside the app.** Every competitor that captures words from the wider web (Toucan, Language Reactor, Readlang, Anki Dictionary) does it with a browser extension, which is a separate product from a PWA. The cheaper PWA options are a paste box (which the translator already is), Android's Web Share Target, and a bookmarklet. I have not verified Web Share Target support for this report.
- **Export.** Export complaints are a recurring pain point with Language Reactor, so a simple CSV export of saved phrases would be cheap goodwill. It matters less at A1.

### Gaps
- Toucan's price, and whether its saved words get any spaced-repetition review.
- Language Reactor's 2026 pricing, its mobile status, and how PhrasePump works today (the forum evidence is mostly older).
- How Google Translate's "Saved" (starred) translations behave now, and whether they feed Practice.
- I found no evidence that reviewing self-captured words beats reviewing curated course vocabulary for A1 learners.
- Whether Web Share Target and similar capture APIs work in installed PWAs on iOS and Android (not researched).

## 4. Which translator and reference tools do Spanish learners rely on, what do they offer, and what would make a learner-focused translator more useful?

### Takeaway
Learner roundups usually recommend pairing a dictionary with a translator: SpanishDict (dictionary, conjugations, examples, pronunciation videos, word of the day, three-engine translator) plus DeepL (natural sentences, clickable alternatives, formality control), with WordReference (forums, regional labels) or Reverso Context (real-world example sentences, flashcards) for nuance.

In 2025–26 Google Translate added two relevant things. In Aug 2025 it launched live two-way conversation translation and a beta Practice mode. On 26 Feb 2026 it added Gemini-powered **alternatives with "when and why to use each" tips**, plus **"Understand"** and **"Ask"** buttons for nuance, tone and regional variants (U.S. and India apps; web "coming soon").

Our translator gives one Spain-Spanish answer, plays it with text-to-speech and can save it to review. Every learner-oriented layer is [NEW]: alternatives, tú/usted, regional variants, literal vs natural, word-by-word breakdown, conjugation, gender, examples, "how do I say…".

### Cited Findings

#### Google Translate
- **Live translate (26 Aug 2025):**
  - Covers 70+ languages, including Spanish. Tap "Live translate", choose the languages and speak. The app "speaks the translation aloud and shows a transcript in both languages".
  - It detects which of the two languages is being spoken and handles pauses, accents and noise.
  - At launch it was available in the U.S., India and Mexico.
  - [Google blog (26 Aug 2025)](https://blog.google/products/translate/language-learning-live-translate/)
- **Practice (beta):**
  - Steps: open the Practice tab → choose the instruction language → choose the language to practise and a level (Basic, Intermediate or Advanced) → describe your motivation → pick or create a scenario.
  - Listening rounds have adjustable difficulty; speaking means an AI conversation with assigned tasks.
  - English speakers can learn French, German, Portuguese or Spanish, and speakers of 11 languages can learn English.
  - It is Android and iOS only, in a limited set of beta countries. The page says "Generative AI is experimental and can be inaccurate." It does not mention a price.
  - [Google Translate Help](https://support.google.com/translate/answer/16475590?hl=en)
  - At the Aug 2025 launch, English speakers could learn only Spanish and French. — [Google blog](https://blog.google/products/translate/language-learning-live-translate/)
  - Android Authority reported more languages being added later (search excerpt; I did not verify the date or list). — [Android Authority](https://www.androidauthority.com/google-translate-practice-duolingo-apk-teardown-3586649/)
- **CHANGED (26 Feb 2026), new nuance features:**
  - Translate "now offers helpful alternatives", especially for idioms and colloquial phrases, with tips on when and why to use each expression.
  - **"Understand"** gives "an overview of the nuances" behind each option.
  - **"Ask"** lets you ask follow-up questions about your situation, such as "ways of saying something in a particular country or dialect".
  - Available in the Android and iOS apps in the U.S. and India, with the web version "coming soon". The post does not mention a price.
  - [Google blog (26 Feb 2026)](https://blog.google/products-and-platforms/products/translate/translation-context-ai-update/)
  - These buttons replaced an earlier "Ask a follow-up" button. Pre-launch coverage of the test listed tone options (formal, casual, simplified), "alternative translations" and "a regional variant". — [PhoneArena](https://www.phonearena.com/news/google-translate-app-more-useful-and-easier-to-use_id174815); [Android Headlines](https://www.androidheadlines.com/?p=1269919)

#### DeepL
- **Formality:** "Automatic" is the default and follows the source text. "Formal" and "Informal" force a tone. Spanish is supported, but for DeepL Pro subscribers only (search excerpt of DeepL support). — [DeepL Support: formality](https://support.deepl.com/hc/en-us/articles/4406432463762); [DeepL: switch between formal and informal in one click](https://www.deepl.com/en/academy/formality-feature)
- **Alternatives:** click a word to see alternatives and tailor the translation. This works across DeepL Translator and DeepL Write, on web, browser extensions, and desktop and mobile apps. — [DeepL: alternatives](https://www.deepl.com/en/features/alternatives)
- **Clarify (Mar 2025):** a Pro feature that flags ambiguous parts of a text and asks the user to clarify. At launch it covered English and German translations, with more planned. It is aimed at business accuracy. — [DeepL press release](https://www.deepl.com/en/press-release/deepl-launches-clarify-introducing-groundbreaking-interactivity-for-superior-business-translations); [The Star (9 Mar 2025)](https://www.thestar.com.my/tech/tech-news/2025/03/09/deepl-announces-interactive-translation-feature-to-039clarify039-context)

#### Reverso Context
- **Examples:** translations are shown "in context" in real sentences "based on data gathered from millions of real-life texts (official documents, movie subtitles, product descriptions)".
- **Other features:**
  - Audio for full example sentences.
  - One-click conjugation with frequency details.
  - Suggestions as you type.
  - A favourites phrasebook, and flashcards and quizzes built from history and favourites.
  - Camera OCR (new in v18.4).
  - Expanded dictionaries in 160 language pairs, with images for 40,000+ meanings.
- **Price:** free with ads. Premium costs €4.99 a month or €39.99 a year, and a user review says the free version limits typed characters.
- [Reverso App Store listing](https://apps.apple.com/us/app/reverso-translate-and-learn/id919979642)

#### SpanishDict
- **Translator:** typed, pasted or dictated text gets results from **three neural machine translation engines**.
- **Dictionary:** "Thousands of Spanish-English entries with translations, examples, regionalisms, and context", available offline.
- **Conjugations:** "any verb in any tense", online or offline, with irregulars and examples, plus conjugation drills.
- **Pronunciation:** "native-speaker videos for tens of thousands of words".
- **Other content:** millions of example sentences, a grammar guide, video lessons, vocabulary quizzes with spaced repetition, and a **Word of the Day**.
- **Price:** the core is free. Premium adds offline vocabulary quizzes, no ads, and downloadable Cheat Sheets and Phrasebooks, at $12.99 a month, $39.99 for 6 months or $59.99 a year.
- **Rating:** 4.8/5 from 203K ratings.
- [SpanishDict App Store listing](https://apps.apple.com/us/app/spanishdictionary-com-learning/id332510494)

#### WordReference
- **App:** bilingual dictionaries for many languages, including English–Spanish, and monolingual Spanish definitions.
- **Forums:** "over 3 million questions and answers".
- **Other tools:** Spanish, French and Italian conjugators, and English and Spanish synonyms.
- **Price and rating:** free, internet required, rated 4.0/5 from 40 ratings (iOS US).
- [WordReference App Store listing](https://apps.apple.com/app/wordreference-dictionary/id515127233)
- **Reviews disagree on audio:**
  - One says available pronunciations "can be played back at different speeds and with different accents". — [All Language Resources](https://www.alllanguageresources.com/wordreference/)
  - Others say the conjugator has no audio. — [Polyglot Club](https://polyglotclub.com/language.php?tool_id=74)
  - A third says the site lacks multimedia. — [Educators Technology](https://www.educatorstechnology.com/2022/11/here-is-why-wordreference-is-great.html)
  - These are low-authority sources, and I could not confirm which page makes which claim.

#### What learners combine
- A roundup recommends "SpanishDict plus DeepL, and add WordReference or Reverso Context whenever you need extra nuance". It describes DeepL as "known for its natural, human-sounding translations", and WordReference for precise entries, collocations, regional labels and an active forum. This is a vendor blog, so treat it as opinion. — [Inklingo blog](https://www.inklingo.app/blog/What-s-the-best-dictionary-or-translation-app-for-Spanish-learners-)

### Inferences
- **Learner-focused translator features.** Each can be produced by asking Claude for structured JSON instead of the current "translation only" reply. All are PWA-feasible: browser text-to-speech for audio, no native APIs needed. All are [NEW] for us unless marked.

| Feature | Precedent | What the learner sees and does | Value at A1 | Ours |
|---|---|---|---|---|
| One natural translation plus audio | All | Type English → see the Spanish → tap play | Core | [HAVE] |
| Save to review | Reverso, SpanishDict | Tap save → the card is due tomorrow | High | [HAVE] |
| Recent translations | Reverso (history and favourites) | Scroll back through earlier lookups | Medium | [HAVE] (last 10; persistence unverified) |
| 2–3 alternatives with "when to use" notes | Google (Feb 2026), DeepL alternatives, SpanishDict's three engines | See the main answer, then "Also: …" with tags such as *casual*, *polite*, *Latin America* | High: shows there is more than one right answer | [NEW] |
| tú / usted (and vosotros / ustedes) toggle | DeepL formality (Pro), Google "Ask" tone | A toggle re-renders the sentence; the changed words are highlighted | High: a core A1 grammar point, and our prompt targets Spain, where vosotros is used | [NEW] |
| Spain vs Latin America variant | Google "Ask" (country or dialect), SpanishDict "regionalisms" | A badge such as "In Mexico you'd say: …" | Medium–high | [NEW] |
| Literal vs natural gloss | Google "Understand" (overview of nuances) is the closest; no direct precedent found | Under the Spanish: a word-for-word English line in grey | High for building intuition | [NEW] |
| Word-by-word breakdown (lemma, part of speech, gender and article, number) | Readlang and DeepL click-a-word; dictionaries | Tap a word → "**la** mesa (f.) table"; save just that word | High (gender and articles are A1 pain points) | [NEW] |
| Verb card (infinitive, present-tense forms, irregular flag) | SpanishDict conjugations and drills, Reverso one-click conjugation, WordReference conjugator | Tap a verb → mini table for yo/tú/él/nosotros/vosotros/ellos | High | [NEW] |
| Example sentence(s) | Reverso (real-world corpus), SpanishDict (millions) | 1–2 simple example sentences using the phrase | Medium | [NEW] |
| Slow audio and per-word audio | SpanishDict pronunciation videos; WordReference speeds and accents (unverified) | Tap the turtle for slow playback; tap a word to hear it | High for speaking-first A1 | [NEW] |
| "How do I say…" situational mode | Google "Ask"; DeepL Clarify (asks clarifying questions; Pro; EN/DE only) | Describe a situation ("ordering coffee politely") → get a phrase, a note and alternatives | High | [NEW] |
| Spanish → English (reverse) lookup | All translators | Paste Spanish seen in the wild → meaning plus breakdown | Medium | [NEW] |
| Follow-up question ("why not *estar*?") | Google "Ask" | A chat-style follow-up under the result | Medium (cost and latency) | [NEW] |
| Live conversation mode / camera | Google live translate; Reverso camera OCR | Two-way speech; photo of a menu | Low for practice; better left to Google | Not recommended |

- **Regional variety.** Our prompt fixes Spain Spanish. Showing the Latin American alternative alongside it (for example, vosotros vs ustedes, coche vs carro) turns a source of confusion into a learning moment. This matches what Google's "Ask" offers.
- **Accuracy.** Google itself warns that "Generative AI is experimental and can be inaccurate". LLM-generated notes (gender, conjugation, regional claims) should be checked against a deterministic source where possible, for example a small conjugation table library or the course's own data, especially for A1 learners who cannot spot errors.

### Gaps
- Current Google Translate camera, saved-phrases (phrasebook) and conversation-mode behaviour beyond the Aug 2025 post. I did not verify these this session, nor whether the Feb 2026 nuance features have reached the web or other countries since.
- Whether DeepL's formality control is still Pro-only for Spanish in Dec 2026 (the evidence is a search excerpt of a support page).
- WordReference's current audio and accent features (only conflicting, low-quality reviews).
- Reverso's pricing claims conflict: a search excerpt said "all core features 100% free forever" with Premium at $20 a year, while the App Store lists €4.99 a month or €39.99 a year.
- I found no published evidence on whether translator features (alternatives, breakdowns) improve learning, as opposed to user preference.
- I did not find any consumer translator that gives a full word-by-word literal gloss.

## 5. Micro-review outside sessions: widgets, push notifications that carry a word, word of the day, email, lock screen

### Takeaway
Micro-review outside the app is mostly done by small single-purpose iOS widget apps: rotating words on the Home and Lock Screen, "Quiz Me" widgets that hide the answer until tapped, and one that ties a daily word to spaced repetition. Reference apps add a Word of the Day (SpanishDict). Toucan embeds micro-exposure in normal browsing.

For a PWA:
- **Web push** works on iOS 16.4+, but only after the user installs the app to the Home Screen and grants permission through a tap. Every push must show a visible notification, and Safari notifications have no images or action buttons, unlike Chrome on Android.
- **The Badging API** can show a due-card count on the icon.
- **Widgets:** I found no evidence that web apps can supply Home or Lock Screen widgets on iOS.

### Cited Findings
- **Lingo Widget (iOS):**
  - Turns the Home and Lock Screens into flashcard widgets in small, medium and large sizes.
  - Pronunciation audio and unlimited refreshes are premium; no account is needed.
  - [App Store: Lingo Widget](https://apps.apple.com/app/id6740177041)
- **LingLock (iOS):**
  - A "Daily Phrase" widget that rotates every few hours.
  - A "Quiz Me" widget that hides the answer until you tap.
  - Covers 13 languages and pauses overnight.
  - [App Store: LingLock](https://apps.apple.com/app/id6811594883)
- **Lock Learn (iOS):** the Lock Screen word changes every 10 minutes, with topics and grammar labels; tapping opens the current word. — [App Store: Lock Learn](https://apps.apple.com/ph/app/lock-learn/id6778682190)
- **Verbsy (iOS):** Home and Lock Screen word widgets, quizzes and streaks. Pro costs $9.99 a month or $29.99 a year, with a 3-day trial. — [App Store: Verbsy](https://apps.apple.com/app/id6781111581)
- **Word Scope (iOS, English only):** one word a day, with "a five-step rating that drives a spaced-repetition schedule". — [App Store: Word Scope](https://apps.apple.com/app/id6769263473)
- **Glancealot:** a general flashcard widget for words, definitions and facts. — [App Store: Glancealot](https://apps.apple.com/app/id6778761225)
- **SpanishDict:** "Word of the Day — a new word each day", free. — [SpanishDict App Store listing](https://apps.apple.com/us/app/spanishdictionary-com-learning/id332510494)
- **Toucan:** in-page word swaps while browsing, and "Extra Practice" mini-sessions on Google, Twitter and Reddit. — [Chrome Web Store: Toucan](https://chromewebstore.google.com/detail/toucan-by-babbel-language/lokjgaehpcnlmkebpmjiofccpklbmoci?hl=en-GB)
- **Google Translate Practice:** a daily progress icon, with a "daily activities star" for each completed activity. — [Google Translate Help](https://support.google.com/translate/answer/16475590?hl=en)
- **iOS web push:**
  - Supported since iOS 16.4 for Home Screen web apps.
  - Permission can only be requested in response to a direct user action, such as tapping a subscribe button (search excerpt).
  - [WebKit: Web Push for Web Apps on iOS and iPadOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
  - Apple: "Present push notifications to the user immediately after your service worker receives them. If you don't, Safari revokes the push notification permission for your site." In other words, no silent push. — [Apple Developer: Sending web push notifications](https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers)
- **Safari vs Chrome notifications (search excerpt):** Safari web notifications support no images or action buttons, while Chrome on Android does. — [OneSignal: Web push for iOS](https://documentation.onesignal.com/docs/web-push-for-ios)
- **Badging:** the API "is available exclusively for web apps the user has added to their home screen" on iOS. — [WebKit: Badging for Home Screen Web Apps](https://webkit.org/blog/14112/badging-for-home-screen-web-apps/)
- **Timeline (search excerpt, third-party):**
  - iOS 18.4 (Mar 2025) added "Declarative Web Push" for Home Screen web apps.
  - In iOS 26 (Sep 2025), "every site added to the Home Screen opens as a web app by default".
  - [MobiLoud: PWAs on iOS](https://www.mobiloud.com/blog/progressive-web-apps-ios)

### Inferences
- **Micro-review options for our PWA:**

| Channel | Precedent | Learner steps | PWA-feasible? | Ours |
|---|---|---|---|---|
| Push notification carrying a due phrase ("¿Cómo se dice 'the bill, please'?") | Widget apps' quiz pattern; no source found for a major app doing this | Notification shows the English → tap → opens the review card to answer aloud | Yes: Android Chrome, and iOS 16.4+ when installed and opted in. On iOS the reveal must happen in-app (no action buttons) | [NEW] |
| Due-count badge on the app icon | Common in native apps | Icon shows "3" when 3 cards are due | Yes on iOS Home Screen web apps (Badging API) | [NEW] |
| In-app "Phrase of the day" card on home or course map | SpanishDict Word of the Day | Open the app → see one phrase with audio → save or say it | Yes | [NEW] |
| Email digest (1–3 due phrases, audio link, one-tap "review now") | Not verified for major apps | Daily or weekly email → tap → review | Yes: the repo has accounts (better-auth, db) | [NEW] |
| Home or Lock Screen widget | Lingo Widget, LingLock, Lock Learn, Verbsy | Glance at a phrase; tap to reveal | Not for iOS PWAs as far as I found; it would need a native wrapper | Not feasible as a PWA (unverified) |
| Browser micro-exposure (Toucan-style) | Toucan | Browse → see Spanish words in pages | Only with a separate browser extension | Not recommended now |

- **Notification design.** Use "quiz me" content (show English, answer in the app) rather than "here is a word" content, so the notification triggers retrieval rather than passive reading (see the testing effect in Q6). Respect quiet hours, as LingLock pauses overnight, and only notify when something is actually due.
- **Asking for permission.** iOS requires a user gesture and Home Screen install for push. A natural moment to ask is right after a learner finishes a review ("Want a nudge when phrases are due?").

### Gaps
- I found no published evidence on the learning or retention impact of widgets, word-of-the-day features or word-carrying notifications. I did not verify this session whether Duolingo's notification research covers this.
- I did not verify what widgets Duolingo, Babbel, Busuu or Memrise ship now, or whether their notifications include vocabulary.
- Widget support for PWAs on any platform (iOS, Android, Windows) was not confirmed.
- The iOS timeline claims (Declarative Web Push, open-as-web-app default) come from a third-party summary and were not checked against Apple or WebKit release notes.

## 6. What evidence exists on what works, and how do users receive these features?

### Takeaway
The evidence strongly supports two things our deck already does: active retrieval rather than re-reading [HAVE: reveal and say-it], and spacing [HAVE]. A 2022 meta-analysis of L2 studies also favours longer gaps for delayed retention, which argues for extending our 21-day cap.

Adaptive models predict recall better than fixed ladders. Duolingo's HLR roughly halved prediction error compared with Leitner, and FSRS beats SM-2 for nearly all users in the open benchmark. But the engagement gains Duolingo measured were mixed, and all spaced-repetition models still discriminate weakly (low AUC). Interleaving Spanish conjugation practice has mixed results.

Users reward free access and transparency. They complain when review repeats the same early words, when strength meters decay in ways they cannot explain, and when export is broken. Dictionary-style reference apps rate far higher than browser-overlay extensions.

### Cited Findings
- **Duolingo HLR (Settles & Meeder 2016), offline accuracy:**
  - Measured on 12.9 million practice-session records (90% train, 10% test). The mean absolute error (MAE, lower is better) was 0.128 for HLR, 0.235 for Leitner and 0.445 for Pimsleur.
  - HLR variants "reduce MAE compared to Leitner by at least 45%".
  - Leitner had the highest AUC (0.542 vs 0.538 for HLR). The authors note that all AUC values are low partly because most words are recalled correctly (mean p = 0.859).
  - [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **HLR user experiment I** (HLR vs Leitner; six weeks; "just under 1 million students"):
  - Daily retention rose +0.3% for any activity and +0.3% for lessons, but practice fell −7.3% (significant).
  - The authors read the drop in practice as a good sign. Students had said they practised "just to keep the tree gold" but that practice "did not review what they thought they needed most". Together with positive feedback on meter quality, this led Duolingo to deploy HLR to everyone.
  - [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **HLR user experiment II** (HLR without lexeme-tag features vs full HLR):
  - Students had complained that some words "would decay rapidly, regardless of how often they practiced". This was traced to overfitted lexeme-tag weights, which also caused a cold-start problem for new courses.
  - Removing the lexeme features raised daily retention by **+12.0% (any activity)**, +1.7% (lessons) and **+9.5% (practice)**, all at p < 0.001.
  - The abstract reports this as improving "daily student engagement by 12%".
  - [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **Spacing across sessions:** the same paper cites evidence that "manipulation between sessions can have greater impact on long-term learning (Cepeda et al., 2006)". — [Settles & Meeder 2016](https://aclanthology.org/P16-1174.pdf)
- **FSRS vs SM-2:**
  - FSRS-6 beats Anki SM-2 for 99.6% of users (with the fairness caveat above), and optimised parameters beat defaults for 84.3% of users.
  - AUC is "rather unimpressive" for all spaced-repetition algorithms.
  - Feature-rich models such as Duolingo's HLR with lexeme tags "can't be fairly compared".
  - [Expertium benchmark](https://expertium.github.io/Benchmark.html)
  - Anki says FSRS helps "remember more material in the same amount of time". — [Anki Manual](https://docs.ankiweb.net/deck-options.html)
- **Retrieval practice (Karpicke & Roediger 2008, *Science*):**
  - Students learned 40 Swahili–English word pairs. A week later, the groups that kept being tested on the full set got "about 80 percent" right, versus "about 35 percent" for groups that studied but were not repeatedly tested. — [APA Monitor](https://www.apa.org/monitor/2008/06/testing)
  - Repeated studying after an item could be recalled "did not matter a bit". — [WashU Source](https://source.washu.edu/2008/02/practicing-information-retrieval-is-key-to-memory-retention/)
  - A UCLA follow-up questioned the restudy design, but found that once information can be recalled, "repeated testing on that information enhances learning, whereas restudying that information does not". — [Soderstrom & Bjork (UCLA)](https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/11/soderstorm_kerr.pdf)
- **Spacing in L2 learning (Kim & Webb 2022, *Language Learning* 72(1):269–319; abstract via search excerpt):**
  - The meta-analysis covers 98 effect sizes from 48 experiments with 3,411 participants.
  - Spacing had a medium-to-large effect on L2 learning. Shorter spacing matched longer spacing on immediate tests but fell behind on delayed tests.
  - A later review says the benefit of longer spacing was more robust for vocabulary.
  - [British Library record](https://eld.bl.uk/catalog/100152978253_0x000001); [DOI 10.1111/lang.12479](https://doi.org/10.1111/lang.12479)
- **Interleaving Spanish conjugation (mixed evidence):**
  - Pan, Lovelett, Phun & Rickard (2019) tested preterite and imperfect conjugation 48 hours later. Neither a random interleaved schedule nor a systematically alternating one beat blocked practice. The authors suggest conjugation may need both blocked and interleaved schedules. — [Pan et al. 2019 (PDF)](https://sc-pan.github.io/pdf/PLPR_2019.pdf)
  - An earlier study found interleaving gave better conjugation skills than blocking when practice was spread across multiple sessions. — [Pan, Tajran, Lovelett, Osuna & Rickard (2018 preprint; PDF labelled 2019)](https://sc-pan.github.io/pdf/PTLOR_2019W.pdf)
  - A 2024 Romance-language study reported that interleaving improved verb conjugation skills in all its experiments. — [Pan et al. 2024 (PDF)](https://sc-pan.github.io/pdf/PRKL_2024.pdf); [Sciety preprint record](https://sciety.org/articles/activity/10.31234/osf.io/bnky8)
- **Birdbrain:** controlled tests against the older heuristic system "consistently increased both engagement ... and learning", and V2 improved both further. No figures were published. — [IEEE Spectrum (Feb 2023)](https://spectrum.ieee.org/duolingo)
- **User reception signals:**
  - Duolingo's "Practice your words" repeated "the same exact handful of words" (2023 complaint). — [Ask MetaFilter](https://ask.metafilter.com/375496/The-Duolingo-Practice-your-Words-feature-reviews-same-early-words)
  - Duolingo's web word list lost its definitions and examples, which a UX reviewer called a removal of functionality. — [UX Planet](https://uxplanet.org/duolingo-ux-breakdown-1-year-of-daily-use-a290f461de2d)
  - Toucan was rated 3.5/5 from about 1.4k ratings in the Chrome Web Store when I fetched it. — [Chrome Web Store](https://chromewebstore.google.com/detail/toucan-by-babbel-language/lokjgaehpcnlmkebpmjiofccpklbmoci?hl=en-GB)
  - SpanishDict is rated 4.8/5 from 203K iOS ratings and Reverso 4.7/5 from 3.7K, while WordReference's iOS app has 4.0/5 from 40 ratings. — [SpanishDict](https://apps.apple.com/us/app/spanishdictionary-com-learning/id332510494); [Reverso](https://apps.apple.com/us/app/reverso-translate-and-learn/id919979642); [WordReference](https://apps.apple.com/app/wordreference-dictionary/id515127233)
  - Language Reactor's Anki export is called "completely broken" or "hard to set up". — [LR forum](https://forum.languagelearningwithnetflix.com/t/anki-export-import/7422/18)
  - A Lingvist reviewer found waiting for the algorithm to adapt "a little bit frustrating" (I could not check which of these two reviews says it). — [FluentU](https://www.fluentu.com/blog/lingvist-review/); [Actual Fluency](https://actualfluency.com/?p=8215)
  - Anki's manual warns that pressing "Hard" when you have actually forgotten distorts FSRS. Self-grading is a known failure point. — [Anki Manual](https://docs.ankiweb.net/deck-options.html)

### Inferences
- **What the evidence supports for our deck:**
  - Keep retrieval before reveal ([HAVE]: reveal after trying; say it aloud). Do not add passive "review lists" as practice.
  - Extend the spacing ladder past 21 days. Kim & Webb found longer spacing better for delayed retention, and Babbel and Clozemaster go to about 180 days.
  - Prefer automatic scoring (speech recognition, typed answers) to self-grading where possible, given Anki's warning about mis-graded answers.
- **Better prediction does not automatically mean more engagement.** Duolingo's first HLR test barely moved retention. The biggest engagement gain came from removing features that made words decay in ways learners could not explain, so perceived fairness of the schedule matters. Our simple, visible ladder [HAVE] is a strength. If we ever add an adaptive model, it should come with plain-language explanations ("you missed this twice, so it's back tomorrow").
- **Interleaving for A1.** For present-tense conjugation drills (a possible [NEW] mode), introduce each form in a block, then mix tenses or persons across later sessions. This is consistent with Pan et al.'s "both schedule types" suggestion and the multi-session benefit.
- **Reception patterns to design around:**
  - Avoid repeating the same small set of items: rotate "Practise anyway" beyond the 10 weakest when stages tie, for example by adding recency.
  - Keep the core review free, as Duolingo now does.
  - Treat translator lookups as a reference experience; reference apps are rated far higher than overlay extensions.

### Gaps
- I did not retrieve the full Kim & Webb (2022) text, so the effect sizes and the equal-vs-expanding spacing result are unconfirmed.
- I did not search specifically for meta-analyses of the testing effect in L2 vocabulary, or for evidence on productive vs receptive retrieval.
- No company outside Duolingo has published effect sizes for its review features: Babbel, Busuu, Memrise, Speak, Lingvist, Clozemaster, Pimsleur and Google all make claims without data.
- I found no app-store or Reddit reception data specific to Duolingo's Feb 2026 free Practice tab, Google Translate's Feb 2026 alternatives and "Understand"/"Ask", or Memrise's late-2025 redesign. Searches did not surface r/Spanish or r/languagelearning threads directly, so the reception findings come from forums, app stores and blogs.
