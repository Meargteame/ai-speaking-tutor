# Pronunciation feedback and speech/voice technology for a Spanish A1 web app (research notes, 2026-12-12)

Conventions used below:
- **[HAVE]**: our app already does this. I checked the codebase on 2026-12-12; file links are relative to this notes file.
- **[NEW]**: our app does not do this.
- All prices are USD pay-as-you-go rates, read on 2026-12-12 from the linked page unless a line says otherwise.
- **(search snippet)**: the claim comes from a search-engine summary, because the page itself could not be fetched (HTTP 403 or 404, or a page that only renders with JavaScript). Treat these claims with lower confidence.

## 1. What pronunciation and speaking feedback do competing apps give?

### Takeaway
Most mainstream courses (Duolingo, Babbel, Busuu, Rosetta Stone, Pimsleur, Mondly) use speech recognition to accept or reject each word or to give one overall score, sometimes with a tip. True phoneme-level colour coding paired with articulation teaching lives mainly in English accent trainers (ELSA Speak, BoldVoice). For Spanish, the richer options are:
- recording your voice and comparing it with a native speaker (Mango's waveform tool, Pimsleur's fallback for some languages, Speechling's human coaches);
- minimal-pair ear training (Fluent Forever);
- newer LLM-written speaking feedback (Busuu, Speak, Praktika).

Our app already matches the mainstream baseline: word marks, a % score, slow audio, written sound tips and a spoken role-play. The clear gaps are playback of the learner's own recording, feedback below the word (phoneme or syllable level), minimal-pair drills, adjustable strictness and visuals of how to make each sound.

### Cited Findings

#### Our app today (baseline for the [HAVE]/[NEW] marks)
- **Speaking check.** It uses the browser's `SpeechRecognition`/`webkitSpeechRecognition` with these settings: `lang = "es-ES"`, `interimResults = false`, `continuous = false`, `maxAlternatives = 5` ([src/lib/listen.ts](../../src/lib/listen.ts)).
  - It scores the best of the 5 alternatives using longest-common-subsequence word matching.
  - Before matching, `norm()` strips case, accents and punctuation ([src/lib/speak.ts](../../src/lib/speak.ts)).
  - It returns a heard/not-heard mark for each word and a 0–100 % score.
- **Score bands shown to learners** ([src/components/learn/LessonScreen.tsx](../../src/components/learn/LessonScreen.tsx), around line 248):
  - ≥80: "Great"
  - ≥50: "Almost"
  - below 50: "Not quite yet", with the tip "Listen once more, slowly, then try again."
- **Tutor audio.** It uses `speechSynthesis` with `lang = "es-ES"` at rate 0.9 (normal) or 0.55 (slow), and does not pick a specific voice ([src/lib/speak.ts](../../src/lib/speak.ts)).
- **Conversation speed.** The conversation screen has a slow/normal/fast speed toggle that starts on "slow" ([ConversationScreen.tsx](../../src/components/conversation/ConversationScreen.tsx), [parts.tsx](../../src/components/conversation/parts.tsx)).
- **Written sound tips in lessons** ([src/lib/mock/lessons.ts](../../src/lib/mock/lessons.ts)):
  - silent h in "hola";
  - "ll" sounds like "y" ("llamo", "billete");
  - "Keep 'de' short and soft, almost 'the'";
  - stress in "ca-FÉ", "es-ta-CIÓN" and "DÓN-de";
  - rising intonation on "¿Y tú?";
  - "qu" is a hard k;
  - "j" is a soft breath;
  - "Roll the 'r' lightly in 'derecha'".
- **No recording or playback.** I found no `MediaRecorder` or `getUserMedia` usage anywhere in [src/](../../src) (codebase grep, 2026-12-12), so learners cannot hear their own voice.

#### App by app
**Duolingo**
- Speaking starts in lesson one: "From your very first lesson, you'll get speaking exercises that prompt you to repeat words, translate sentences out loud, or take part in bite-sized dialogues" ([Duolingo blog: approach to speaking skills](https://blog.duolingo.com/covering-all-the-bases-duolingos-approach-to-speaking-skills), search snippet).
- Feedback is live: "Since our AI voice recognition is trained to pick up on your pronunciation, you'll be able to get real-time feedback on how you sound, and then edit your answer before submitting" (same source).
- The Practice Hub has practice sets made only of speaking exercises, meant to help "fine-tune your pronunciation" ([Duolingo Practice Hub guide](https://blog.duolingo.com/ko/guide-to-duolingo-practice-hub), search snippet).
- Duolingo said it was using anonymized speech data towards "Giving tips on pronunciation, word by word, sound by sound" and "Grading beginners' speech more leniently, to reduce frustration" ([Duolingo blog: improving learning with anonymized speech data](https://blog.duolingo.com/how-were-improving-learning-with-anonymized-speech-data), search snippet). This URL returned HTTP 404 on 2026-12-12, so I could not confirm whether these plans shipped.
- Turtle button: "Tap the turtle button and hear the sentence again more slowly, with pauses between words" ([Duolingo blog: learning with hearing aids](https://blog.duolingo.com/learning-with-hearing-aids/)). Duolingo advises beginners to use it and to replay as often as needed ([Duolingo blog: listening skills](https://blog.duolingo.com/covering-all-the-bases-duolingos-approach-to-listening-skills/)). It appears in listening exercises; the screenshots show a "Tap to speak" mic button in speaking exercises, not a turtle (search snippet).
- Grading is lenient:
  - An academic review found that Duolingo's speaking feedback "seems to accept slight segmental variations" and may not penalize accented but intelligible speech ([PSLLT proceedings](https://iastatedigitalpress.com/psllt/article/15439/galley/13486/view), search snippet).
  - A 2026 comparison says its speaking exercises "mostly ask you to read a sentence aloud, and they're checked leniently" ([LanguaTalk, Speak vs Duolingo 2026](https://languatalk.com/blog/speak-vs-duolingo/), search snippet).
  - Some reviewers say recognition is inconsistent ([G2 Duolingo reviews](https://g2.com/products/duolingo/reviews?page=5), search snippet).

**Babbel**
- Babbel added browser speech recognition in 2010: "Learners hear a word, are prompted to repeat it, and are scored 1-100 based on the quality of their pronunciation" ([TechCrunch, 2010-06-23](https://techcrunch.com/2010/06/23/babbel-introduces-speech-recognition-to-aid-language-learning)).
- In November 2023 it launched "AI-Enhanced Speech Recognition" alongside "Everyday Conversations" ([Babbel press release](https://www.babbel.com/press/en-us/releases/learn-with-your-own-voice-babbel-launches-two-new-speech-based-features-us); [The Next Web, 2023-11-21](https://thenextweb.com/news/babbel-app-new-speech-tools-boost-foreign-language-confidence)):
  - It gives tailored pronunciation feedback in vocabulary lessons, using repetition exercises.
  - It was trained on Babbel's own library of audio.
  - It "analyses the recording against thousands of phoneme samples to assess accuracy, then gives visual feedback", and it offers pronunciation tips.
- Babbel's help centre says ([Babbel support: Speech recognition](https://support.babbel.com/hc/en-gb/articles/19211305815570-Speech-recognition); HTTP 403 when fetched, search snippet):
  - Speech recognition can be turned off at any time.
  - It works in the app and on the web in Chrome; other browsers support it only for English, Italian, German, Spanish, French and Portuguese.
  - Learners are advised to "speak clearly and at a natural pace".

**Busuu**
- Busuu's speech-recognition exercises have learners copy a native speaker and give immediate feedback ([Busuu blog: speech recognition](https://blog.busuu.com/speech-recognition/), search snippet).
- A later "Speaking practice" feature uses AI to grade the learner's sentences, highlight the words that need improvement and give personalised feedback ([Busuu blog: speaking practice release](https://blog.busuu.com/speaking-practice-release/); [Training Industry press release](https://trainingindustry.com/press-release/professional-development/busuu-launches-ai-powered-speaking-practice-to-boost-real-world-conversation-skills/); search snippets).
- **Launch dates are unclear.** The search summary gave November 2023 for speech recognition and December 2024 for Speaking practice. A Business Wire item dated [2024-06-27](https://businesswire.com/news/home/20240627194750/en) also appeared, so the Speaking practice date is uncertain.
- **Spanish is one of only two courses with the detailed feedback.** Busuu's help centre says detailed, LLM-powered pronunciation feedback is only in the Complete English and Spanish courses, and only for English (US), English (UK) and Spanish interface languages ([Busuu help: speaking practice](https://help.busuu.com/hc/en-us/articles/19367617005970-Mastering-language-skills-through-speaking-practice); HTTP 403 when fetched, search snippet).

**Rosetta Stone (TruAccent)**
- Rosetta Stone says TruAccent compares your pronunciation with native speakers' and gives instant feedback ([Rosetta Stone TruAccent page](https://www.rosettastone.com/features/truaccent-speech-recognition)):
  - Learners can adjust its sensitivity ("You can adjust TruAccent to meet your unique goals").
  - It has a setting customized for children's voices.
- A sponsored AI-wiki page says TruAccent also assesses "intonation, rhythm, stress patterns, and phoneme accuracy" ([artificial-intelligence-wiki](https://artificial-intelligence-wiki.com/industry-ai/ai-in-education/rosetta-stone-ai/)). This is unverified and the source is promotional.
- Reviewed.com lists TruAccent feedback as a pro but says speech recognition "can be finicky" ([Reviewed](https://www.reviewed.com/products/rosetta-stone), search snippet).

**Pimsleur (Voice Coach)**
- The Voice Coach FAQ ([Pimsleur Voice Coach FAQ, PDF](https://d1enwirvb3djmg.cloudfront.net/Pimsleur-Guides-Booklets/Pimsleur_Voice_Coach_FAQ.pdf), search snippet) says:
  - The "top 20 most popular languages embed artificial intelligence speech-recognition"; other languages get a record-and-compare option instead.
  - Voice Coach is only for Premium courses.
  - At the end of a session learners see feedback including "the number of phrases mastered".
  - Learners who want a 1–100 score should use Challenge mode.
- The learner says a phrase and then "see[s] which words need some more practice" ([Pimsleur blog](https://www.pimsleur.com/blog/the-importance-of-pronunciation-why-pimsleur-focuses-on-speaking-from-day-one/), search snippet).
- A review site lists plans at $19.95/month or $149.95/year; the page may be out of date ([consumer-rating review](https://consumer-rating-static-testing.pages.dev/language-learning/reviews/pimsleur), search snippet).

**Speak**
- Speak offers "AI conversation practice, real-time feedback on pronunciation and phrasing, and lessons matched to your level" ([speak.com](https://www.speak.com/), search snippet).
- A third-party page says Premium includes pronunciation and phrasing feedback, and that Speak's privacy notice says it may collect audio "to evaluate pronunciation" ([positioniseverything](https://www.positioniseverything.net/tools/speak/), search snippet). The same listing quotes about $99.99/year with a 7-day trial and frequent promotions.
- A 2026 guide to Speak's Spanish course says the feedback "flags specific phoneme issues and makes you repeat until the AI scores your output as accurate" ([LiveLingo](https://www.livelingo.io/guides/speak-spanish-app)). This is unverified.

**ELSA Speak and BoldVoice (English accent trainers; useful design references)**
- ELSA is described as giving "instant, detailed, and color-coded feedback at the phoneme level" ([ZoftwareHub reviews](https://zoftwarehub.com/en-bh/products/elsa-speak/reviews), search snippet). A comparison site says it marks each sound as correct, close or wrong ([TalkDrill, ELSA vs BoldVoice 2026](https://www.talkdrill.com/blog/compare/elsa-speak-vs-bold-voice/)), but that site is promotional and has some inaccuracies.
- A *Language Learning & Technology* paper describes BoldVoice's flashcard-style screen ([LLT paper, ScholarSpace](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/57f41271-39b7-4870-8368-8b1c857b265a/content), search snippet):
  - It gives phoneme-by-phoneme comments ("nice job", "sounds like…") with an accuracy score for each sound.
  - It includes short coach videos demonstrating tongue placement.
- BoldVoice's App Store listing ("BoldVoice: Accent Training") says: "Recorded video explanations show where to place each section of your tongue" ([App Store](https://apps.apple.com/us/app/wellocution/id1567841142)).
- I found no Spanish course from either app (see Gaps).

**Praktika**
- The App Store listing ([App Store](https://apps.apple.com/us/app/-/id1624701477), search snippet) says:
  - The app gives pronunciation and fluency feedback after conversations.
  - Spanish is supported, with tutors in different accents: Valentina (Mexican) and Lucía (Spain).
  - Release notes mention more accurate pronunciation guides for dictionary words.
- Users complain about the Spanish audio and feedback ([Trustpilot](https://uk.trustpilot.com/review/praktika.ai?page=6), search snippet):
  - One says the tutor said "gracias" like "gracious".
  - Another says some Spanish pronunciation is "a bit off".
  - The Trustpilot summary says "voice recognition and pronunciation correction" were often "inaccurate or unhelpful".

**Mondly**
- Reviews say Mondly's speech recognition "listens to your words and phrases and gives feedback", and that quizzes accept spoken answers ([FluentU](https://www.fluentu.com/blog/speech-recognition-language-learning/); [Ling](https://ling-app.com/blog/best-language-apps-with-voice-analysis/); search snippets). I found no detail on how fine-grained the feedback is.

**Other notable apps**
- **Mango Languages: Voice Comparison** ([Mango support: Voice Comparison](https://support.mangolanguages.com/hc/en-us/articles/360019099714-Voice-Comparison), search snippet):
  - The learner's recording is drawn as a waveform under the native speaker's, and the learner can drag theirs to line the two up.
  - There is no score: learners listen and judge for themselves.
  - Mango says a flatter waveform can point to unclear vowels, and a longer one to speaking too slowly.
  - Recording and comparing is unlimited.
  - Mango also sells Mango Live, 30-minute one-to-one video lessons with native coaches.
  - Mango states a preference for real recordings ([Mango: "why we still love using real recordings"](https://mangolanguages.com/resources/learn/general/mango-methods/the-voice-of-mango-why-we-still-love-using-real-recordings)).
- **Speechling** ([App Store](https://apps.apple.com/us/app/-/id1239983313), search snippet):
  - Offers "free daily pronunciation feedback from coaches"; one listing says feedback arrives within 24 hours.
  - Recordings can be played side by side with the original.
  - It also says an AI scores recordings.
  - Spanish is available.
- **Fluent Forever**:
  - Its "Pronunciation Trainers" include minimal-pair tests ([Fluent Forever blog](https://blog.fluent-forever.com/?p=58809), search snippet).
  - Spanish (Latin American and Castilian) is supported ([Fluent Forever help](https://help.fluent-forever.com), search snippet).
  - A 2022 review says the app focuses on segmental features and has an Ear Training section ([PSLLT 2022 review](https://iastatedigitalpress.com/psllt/article/14334/galley/14115/view), search snippet).
  - Price is $57.99/year in the US and £5.99/month in the UK. The UK listing rates it 3.2/5 from 176 ratings, and one reviewer calls it "full of bugs" ([App Store US](https://apps.apple.com/app/id1408058823); [App Store UK](https://apps.apple.com/gb/app/fluent-forever/id1408058823); search snippets).
- **Jumpspeak** has a help article titled "How can I slow down the speech of the speaker?" ([Jumpspeak help](https://help.jumpspeak.com/article/30-how-can-i-slow-down-the-speech-of-the-speaker); title only).
- **Rocket Spanish** has voice-recognition drills; its forum users report problems (see Q6) ([Rocket Languages forum](https://www.rocketlanguages.com/forum/spanish-feedback-and-comments/solving-the-poor-language-recognition-dilemma)).

#### Feature catalogue (who has it, how it works, free or paid, evidence)
| ID | Feature | Ours | Products that have it (sources) | How it works for the learner | Free/paid (as found) | Evidence of impact |
|---|---|---|---|---|---|---|
| F1 | Word-level right/wrong marking | **[HAVE]** | Duolingo ([blog](https://blog.duolingo.com/covering-all-the-bases-duolingos-approach-to-speaking-skills)); Busuu highlights words that need work ([blog](https://blog.busuu.com/speaking-practice-release/)); Pimsleur "which words need some more practice" ([blog](https://www.pimsleur.com/blog/the-importance-of-pronunciation-why-pimsleur-focuses-on-speaking-from-day-one/)); Azure's demo tool colours words by error type ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool)) | Speak; recognized words turn green and missed ones red/grey | Pimsleur Voice Coach: Premium only ([FAQ](https://d1enwirvb3djmg.cloudfront.net/Pimsleur-Guides-Booklets/Pimsleur_Voice_Coach_FAQ.pdf)); others not verified | ASR feedback in general: see Q6 meta-analysis |
| F2 | Overall numeric score | **[HAVE]** (0–100 %, 3 bands) | Babbel 1–100 since 2010 ([TechCrunch](https://techcrunch.com/2010/06/23/babbel-introduces-speech-recognition-to-aid-language-learning)); Pimsleur Challenge mode 1–100 ([FAQ](https://d1enwirvb3djmg.cloudfront.net/Pimsleur-Guides-Booklets/Pimsleur_Voice_Coach_FAQ.pdf)); Azure PronScore ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)) | One number per attempt or session | Varies | None specific found |
| F3 | Phoneme-level scores and colour coding | **[NEW]** | ELSA ([reviews](https://zoftwarehub.com/en-bh/products/elsa-speak/reviews)); BoldVoice ([LLT paper](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/57f41271-39b7-4870-8368-8b1c857b265a/content)); Babbel compares against phoneme samples and gives visual feedback ([TNW](https://thenextweb.com/news/babbel-app-new-speech-tools-boost-foreign-language-confidence)); Speak (claimed, [LiveLingo](https://www.livelingo.io/guides/speak-spanish-app)) | Each sound in a word is coloured or scored | ELSA: premium unlocks the full set ([Medium review](https://medium.com/@emmamillerw1990/elsa-speak-review-can-it-perfect-your-pronunciation-8c737d8ffdd1)) | No app-specific trials found |
| F4 | Syllable-level and stress scoring | **[NEW]** | Azure syllable groups, en-US only ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)); TruAccent per a sponsored source ([AI wiki](https://artificial-intelligence-wiki.com/industry-ai/ai-in-education/rosetta-stone-ai/)) | A score for each syllable | n/a | None found |
| F5 | Articulation videos or diagrams (mouth/tongue) | **[NEW]** | BoldVoice coach videos ([App Store](https://apps.apple.com/us/app/wellocution/id1567841142); [LLT paper](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/57f41271-39b7-4870-8368-8b1c857b265a/content)) | Short clip of a coach showing tongue placement for a sound | BoldVoice subscription (not verified) | None found |
| F6 | Written tips for each sound | **[HAVE]** (fixed tip per lesson) | Babbel pronunciation tips ([TNW](https://thenextweb.com/news/babbel-app-new-speech-tools-boost-foreign-language-confidence)); Duolingo's planned "sound by sound" tips ([blog, snippet](https://blog.duolingo.com/how-were-improving-learning-with-anonymized-speech-data)) | Text advice after an attempt | — | Explicit instruction helps Spanish rhotics ([core.ac.uk training study](https://core.ac.uk/download/213394009.pdf)) |
| F7 | Play back own recording next to the native audio | **[NEW]** | Mango Voice Comparison ([support](https://support.mangolanguages.com/hc/en-us/articles/360019099714-Voice-Comparison)); Pimsleur record-and-compare for languages without AI ([FAQ](https://d1enwirvb3djmg.cloudfront.net/Pimsleur-Guides-Booklets/Pimsleur_Voice_Coach_FAQ.pdf)); Speechling side by side ([App Store](https://apps.apple.com/us/app/-/id1239983313)); Azure tool lets you replay your audio ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool)) | Record, then listen to yours and the model's | Mango: unlimited | See visual-feedback studies (Q6) |
| F8 | Waveform or pitch comparison | **[NEW]** | Mango waveform, no score ([support](https://support.mangolanguages.com/hc/en-us/articles/360019099714-Voice-Comparison)); Praat-based classroom research ([Olson & Offerman](https://www.benjamins.com/catalog/jslp.20005.ols)) | Two waveforms drawn and aligned | — | Visual feedback improved L2 Spanish stops (Q6) |
| F9 | Slowed native or tutor audio | **[HAVE]** (rate 0.55 + speed toggle) | Duolingo turtle with pauses between words ([blog](https://blog.duolingo.com/learning-with-hearing-aids/)); Jumpspeak ([help](https://help.jumpspeak.com/article/30-how-can-i-slow-down-the-speech-of-the-speaker)) | Tap to replay slower | Duolingo: core feature (paywall not verified) | None found |
| F10 | Repeat after me / shadowing | **[HAVE]** | Busuu: copy a native speaker ([blog](https://blog.busuu.com/speech-recognition/)); Babbel repetition exercises ([press](https://www.babbel.com/press/en-us/releases/learn-with-your-own-voice-babbel-launches-two-new-speech-based-features-us)); Duolingo repeat exercises ([blog](https://blog.duolingo.com/covering-all-the-bases-duolingos-approach-to-speaking-skills)); Pimsleur | Hear a phrase, then say it | — | — |
| F11 | Minimal-pair ear training | **[NEW]** | Fluent Forever Pronunciation Trainers with minimal-pair tests; Spanish supported ([blog](https://blog.fluent-forever.com/?p=58809); [help](https://help.fluent-forever.com)) | Hear two similar words and pick the one you heard | Fluent Forever: $57.99/yr US ([App Store](https://apps.apple.com/app/id1408058823)) | Not found in this session |
| F12 | Prosody scoring (stress, intonation, rhythm) | **[NEW]** | Azure prosody, **en-US only** ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)); I found none for Spanish | Score plus break and monotone flags | Azure add-on charge ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool)) | — |
| F13 | Human feedback on recordings | **[NEW]** | Speechling coaches ([App Store](https://apps.apple.com/us/app/-/id1239983313)); Mango Live (live coaching) ([support](https://support.mangolanguages.com/hc/en-us/articles/360019099714-Voice-Comparison)) | Upload a recording and get comments within about 24 h | Speechling: free daily feedback; Mango Live: paid add-on | Peer or human correction plus ASR beat the control group (Sun 2023, Q6) |
| F14 | LLM-written personalised speaking feedback | **[NEW]** (we use Claude only for the translator) | Busuu Speaking practice (English and Spanish courses) ([help, snippet](https://help.busuu.com/hc/en-us/articles/19367617005970-Mastering-language-skills-through-speaking-practice)); Speak ([site](https://www.speak.com/)); Praktika after conversations ([App Store](https://apps.apple.com/us/app/-/id1624701477)) | Paragraph or bullet feedback after speaking | Speak: Premium ([3rd party](https://www.positioniseverything.net/tools/speak/)) | None found; Praktika users report inaccuracy ([Trustpilot](https://uk.trustpilot.com/review/praktika.ai?page=6)) |
| F15 | Spoken AI role-play or conversation | **[HAVE]** (unit checkpoint) | Speak ([site](https://www.speak.com/)); Praktika ([App Store](https://apps.apple.com/us/app/-/id1624701477)); Babbel Everyday Conversations ([press](https://www.babbel.com/press/en-us/releases/learn-with-your-own-voice-babbel-launches-two-new-speech-based-features-us)) | Free-form speaking with an AI partner | Mostly paid tiers | — |
| F16 | Adjustable strictness or turning speaking off | **[NEW]** (thresholds fixed at 80/50 in code) | TruAccent sensitivity setting ([Rosetta Stone](https://www.rosettastone.com/features/truaccent-speech-recognition)); Babbel can turn recognition off ([support, snippet](https://support.babbel.com/hc/en-gb/articles/19211305815570-Speech-recognition)); Duolingo planned more lenient grading for beginners ([blog, snippet](https://blog.duolingo.com/how-were-improving-learning-with-anonymized-speech-data)) | Learner or app tunes how strict grading is | — | Duolingo cites reducing beginner frustration |
| F17 | Mouth animation synced to TTS (visemes) | **[NEW]** | Azure TTS returns viseme IDs and blend shapes for all Spanish locales ([MS Learn language support, Avatar tab](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=avatar)); no app found using it for Spanish teaching | Mascot's mouth moves with the audio | Included with Azure TTS (not verified) | None found |

### Inferences
**Which features could work in our web app or installable PWA:**
- **F1, F2, F6, F9, F10, F15** already work in our web app.
- **F7 (record and compare)** works in any browser with `getUserMedia` and `MediaRecorder`, needs no server and costs nothing. It is the cheapest [NEW] feature that lets learners hear their own vowels and r's. Mango shows it is useful even without a score.
- **F8 (waveform or pitch)** can be drawn with the Web Audio API on the client. Olson's research suggests it helps for stops and timing (Q6) but is less intuitive for vowel length.
- **F3 and F4** need a pronunciation-assessment API (Azure, Speechace or SpeechSuper; see Q4). For Spanish, Azure returns phoneme scores without phoneme names, so we would have to map scores to our own phoneme spelling of the target phrase. Spanish spelling is regular, which makes that easier.
- **F11 (minimal pairs)** needs no speech recognition for the listening part. The speaking part can use plain word-level recognition, because Spanish minimal pairs such as pero/perro and caro/carro are different words (see Q2).
- **F12 (prosody)** is not available for Spanish from Azure, the main vendor. Stress could be approximated by checking that the recognizer returns the accented form (esta vs está), but our `norm()` currently strips accents.
- **F14** could reuse our Claude integration: send the target phrase, the recognizer's alternatives and any phoneme scores, and ask for one short, kind tip in English. I found no accuracy evidence for LLM pronunciation feedback, and Praktika's reviews warn against overclaiming.
- **F17 (visemes)** fits our mascot-led design. Azure TTS could drive the mascot's mouth in sync with Spanish speech. This is a feasibility guess only.
- **F16 (strictness)**: our thresholds and best-of-5 matching are hard-coded. A beginner-friendly "lenient" mode, like Duolingo's stated direction, would be a small change.

**Content fix:** our tip "Roll the 'r' lightly in 'derecha'" describes a tap (single r between vowels) as a roll. The research separates the tap from the trill (see Q2). Wording such as "one quick flick, like the 'tt' in American 'butter'" would be more accurate.

### Gaps
- **Missing official docs.** I could not read official help pages for ELSA, BoldVoice, Speak, Mondly or Rosetta Stone, and the Busuu and Babbel help pages returned HTTP 403. App details above come largely from search snippets, app-store listings and review sites.
- **ELSA and BoldVoice and Spanish.** Neither app seemed to offer Spanish in these sources, but I did not confirm that either app has no Spanish product.
- **Duolingo Max.** I did not research Duolingo Max features such as Video Call for Spanish, or any newer Duolingo pronunciation features from 2025–2026. The blog post on its speech-data plans now returns 404.
- **Busuu dates.** The launch dates conflict (2023 vs 2024).
- **Pimsleur.** I did not confirm that Spanish is among Pimsleur's "top 20" languages with AI speech recognition.
- **Free vs paid.** Paywall status was not verified for Duolingo, Babbel, Busuu or Mango speaking features.
- **Evidence.** I found no head-to-head studies of these apps' pronunciation-feedback accuracy for Spanish.

## 2. Which Spanish sounds and errors are hardest for English speakers, and does any app target them?

### Takeaway
The research points to five areas where English habits carry over:
- the r sounds (the trill is hardest; the tap must become a separate sound);
- softening of b/d/g between vowels;
- pure, unreduced vowels, especially in unstressed syllables;
- short-lag (unaspirated) p/t/k;
- stress.

No mainstream app was found to target these Spanish problems specifically. The closest are generic minimal-pair trainers (Fluent Forever), human or visual comparison (Speechling, Mango) and vendor phoneme scoring (Azure, Speechace for es-ES and es-MX). Our lesson tips already touch several of these areas in text.

### Cited Findings
- **Tap and trill.** "The trill proves difficult because it does not exist in English. Although the tap exists as an allophone of /t/ and /d/ in English words like 'writer' and 'rider', students of Spanish must learn to process it as a phoneme rather than an allophone" ([perception and production training study of /d, ɾ, r/ in L2 Spanish](https://core.ac.uk/download/213394009.pdf), search snippet).
- **Soft b/d/g.** The same source says "learners have difficulty acquiring the spirantization of voiced stops", that is, the softened [β ð ɣ] between vowels ([core.ac.uk](https://core.ac.uk/download/213394009.pdf), search snippet).
- **Difficulty ranking.** Waltmunson (2005, University of Washington dissertation) found "/r/ is most difficult for learners while /t/ is least difficult, although individual variation was found"; word position and vowel height affected trill accuracy ([UW ResearchWorks](https://digital.lib.washington.edu/researchworks/handle/1773/8373); [UW Linguistics summary](https://linguistics.washington.edu/research/graduate/relative-degree-difficulty-l2-spanish-d-t-trill-and-tap-l1-english-speakers); search snippets).
- **Tap for trill.** Weech (2009, BYU thesis) found that learners who had lived abroad most often produced a tap where a trill was required, a pattern described as developmental rather than transfer from English. "The two most significant factors in accurate tap and trill articulation are its phonetic context and whether or not the participants had received adequate Spanish instruction" ([BYU ScholarsArchive](https://scholarsarchive.byu.edu/etd/2031), search snippet).
- **Vowels and stress.** In American English learners of Spanish, stressed vowels were longer with higher F1, and unstressed vowels were shorter, with "compression of the L2 Spanish vowel space in the absence of stress". Stress causes phonological vowel reduction in English but not in Spanish ([Stress-induced acoustic variation in L2 and L1 Spanish vowels, CONICET repository](https://ri.conicet.gov.ar/bitstream/handle/11336/102027/Stress-inducedacousticvariationinL2andL1Spanishvowels-revisedversion.pdf?sequence=5), search snippet). Background: "English vowels shift dramatically under differing degrees of stress" while Spanish's five vowels stay stable ([González & Weissglass, ASJU](https://ojs.ehu.eus/index.php/ASJU/article/download/25959/24928/110896), search snippet).
- **Mid vowels and reduction.** Earlier contrastive work predicted diphthongization of mid vowels and schwa reduction. Learners, even advanced ones, still tended toward centralization and reduction ([Virginia Tech thesis](https://vtechworks.lib.vt.edu/server/api/core/bitstreams/8a24097a-96a8-415b-bf81-66d24f3bed52/content); [Wisconsin PDF](https://asset.library.wisc.edu/1711.dl/FSNVLLLJTLUWL8K/R/file-37504.pdf); search snippets, and I could not tell which of the two PDFs makes which claim).
- **Aspiration (VOT).** Long-term English-speaking residents of Spain still differed from native speakers in VOT for all stops, though their voiceless stops came closer to native values than their voiced stops ([Flege & Wayand 2019, JSLS](https://slam.lin.ufl.edu/wp-content/uploads/sites/106/2020/01/Flege_Wayand_JSLS_2019.pdf), search snippet).
- **Explicit teaching helps.** Explicit instruction is associated with better accuracy, and perception-training approaches for Spanish rhotics have been compared (Herd, Jongman & Sereno 2013, cited in [core.ac.uk](https://core.ac.uk/download/213394009.pdf), search snippet). Visual feedback in Praat improved English speakers' L2 Spanish stops (see Q6).
- **Accent marks and recognition.** A Rocket Spanish user reported the recognizer turning spoken "sí" into "si" and marking a correct answer wrong ([Rocket Languages forum: "si" issue](https://www.rocketlanguages.com/forum/spanish-feedback-and-comments/module-24-speech-recognition-issue-with-si)). Azure's prosody scoring (stress and intonation) exists only for en-US ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)).
- **Spain vs Mexico in Azure.** Azure pronunciation assessment supports es-ES and es-MX and suggests "run[ning] various accent models (es-ES, es-MX) to determine the one that achieves the highest score" ([MS Learn language support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment)).
- **Speechace notation.** Speechace documents a Spanish (es-ES and es-MX) phonetic notation for its scoring output ([Speechace docs: Spanish phonetic notation](https://api-docs.speechace.com/guides-on-common-topics/phonetic-notation/spanish-es-es-es-mx)).
- **Apps that come close.** Fluent Forever has minimal-pair "Pronunciation Trainers" and supports Spanish ([blog](https://blog.fluent-forever.com/?p=58809); [help](https://help.fluent-forever.com); search snippets). Busuu's LLM pronunciation feedback is only in the English and Spanish courses ([Busuu help, snippet](https://help.busuu.com/hc/en-us/articles/19367617005970-Mastering-language-skills-through-speaking-practice)). Neither source says the app targets specific Spanish sounds such as r/rr.
- **What our tips cover** ([src/lib/mock/lessons.ts](../../src/lib/mock/lessons.ts)):
  - spelling-to-sound: silent h, ll, qu, j;
  - stress: café, estación, dónde;
  - question intonation;
  - soft "de" (a spirantization cue);
  - r in "derecha", described as a roll.

### Inferences
**Suggested A1 priority list** (from the findings above):
1. tap vs trill (pero/perro, caro/carro, "r" at the start of a word);
2. pure vowels with no reduction or glide (no "uh" in unstressed syllables; "e" and "o" without a y/w glide);
3. unaspirated p/t/k;
4. soft b/d/g between vowels ("todo", "nada", "lago");
5. stress placement, shown by written accents (está/esta, papá/papa, habló/hablo).

**What can be checked with what:**
- **Plain word-level recognition (our current Web Speech API setup)** can check contrasts that change the word:
  - r/rr pairs such as pero/perro and caro/carro;
  - stress pairs such as está/esta, as long as we stop stripping accents for those items.
- **Phoneme scoring (Azure or Speechace)** is needed for contrasts that do not change the word:
  - vowel reduction;
  - aspiration;
  - soft b/d/g.
- **b/v.** Spanish b and v share one pronunciation; English speakers may give v its English lip-on-teeth sound. This is general knowledge I did not source this session (see Gaps). Word-level recognition will likely accept either, so it can only be taught, not graded.
- **Our accent stripping.** Because `norm()` removes accents, we currently accept "esta" for "está" (and vice versa). That is lenient, which is good for frustration but prevents any stress feedback. Homophones such as si/sí should stay accent-insensitive because they sound the same, which the Rocket complaint illustrates.
- **Competitive gap.** No competitor seems to drill English-speaker-specific Spanish problems in a structured way. A short "sound clinic" (r/rr, vowels, p/t/k, soft d), built from minimal pairs, slow audio, record-and-compare and targeted tips, would stand out.

### Gaps
- I found no study in this session on English speakers' b/v errors in L2 Spanish, or on L2 Spanish stress placement with outcome data.
- The vowel and VOT findings come from snippets and abstracts; effect sizes and full results were not read.
- I found no app documentation showing targeted Spanish r/rr or vowel drills with automatic scoring.
- I found no independent check of how well Azure's or Speechace's es-ES/es-MX phoneme scores detect English-accent errors (for example, whether a reduced unstressed vowel lowers the score).
- I did not confirm Azure's phoneme inventory or ordering for es-ES/es-MX (needed to map unnamed phoneme scores to letters).

## 3. What are the limits of the Web Speech API (browser support, accuracy, network, phoneme scores, privacy)?

### Takeaway
As of 2026-12-12, the Web Speech API returns only text with a confidence value and alternatives. It cannot score sounds.
- **Chrome and Edge (desktop and Android):** work, using server-based recognition by default.
- **Chrome desktop on-device mode:** opt-in, Chrome 139+, with a one-time language-pack download.
- **Firefox:** desktop only, since Firefox 160 on 10 November 2026, and on-device only.
- **Safari:** works with the `webkit` prefix, but has been reported not to work in iOS Home Screen web apps. That is a direct risk for our installable PWA.

Also, the comment in our code saying Firefox does not support it is now out of date.

### Cited Findings
**Support matrix** ([MDN browser-compat-data, SpeechRecognition.json](https://github.com/mdn/browser-compat-data/blob/main/api/SpeechRecognition.json), read 2026-12-12, unless another source is cited in the row):

| Browser | SpeechRecognition | On-device (`processLocally`, `available()`, `install()`) | `phrases` (contextual biasing) | Other notes |
|---|---|---|---|---|
| Chrome desktop | `webkit` prefix since 33; unprefixed since 139 | since 139 | since 142 | BCD: "You'll need to serve your code through a web server for recognition to work" |
| Chrome Android | yes (mirrors Chrome) | not supported | not supported | `continuous`: "The property can be set, but has no effect" |
| Edge | mirrors Chrome in BCD | Local model only in Edge Canary/Dev 150.0.4076+ behind the flag "Speech Recognition with on-device model"; local languages: en-US, de-DE, it-IT, pt-PT, **es-ES**, ko-KR ([Edge docs, updated 2026-11-23](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/speech-recognition-api)) | mirrors Chrome | Edge says local mode means "speech input… never leaves the device, and isn't collected to train AI models" |
| Firefox desktop | since **160** (released **2026-11-10**) | on-device only: "now available on desktop… in 40 languages. Recognition is not supported on Android, and neither is remote (cloud) recognition" ([Firefox 160 release notes](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Releases/160)) | "Phrases can be set but do not affect recognition" | Mozilla says it "will not automatically work for every website" ([Mozilla Connect](https://connect.mozilla.org/t5/discussions/firefox-now-understands-speech-and-it-stays-on-your-device-%EF%B8%8F/td-p/150231), search snippet) |
| Firefox Android | not supported | — | — | [bug 1244242](https://bugzil.la/1244242) |
| Safari (macOS and iOS) | `webkit` prefix since 14.1 | not supported | not supported | `continuous` was partial until Safari 17 ("Returns multiple results when set to `false`") |

**iOS Home Screen web apps (installed PWAs)**
- WebKit's bug tracker says the "SpeechRecognition API is not available in SafariViewController and web apps added to Home Screen for now" ([WebKit bug 225298](https://bugs.webkit.org/show_bug.cgi?id=225298), search snippet; reports from 2021–2023).
- An Apple Developer Forums post reports a PWA voice button that works in Safari but "when I add my application to the iOS home screen, it no longer works" ([Apple Developer Forums 748048](https://developer.apple.com/forums/thread/748048), search snippet).
- whatpwacando.today contradicts itself on this ([whatpwacando.today](https://whatpwacando.today/speech-recognition), search snippet).
- In WKWebView, `webkitSpeechRecognition` exists on `window` but does not work, because the permission prompt never appears (search snippet from the same result set), so feature detection alone can mislead.

**Server vs on-device, network and privacy**
- MDN: "The browser decides where speech recognition is performed. Depending on the browser, your audio might be sent to a server-based recognition service, in which case recognition won't work offline, or it might be processed on the user's device" ([MDN: Using the Web Speech API, modified 2026-11-16](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)).
- On-device mode "ensures that neither the audio nor the transcribed speech is sent to a third-party service" (same source).
- Requirements of on-device mode (same source):
  - It requires a "one-time language pack download for each language".
  - `start()` without the pack installed fails with `service-not-allowed`.
  - Access is controlled by the `on-device-speech-recognition` Permissions-Policy.
  - A `quality` option distinguishes short commands from dictation.
- Chrome's language packs are about 60 MB each on Windows, macOS and Linux ([blink-dev, Intent to Ship: On-device Web Speech API](https://groups.google.com/a/chromium.org/g/blink-dev/c/VNOok2dbmHM), search snippet).
- A developer-preview thread comment says on-device Web Speech was disabled on ChromeOS because the implementation was incomplete ([chrome-ai-dev-preview thread](https://groups.google.com/a/chromium.org/g/chrome-ai-dev-preview-discuss/c/Rlyc2uAsFCY), search snippet).
- I found no authoritative list of Chrome's on-device languages. A Chromium speech source file lists es, es-ES, es-MX and es-US, but it is unclear whether those are on-device packs ([Chromium source](https://chromium.googlesource.com/chromium/src.git/+/main/chrome/browser/speech/chrome_speech_recognition_service.cc), search snippet).

**Accuracy and what the API returns**
- "The `nomatch` event is supposed to handle the first case, although in most cases the recognition engine will return something, even if it is unintelligible" ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)).
- Uncommon or similar-sounding words get misrecognized. MDN's own demo heard "azure" as "as you" and "khaki" as "car key". The `phrases` boost (0.0–10.0) improved this in MDN's anecdotal test (same source).
- Results are transcripts ordered "from most to least confident" with a `confidence` value. MDN does not define the confidence scale (same source).
- The API has no phoneme, syllable or prosody output (same source). Our own code comment says the same: "It tells us which words were heard, not how well they were pronounced" ([src/lib/listen.ts](../../src/lib/listen.ts)).
- A speech-API vendor argues the browser API is "Chromium-biased", inconsistent across browsers and offers no server control ([AssemblyAI explainer](https://www.assemblyai.com/explore/web-speech-api), search snippet). This is a vendor with a commercial interest.
- Babbel's web version uses speech recognition in Chrome, and in other browsers only for six languages, Spanish among them ([Babbel support, snippet](https://support.babbel.com/hc/en-gb/articles/19211305815570-Speech-recognition)).

**speechSynthesis support** ([MDN BCD SpeechSynthesis.json](https://github.com/mdn/browser-compat-data/blob/main/api/SpeechSynthesis.json)):
- Supported in Chrome 33, Edge 14, Firefox 49 (Android 62), Safari 7 and Samsung Internet 3.0.
- Not supported in Android WebView.
- MDN notes that voices come from the operating system and that Chrome requires waiting for `voiceschanged` ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)).

### Inferences
- **Code comments are out of date.** [src/lib/listen.ts](../../src/lib/listen.ts) says "Firefox does not", and the unsupported message says "Try Chrome or Edge". Since 2026-11-10, Firefox desktop users will find `SpeechRecognition`, but only on-device. Our default `processLocally = false` path may fail or need `install()` there; this needs testing.
- **Installed iPhone PWA is the biggest risk.** If Home Screen web apps still lack SpeechRecognition, "repeat after the tutor" and the checkpoint may fail silently there. The app should:
  1. detect the failure through the error event;
  2. fall back to recording the learner and sending the audio to a server-side STT or pronunciation API (Q4), or to a self-graded "listen and compare" mode.
- **On-device opt-in is cheap.** Set `processLocally` where `available()` reports es-ES (Chrome desktop 139+, Firefox 160+, Edge Dev). It improves privacy and offline use at the cost of a ~60 MB download. Chrome Android and Safari will still use the cloud path or nothing.
- **Our scoring is generous.** Best-of-5 matching plus accent stripping makes our grade lenient. Because the recognizer's language model tends to output a real Spanish word, a mispronounced but guessable word often passes. This suits beginners (in line with Duolingo's leniency direction) but cannot tell learners which sound to fix.
- **`phrases` could help, with care.** Contextual biasing (Chrome 142+ desktop only) could cut false "not heard" results on lesson vocabulary. It would also raise false acceptances, so it should not be used for minimal-pair checks.

### Gaps
- I could not confirm the current iOS 26 behaviour of SpeechRecognition in Home Screen web apps; the sources are from 2021–2023.
- I did not verify which backend Edge stable uses for cloud recognition, or whether Chrome's on-device packs include es-ES and es-MX.
- I did not verify whether Firefox 160's 40 on-device languages include Spanish.
- I found no published accuracy figures for browser recognition of Spanish spoken by English learners.
- I did not check `MediaRecorder` support on iOS Safari (needed for any record-and-upload fallback).

## 4. Which alternatives could a web app use, and what do they cost? How do they stream from the browser, and how fast are they?

### Takeaway
Three APIs can score individual Spanish sounds:
- **Azure AI Speech pronunciation assessment** (es-ES and es-MX). It returns word and phoneme accuracy, fluency, completeness and omission/insertion detection for the price of ordinary speech to text, about $1.00 per audio hour, with 5 free hours a month. Phoneme names, syllables and prosody are en-US only.
- **Speechace**, which documents es-ES and es-MX phoneme-level scoring; pricing is by quote.
- **SpeechSuper**, which lists Spanish; its pricing is unverified.

General transcription APIs (OpenAI, Deepgram, AssemblyAI, Google, ElevenLabs) cost about $0.003–0.017 per minute and are good for open-ended role-play, but they give words, not pronunciation scores. At A1 usage of a few seconds per attempt, any of these costs well under $1 per active learner per month.

### Cited Findings
#### APIs that score pronunciation (phoneme level)
**Azure AI Speech: pronunciation assessment** (docs updated 2026-11-30)
- **Locales.** 33 locales are supported, including **es-ES** and **es-MX** ([MS Learn language support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment)).
- **Scores returned** ([MS Learn: how to use pronunciation assessment](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)):
  - **AccuracyScore**: "how closely the phonemes match a native speaker's pronunciation", at phoneme, syllable (en-US only), word and full-text level.
  - **FluencyScore**: "how closely the speech matches a native speaker's use of silent breaks".
  - **CompletenessScore**: the ratio of pronounced words to the reference text.
  - **PronScore**: an overall score.
  - **ErrorType**: None, Omission, Insertion, Mispronunciation, UnexpectedBreak, MissingBreak or Monotone. "Mispronunciation" applies when a word's AccuracyScore is below 60.
- **Features limited by locale** (same source):
  - Phoneme names: IPA in en-US only; SAPI in en-US and zh-CN only. "For other locales, you can only get the phoneme score."
  - Syllable groups: en-US only.
  - Spoken-phoneme alternatives (`NBestPhonemes`): en-US only.
  - Prosody: "only available in the en-US locale".
  - Content scores (vocabulary, grammar, topic) and prosody: en-US only ([MS Learn: pronunciation assessment tool](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool)).
- **Modes** ([MS Learn how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)):
  - Scripted (with a reference text) and unscripted.
  - Unscripted uses a different recognition model. Microsoft recommends transcribing with standard STT first and then running a scripted assessment if accurate text matters.
  - "Uninterrupted streaming mode" is supported.
  - Audio over 30 seconds needs continuous mode, in which `EnableMiscue` is not supported.
  - A JavaScript streaming sample exists.
- **Pricing in Microsoft's words** ([MS Learn tool page, Pricing](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/pronunciation-assessment-tool)):
  - "As a baseline, usage of pronunciation assessment costs the same as speech to text for Standard or commitment tier pricing."
  - Accuracy, fluency, completeness and miscue are included in the baseline STT price; prosody is an add-on charge.
  - The Azure pricing page lists pronunciation assessment as an "enhanced add-on feature… per hour per feature", but its dollar figures did not render ([Azure Speech pricing](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/)).
- **Prices from the [Azure Retail Prices API](https://prices.azure.com/api/retail/prices)** (queried 2026-12-12; eastus; serviceName "Foundry Tools", productName "Azure Speech"):

  | Meter | Price |
  |---|---|
  | S1 Speech To Text (real-time) | **$1.00 per hour** |
  | S1 Speech to Text Enhanced Feature Audio | $0.30 per hour |
  | S1 Speech to Text Batch | $0.18 per hour |
  | Fast Transcription | $0.36 per hour |
  | Fast Transcription Promo (effective 2026-09-01) | $0.10 per hour |

- **Free tier (F0)** ([Azure pricing page](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/)): "5 audio hours free per month" for real-time STT. The page also lists "MAI Transcribe-2" as "a limited-time promotional offer through 12/31/2026".

**Speechace**
- Documents Spanish (es-ES and es-MX) for pronunciation and fluency. Its v9.9 release notes say es-es and es-mx were added ([Speechace docs: speaking practice in Spanish and French](https://api-docs.speechace.com/solutions/speaking-practice-in-spanish-and-french); [Spanish phonetic notation](https://api-docs.speechace.com/guides-on-common-topics/phonetic-notation/spanish-es-es-es-mx); search snippets).
- Word and sentence scoring, phoneme feedback and fluency work for both dialects. Grammar, vocabulary and coherence scores are not available for Spanish (search snippets of the same docs).
- Pricing is not published; G2 says to contact the vendor ([G2](https://www.g2.com/products/speechace-api/pricing)). A third party shows a start of about $40/month, a free trial, and a Basic tier with 5,000 requests of 15 seconds and a 30-second audio cap ([FitGap](https://us.fitgap.com/products/speechace-api)). This is unverified.

**SpeechSuper**
- Listed as supporting 8 languages, Spanish among them, with "phoneme score", mispronunciation and syllable-stress feedback ([G2 seller page](https://www.g2.com/sellers/speechsuper), search snippet).
- Official API samples are on GitHub ([SpeechSuper-API-Samples](https://github.com/speechsuper/SpeechSuper-API-Samples)).
- An aggregator lists pricing from $0.004 per request with a $20 monthly minimum ([smallest.ai listing](https://smallest.ai/voice-ai-apps/speechsuper) / [callin.io listing](https://callin.io/ai-tools/speechsuper), search snippet; unverified, and I am not sure which of the two pages states it).

#### General speech to text (words only; no pronunciation scores)
**OpenAI** ([OpenAI API pricing](https://developers.openai.com/api/docs/pricing), 2026-12-12)

| Model | Price |
|---|---|
| gpt-transcribe | ~$0.0045/min |
| gpt-4o-mini-transcribe | $1.25 / $5.00 per 1M tokens (~$0.003/min) |
| gpt-4o-transcribe | $2.50 / $10.00 per 1M tokens (~$0.006/min) |
| gpt-4o-transcribe-diarize | ~$0.006/min |
| Whisper | $0.006/min |
| gpt-live-transcribe (live) | ~$0.017/min |
| gpt-realtime-whisper (live) | ~$0.017/min |
| gpt-realtime-translate (live) | ~$0.034/min |
| gpt-realtime-2.1 (speech-to-speech) | audio $32 input / $64 output per 1M tokens, $0.40 cached |
| gpt-realtime-2.1-mini | audio $10 / $20 per 1M tokens |
| gpt-live-1.1 | $0.05/min active, $0.02/min standby, billed per second |

- Older realtime models are still listed: gpt-realtime-2, gpt-realtime-1.5, gpt-realtime and gpt-realtime-mini.

**Deepgram** ([Deepgram pricing](https://deepgram.com/pricing), 2026-12-12)

| Model | Mode | Price |
|---|---|---|
| Nova-3 Monolingual | streaming | $0.0048/min (was $0.0077) |
| Nova-3 Multilingual | streaming | $0.0058/min (was $0.0092) |
| Flux STT English | streaming | $0.0065/min |
| Flux STT Multilingual | streaming | $0.0078/min |
| Nova-3 | pre-recorded | $0.0043/min (mono), $0.0052/min (multi) |

- $200 in free credit. Billing is "per second with no minimum".
- "Nova models support 60+ languages"; the page does not name Spanish.

**AssemblyAI** ([AssemblyAI pricing](https://www.assemblyai.com/pricing), 2026-12-12)

| Model | Mode | Price |
|---|---|---|
| AssemblyAI-STT-3.7 | pre-recorded | $0.21/hr |
| Universal-2 | pre-recorded | $0.15/hr |
| AssemblyAI-STT-3.7-Realtime | streaming | $0.30/hr |
| AssemblyAI-STT-3.7-Realtime-Agent | streaming | $0.45/hr |

- **Changes:** Universal-3.5 Pro is marked deprecated (it "routes to AssemblyAI-STT-3.7 after retirement"). Universal-Streaming English and Multilingual ($0.15/hr) are "replaced by AssemblyAI-STT-3.7-Realtime".
- Streaming is billed on session connection time, not audio length.
- $50 in free credit. STT-3.7 covers 32 languages; the page does not confirm Spanish streaming.

**Google Cloud Speech-to-Text** ([Google STT pricing](https://cloud.google.com/speech-to-text/pricing); search snippets of cached and localized copies, not confirmed live)
- $0.016/min for the first 500,000 min/month, falling to $0.01, $0.008 and then $0.004 per minute at higher volumes.
- Chirp is a V2-only "standard" model.
- Dynamic Batch is about $0.003/min.
- Billing increment conflicts between copies (per second vs 15-second increments).

**ElevenLabs Scribe** ([ElevenLabs API pricing](https://elevenlabs.io/pricing/api), 2026-12-12)
- $0.20/hr for Scribe v3/v2 batch and $0.22/hr for Scribe v3 Live / v2 Realtime.
- Keyterm prompting is +$0.05/hr. Scribe v1 is no longer listed.

**Azure Voice Live API** (speech-to-speech; [Retail Prices API](https://prices.azure.com/api/retail/prices))
- Example meter: "Voice Live API Pro – LLM Audio Input Tokens" $0.032 per 1K and "LLM Audio Output Tokens" $0.064 per 1K. That equals $32/$64 per 1M, the same as OpenAI's realtime audio rate.

**Free on-device browser recognition**
- Chrome 139+ desktop, Firefox 160+ desktop, and Edge Canary/Dev with a flag (es-ES included) (see Q3).

#### Streaming from the browser, and latency
- **OpenAI Realtime over WebRTC:** the browser gets a short-lived credential (an ephemeral key) from our server, then opens a peer connection. Microphone audio and model speech travel as media tracks, while a data channel carries JSON events ([OpenAI Realtime WebRTC guide](https://developers.openai.com/api/docs/guides/realtime-webrtc), search snippet). Azure documents the same pattern ([MS Learn realtime audio WebRTC](https://learn.microsoft.com/en-ie/Azure/foundry/openai/how-to/realtime-audio-webrtc), search snippet).
- **AssemblyAI:** our server issues temporary tokens; the browser opens a WebSocket with them. Tokens are single-use, and the stream expects 16 kHz mono PCM, so browser audio has to be resampled ([AssemblyAI blog: voice-to-text in JavaScript](https://www.assemblyai.com/blog/voice-to-text-javascript), search snippet).
- **Deepgram:** a search summary describes Deepgram's live-streaming guide (WebSocket, interim results, end-of-speech detection, an example using `model=nova-3`), but I did not capture the guide's URL or read Deepgram's browser token docs. The pricing page confirms streaming models and per-second billing ([Deepgram pricing](https://deepgram.com/pricing)).
- **Azure Speech SDK for JavaScript:** Microsoft links a JavaScript (Node) sample for streaming pronunciation assessment ([MS Learn how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)). I did not verify a browser-microphone sample this session.
- **Latency and accuracy claims** are vendor-published and not comparable:
  - AssemblyAI publishes streaming word error rates of 5.53% for its Universal-3.5 Pro Realtime vs 8.87% for Deepgram Flux ([AssemblyAI blog](https://assemblyai.com/blog/best-api-models-for-real-time-speech-recognition-and-transcription), search snippet).
  - ElevenLabs markets realtime STT "under 200ms" ([ElevenLabs blog](https://elevenlabs.io/blog/real-time-speech-to-text-under-200ms), title).
  - A third-party roundup warns that vendors' published prices and latency figures are not like-for-like ([itechguides](https://www.itechguides.com/best-real-time-speech-to-text-apis-for-live-apps-and-voice-agents), search snippet).

### Inferences
**Cost per attempt** (assumes per-second billing, which I did not verify for Azure real-time):
- Azure: a 4-second "repeat after me" attempt at $1.00/hr costs about $0.0011, so 1,000 attempts cost about $1.11. The 5 free hours a month cover about 4,500 attempts.
- **Example learner:** 2 lessons/day × 10 attempts × 4 s × 30 days ≈ 40 minutes of audio a month. That costs about:
  - $0.67 on Azure pronunciation assessment;
  - $0.12 on gpt-4o-mini-transcribe;
  - $0.19–0.23 on Deepgram Nova-3 streaming;
  - about $0.20 on AssemblyAI realtime, if the session is open only while the learner speaks.
- A 5-minute checkpoint role-play on gpt-live-1.1 costs about $0.25 at the active rate.

**Suggested architecture:**
1. Keep the free Web Speech API as the fast path where it works, to check that the words were said.
2. Add Azure pronunciation assessment (es-ES, matching our Spain-flavoured course: euros, bocadillo, billete) for repeat-after-me drills. Use its word and phoneme scores to colour sub-word problems, and map unnamed phoneme scores to our own phoneme spelling of the target phrase.
3. Use the same Azure (or Speechace) call as the fallback when browser recognition is missing (iOS installed PWA, Firefox without the pack, Chrome Android quirks).

**Vendor trade-offs:**
- Speechace's documented Spanish phonetic notation suggests it may return named phones for Spanish, which would be an advantage over Azure; this needs checking.
- For the open-ended role-play checkpoint, a word-level STT (Deepgram, AssemblyAI, OpenAI) plus Claude for grading content is cheaper and better suited than pronunciation scoring. A realtime speech-to-speech model makes sense only if we want a live spoken partner.
- **Privacy:** sending learner audio to any of these vendors means storing or processing voice data, which needs disclosure. Speak's privacy notice, for example, covers audio collection for pronunciation evaluation.

### Gaps
- I found no independent latency measurements for Azure pronunciation assessment, Deepgram, AssemblyAI or OpenAI from browsers.
- I found no independent accuracy data for any vendor's Spanish pronunciation scores on English-L1 learners.
- Google STT and TTS prices could not be confirmed on the live English page (it renders with JavaScript only).
- Official SpeechSuper pricing, and Speechace list pricing, were not found.
- I did not confirm the meaning of Azure's "Enhanced Feature Audio" meter (assumed to be the per-feature add-on, e.g. prosody), or whether Azure real-time STT bills per second.
- I did not research in-browser open-source phoneme recognition (for example wav2vec2-style phoneme models run with WebGPU), which could avoid per-minute costs.
- I did not verify AssemblyAI's or Deepgram's Spanish streaming support, or the token-to-minute ratio for realtime audio.

## 5. Tutor voice: native recordings vs neural TTS, Spanish voice quality, Spain vs Latin American voices, costs, and slowed playback

### Takeaway
Our browser `speechSynthesis` voice is free, but its quality and even its availability depend on the learner's device. Cloud neural TTS gives consistent Spanish voices in both Spain and Latin American accents for about $15–30 per million characters, or $40–80 at ElevenLabs. An entire A1 course of fixed phrases, in normal and slow versions, could be pre-generated and cached for a few dollars. Competitors slow audio either with a slow-playback button (Duolingo's turtle adds pauses between words) or with selectable speaking speed, which our app already has.

### Cited Findings
**Browser voice**
- `speechSynthesis` uses whatever synthesis the operating system has ("most OSes have some kind of speech synthesis system, which will be used by the API… as available"); Chrome requires waiting for `voiceschanged`. MDN's demo exposes `rate` from 0.5 to 2 ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)).
- Android WebView lacks SpeechSynthesis ([MDN BCD](https://github.com/mdn/browser-compat-data/blob/main/api/SpeechSynthesis.json)).
- Our app sets `lang = "es-ES"` and rate 0.9 or 0.55 without choosing a voice ([src/lib/speak.ts](../../src/lib/speak.ts)).

**Azure AI Speech TTS** ([MS Learn language support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts), updated 2026-11-30)
- 22 Spanish locales with about 100 voice entries across neural types (Standard, Multilingual, HD, HD Flash, HD Omni).
- es-ES has 27 entries and es-MX has 33; every other locale, including es-US, has 2.
- Viseme IDs and blend shapes are available for all Spanish locales (Avatar tab).
- Prices ([Retail Prices API](https://prices.azure.com/api/retail/prices), eastus, 2026-12-12): Neural TTS **$15 per 1M characters**; Neural HD **$22 per 1M** (effective 2026-03-01); Neural Long Audio $100 per 1M.
- Free tier: 0.5M neural characters a month ([Azure pricing page](https://azure.microsoft.com/en-us/pricing/details/cognitive-services/speech-services/)).

**Amazon Polly** ([AWS Polly pricing](https://aws.amazon.com/polly/pricing/))
- Prices per 1M characters: Standard $4, Neural $16, Long-Form $100, Generative $30.
- Free tier: Standard 5M characters/month; Neural 1M/month, Long-Form 500K/month and Generative 100K/month, each for the first 12 months.
- Spanish voices ([AWS Polly voices](https://docs.aws.amazon.com/polly/latest/dg/available-voices.html)):

  | Locale | Voices |
  |---|---|
  | es-ES | Lucia (generative, neural, standard); Sergio (generative, neural); Conchita and Enrique (standard); Alba and Raúl (long-form) |
  | es-MX | Mia (generative, neural, standard); Andrés (generative, neural) |
  | es-US | Lupe (generative, neural, standard); Pedro (generative, neural); Carlos (generative); Penélope and Miguel (standard) |

**Google Cloud TTS** ([Google TTS pricing](https://cloud.google.com/text-to-speech/pricing); localized copies via search snippets)
- Chirp 3: HD: $30 per 1M characters ("US$0.00003 per character"). Instant custom voice: $60 per 1M.
- Older price lists show Standard $4 and Neural2 $16 per 1M.
- SSML tags (except `<mark>`) count toward billed characters.
- Gemini TTS models are priced per token.

**OpenAI TTS** ([OpenAI pricing](https://developers.openai.com/api/docs/pricing))
- gpt-4o-mini-tts: $0.60 per 1M text input tokens and $12 per 1M audio output tokens.
- tts-1: $15 per 1M characters. tts-1-hd: $30 per 1M characters.

**ElevenLabs** ([ElevenLabs API pricing](https://elevenlabs.io/pricing/api), 2026-12-12)
- Per 1K characters: v4 (newest) $0.08; v4 Turbo $0.04; v3 $0.08; v3 Conversational $0.04; Multilingual v2 $0.08; Flash/Turbo v2.5 $0.04.
- Plans:

  | Plan | Price/month | v4 characters included |
  |---|---|---|
  | Free | $0 | 10,000 |
  | Starter | $6 | 75,000 |
  | Creator | $22 | 275,000 |
  | Pro | $99 | 1,238,000 |
  | Scale | $299 | 3,738,000 |
  | Business | $990 | 12,375,000 |

**Deepgram Aura-2**
- $0.030 per 1K characters; Flux TTS $0.045 per 1K ([Deepgram pricing](https://deepgram.com/pricing)).

**Native recordings vs TTS**
- Mango explicitly prefers real recordings ([Mango: "why we still love using real recordings"](https://mangolanguages.com/resources/learn/general/mango-methods/the-voice-of-mango-why-we-still-love-using-real-recordings), title).
- Praktika users report AI-tutor Spanish mispronunciations ("gracias" said like "gracious"; "yo" sounding like "yo-yo") ([Trustpilot](https://uk.trustpilot.com/review/praktika.ai?page=6), search snippet).

**Spain vs Latin American Spanish**
- Praktika offers both a Mexican tutor (Valentina) and a Spain-based tutor (Lucía) ([App Store](https://apps.apple.com/us/app/-/id1624701477), search snippet).
- Fluent Forever supports Latin American and Castilian Spanish ([Fluent Forever help](https://help.fluent-forever.com), search snippet).
- Azure pronunciation assessment supports es-ES and es-MX ([MS Learn](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=pronunciation-assessment)).
- Edge's local recognizer supports es-ES only ([Edge docs](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/speech-recognition-api)).
- A user complained that an app's Spanish voice was Castilian when they wanted Latin American, noting that Colombian, Chilean, Mexican and Uruguayan Spanish are distinct ([Apple Community thread](https://discussions-cn-prz.apple.com/thread/254039074), search snippet).

**Slowed playback**
- Duolingo's turtle replays "more slowly, with pauses between words" ([Duolingo blog](https://blog.duolingo.com/learning-with-hearing-aids/)). A community extension, "Duolingo TTS Controls", adds a speed slider; one user uses it to speed the turtle up because "the spaces between words are way too long" ([Firefox add-on reviews](https://addons.mozilla.org/nl/firefox/addon/duolingo-tts-controls/reviews/?score=4), search snippet).
- Jumpspeak documents slowing the speaker ([Jumpspeak help](https://help.jumpspeak.com/article/30-how-can-i-slow-down-the-speech-of-the-speaker)).
- **[HAVE]** Our app has slow audio at rate 0.55 and a slow/normal/fast conversation toggle ([src/lib/speak.ts](../../src/lib/speak.ts); [ConversationScreen.tsx](../../src/components/conversation/ConversationScreen.tsx)).

### Inferences
- **Pre-generating the course is cheap.** Example: ~1,500 phrases × ~25 characters × 2 speeds ≈ 75,000 characters. That costs about:
  - $1.13 on Azure neural, or $1.65 on Azure HD;
  - $1.20 on Polly neural;
  - $2.25 on Google Chirp 3 HD or OpenAI tts-1-hd;
  - $6 on ElevenLabs v4.

  The audio files can be cached by the service worker for offline PWA use. Live TTS is then needed only for dynamic text (role-play replies, translator output).
- **Consistency.** A fixed, chosen es-ES voice avoids the device lottery of `speechSynthesis`, including the risk that a learner hears a non-Spanish voice when no es-ES voice is installed (unverified). It also lets us match the recognizer locale (es-ES) and the course's Spain vocabulary.
- **Better slow audio.** Pre-rendered slow versions, using an SSML rate or pauses between words like Duolingo's turtle, are likely to sound more natural than browser `rate = 0.55` on low-quality system voices. Making pauses optional answers the Duolingo add-on complaint.
- **Accent choice.** Offering an es-MX voice option later would follow Praktika and Fluent Forever. Azure, Polly and ElevenLabs all have both accents.
- **Native recordings** for a small core set (sound-clinic minimal pairs, the five vowels, r/rr) would avoid TTS mispronunciations where precision matters most.

### Gaps
- I found no independent listening test comparing Spanish TTS quality across Azure, Google, Polly, OpenAI and ElevenLabs.
- I did not verify that OpenAI's or Deepgram Aura-2's voices offer selectable Spain vs Latin American accents.
- Google's free-tier and Gemini-TTS details are unconfirmed.
- I did not verify which Spanish voices `speechSynthesis` exposes by default on Windows, macOS, iOS and Android.
- I found no evidence on whether slowed TTS helps learners more than natural-speed native audio.

## 6. Evidence on effectiveness, and user complaints

### Takeaway
Feedback from speech-recognition-based pronunciation training has a medium average benefit in ESL/EFL research (g = 0.69 across 15 studies). Spanish-specific classroom studies show visual feedback (learners comparing their waveforms with a native speaker's) improves English speakers' Spanish stops. The evidence is mostly on English learners, small studies and short treatments. User complaints cluster around:
- recognition rejecting correct answers, or accepting wrong ones;
- accent and dialect mismatch;
- microphone and noise problems;
- AI tutors that mispronounce;
- speech features that break on some platforms.

ASR also has a measured accuracy gap for non-native speech.

### Cited Findings
#### Effectiveness
- **Meta-analysis.** Ngo, Chen & Lai (2024, *ReCALL*) pooled 15 studies with 38 effect sizes (2008–2021) and found a medium overall effect, g = 0.69, for ASR in ESL/EFL pronunciation training. They attribute inconsistent primary results to different ASR programs, pronunciation measures and treatment lengths ([Cambridge Core](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D), search snippet).
- **Systematic review.** Amrate & Tsai (2025, *ReCALL*) note that CAPT systems "are further enhanced with automatic speech recognition (ASR), which provides learners with instantaneous speech-to-text conversion, error detection, and personalized feedback" ([Cambridge Core PDF](https://resolve.cambridge.org/core/services/aop-cambridge-core/content/view/71E786F7DFC99727837909FDED7A2320/S0958344024000181a.pdf/computer-assisted-pronunciation-training-a-systematic-review.pdf), search snippet).
- **ASR plus peer correction.** Sun (2023, *Frontiers in Psychology*): "the ASR group with peer correction outperformed the CG in all measures of L2 pronunciation, including accentedness and comprehensibility" ([PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10469312/), search snippet).
- **Visual feedback for L2 Spanish** (Olson and colleagues, using Praat):
  - Olson (2014) found "a significant improvement of L2 stop production relative to a control group" for intervocalic stops in an L2 Spanish classroom.
  - Offerman & Olson (2016) targeted English vs Spanish VOT differences and tested whether gains generalized.
  - Olson & Offerman (2021): "All forms of visual feedback significantly improved L2 Spanish pronunciation", with larger gains after longer training.
  - Olson (2022): visual feedback may be limited by "how intuitive the visual representation is" (for example, vowel duration).

  Sources: [Benjamins, JSLP](https://www.benjamins.com/catalog/jslp.20005.ols); [Purdue e-Pubs](https://docs.lib.purdue.edu/lcpubs/18); [core.ac.uk](https://core.ac.uk/download/220148391.pdf); [Purdue instructional resources](https://www.cla.purdue.edu/academic/slc/research/bilingualism/instructional-resources.html); search snippets.
- **Feedback quality concerns.** A review of pronunciation software found the products provide "insufficient feedback to learners about their speech", and that feedback features vary and are often not grounded in research ([Issues and Trends in Educational Technology, U. Arizona](https://journals.uair.arizona.edu/index.php/itet/article/download/20140/21378), search snippet).
- **Duolingo's leniency.** Duolingo's grading reportedly accepts slight segmental variation ([PSLLT](https://iastatedigitalpress.com/psllt/article/15439/galley/13486/view), search snippet). Duolingo itself said it planned more lenient grading for beginners "to reduce frustration" ([Duolingo blog, snippet; now 404](https://blog.duolingo.com/how-were-improving-learning-with-anonymized-speech-data)).

#### Complaints and failure modes
- **Rejected correct answers and accent marks.** A Rocket Spanish user says "sí" was recognized as "si" and marked wrong ([Rocket forum](https://www.rocketlanguages.com/forum/spanish-feedback-and-comments/module-24-speech-recognition-issue-with-si)). Another says the software "would reject the words pronounced incorrectly and when I corrected my pronunciation it accepted them". Users report that a headset boom mic helped, and that skipping a phrase and retrying a minute later sometimes worked ([Rocket forum: poor recognition](https://www.rocketlanguages.com/forum/spanish-feedback-and-comments/solving-the-poor-language-recognition-dilemma), search snippet).
- **Microphone and noise.** A language app's help centre advises reducing background noise, imitating the native speaker and switching the speech engine ([Palteca help](https://help.palteca.com/en/articles/14766256-why-is-speaking-not-recognizing-what-i-am-saying), search snippet). Babbel advises speaking "clearly and at a natural pace" ([Babbel support, snippet](https://support.babbel.com/hc/en-gb/articles/19211305815570-Speech-recognition)).
- **Unreliable or finicky recognition:**
  - TruAccent "can be finicky" ([Reviewed](https://www.reviewed.com/products/rosetta-stone)).
  - Duolingo recognition is "inconsistent" for some reviewers ([G2](https://g2.com/products/duolingo/reviews?page=5)).
  - Praktika's voice recognition and pronunciation correction are "often found inaccurate or unhelpful" ([Trustpilot](https://uk.trustpilot.com/review/praktika.ai?page=6)).
  - All search snippets.
- **Platform breakage.** Speech recognition fails in iOS Home Screen web apps ([Apple Developer Forums](https://developer.apple.com/forums/thread/748048); [WebKit bug 225298](https://bugs.webkit.org/show_bug.cgi?id=225298); search snippets).
- **Accent and dialect mismatch.** A user wanted a Latin American voice and got Castilian ([Apple Community](https://discussions-cn-prz.apple.com/thread/254039074), search snippet).
- **Bias against non-native speech:**
  - A medical-transcription study found Whisper's error rate about 11 percentage points higher for non-native English speakers than native ones. WhisperX narrowed the gap to 3.4 points and LLM post-correction to 1.7 points, which was not statistically significant ([GCN summary of npj Digital Medicine study](https://gcn.com/text-ai-speech-like-whisper-transcribes/23126/), search snippet).
  - Feng et al. quantified ASR bias by gender, age, regional accent and non-native accent, with phoneme-level analysis ([arXiv 2103.15122](https://arxiv.org/pdf/2103.15122)).
  - A 2025 paper tested five ASR systems on L2-ARCTIC learner speech: Whisper and AssemblyAI were closest to human accuracy on read speech, and RevAI was best on spontaneous speech ([arXiv 2503.06924](https://arxiv.org/pdf/2503.06924), search snippet).
  - A 2025 paper notes "substantial WER gaps" between L1 and L2 English speech ([arXiv 2506.04364](https://arxiv.org/html/2506.04364v1)).
  - **Contrary result:** a small Leiden bachelor thesis found no significant differences across language groups for Whisper, wav2vec2 and Canary ([Leiden thesis](https://theses.liacs.nl/pdf/2024-2025-NanhekhanTThalia.pdf), search snippet).
- **Reddit.** My searches did not surface relevant r/languagelearning or r/Spanish threads (see Gaps).

### Inferences
- **The evidence supports our direction** (repeat-after-me with automatic feedback) and supports adding:
  1. visual or record-and-compare feedback, especially for Spanish stops and VOT, where the Spanish-specific evidence is;
  2. more specific feedback than pass/fail, since reviewers criticise "insufficient feedback".
- **Strict grading frustrates beginners, and ASR is less accurate for accented speech.** Feedback should therefore:
  - be framed as "the app heard…" rather than "you were wrong";
  - offer retry, slow replay and "skip for now" options;
  - aim for intelligibility, not nativeness.
- **The bias data favour designs that tolerate errors:**
  - lenient pass thresholds;
  - never blocking progress on a recognizer verdict;
  - letting learners self-assess after record-and-compare.
- **Complaint patterns map to concrete fixes:**
  - mic or noise issues → a mic test and an input-level meter;
  - accent marks → accent-insensitive matching for homophones;
  - dialect → a voice/locale choice;
  - iOS PWA → a fallback path.

### Gaps
- I found no meta-analysis specific to L2 Spanish or to English-L1 learners of Spanish. The g = 0.69 figure comes from ESL/EFL studies (2008–2021) and was read from the abstract and snippets; I did not read the moderator results, such as which feedback type worked best.
- I found no published effectiveness data for any named commercial app's pronunciation feature (Duolingo, Babbel, ELSA and others).
- Searches did not surface Reddit threads (r/Spanish, r/languagelearning), and I did not systematically mine app-store reviews. The complaint evidence comes from forums, help centres, Trustpilot and review sites.
- I found no data on how often browser speech recognition wrongly rejects correct Spanish phrases from beginners.
