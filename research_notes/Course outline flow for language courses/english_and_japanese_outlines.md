# Speaking-first A1–A2 outlines for English (taught in the learner's own language) and Japanese (for English speakers)

*Researched 2026-12-21. Scope: English for adult speakers of Portuguese, Spanish, Indonesian and Vietnamese, and Japanese for English speakers. Out of scope: French, Italian, German and Portuguese courses, and general CEFR and licensing material. Links to local files point to the Talkly repo. "Search snippet" means the claim came from a search result and was not confirmed by fetching the page.*

## 1. English: do apps use one outline for every base language or one per first language, and what do they localize?

### Takeaway
No source shows any app writing a different topic sequence for each first language. Duolingo, the market leader, now builds one base course and adapts it for each base language. What changes is the hints, translations, UI and (in Duolingo's 2025 "shared content" system) the course text. Babbel says it tailors courses to the learner's native language, but its examples are about emphasis and explanations, not a different sequence. AI tutors (ELSA, Praktika) put the learner's own language mainly into explanations at A1–A2. The Japan Foundation does the same with its Marugoto coursebook: one syllabus, published in localized editions.

### Cited Findings
- Duolingo (Dec 11, 2019, Pajak and Tsai) said it was "rebuilding some of Duolingo's most popular courses from scratch", and that for "a Spanish or Portuguese speaker learning English, those courses now cover all the A1- and A2-level content". At that time, Duolingo Stories existed for Spanish, Portuguese and Chinese speakers learning English. — [Duolingo blog](https://blog.duolingo.com/how-weve-improved-the-duolingo-learning-experience-this-year-and-a-sneak-peek-toward-2020)
- Duolingo (Apr 30, 2025) launched 148 courses in under a year using generative AI and an internal "shared content" system. The system creates a high-quality base course and then customizes it for dozens of languages; the example given is a French course for English speakers adapted for Mandarin speakers. The courses started at beginner level, with advanced content to follow. — [Duolingo investor release](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses) (seen in search; direct fetch returned 403); [TechCrunch](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai)
- The Batch (June 4, 2025) reports that Duolingo "starts by building a base course and uses AI to translate it into numerous languages". Spanish, French, German, Italian, Japanese, Korean and Mandarin are now offered in all 28 user languages; English is not named in that list. The article gives no detail on human review. — [The Batch, DeepLearning.AI](https://www.deeplearning.ai/the-batch/duolingo-turns-to-ai-translation-to-expand-its-most-popular-courses-to-all-28-user-languages)
- Duolingo (Aug 7, 2024, Danchen Yang) said its new B1/B2 English units "can be introduced to the millions of learners in our 20+ English courses". The lessons don't use translations, but learners "can still see hints in their own language". Sections 5–6 are B1 and Sections 7–8 are B2. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-teaches-english)
- Duolingo Japan's blog (Sept 5, 2024) says the same content is in the English course offered in 20+ languages. The new lessons have no Japanese translations, but Japanese hints are available when learners get stuck. — [Duolingo blog (Japanese)](https://blog.duolingo.com/duolingo-english-courses/)
- Babbel says its language experts build each course around the learner's native language instead of simply translating it. Its blog examples: English speakers and French speakers learn Spanish differently; Polish speakers struggle with English articles because Polish has none; German speakers find French "pouvoir" and "savoir" harder to tell apart than Italian speakers do. — [Babbel blog](https://blog.babbel.com/your-native-language-determines-how-you-learn/) (company claims from search snippets; the old "Babbel tailors courses to your native language" URL now redirects to an unrelated 2020 article, so a fetch did not confirm them). Babbel also says course availability varies by native language. — [Babbel support](https://support.babbel.com/hc/articles/205600508)
- ELSA Speak's "Bilingual Mode" is for A1 and A2 beginners: the AI avatar speaks to the learner in their mother tongue while the learner answers in English. It is limited to Grammar and Vocabulary game types, and Vietnamese is supported. — [ELSA help center](https://elsanow.freshdesk.com/en/support/solutions/articles/31000176386-bilingual-mode) (search snippet; direct fetch on 2026-12-21 returned 404)
- Praktika says its AI tutors explain in the learner's native language: they start in the learner's language and move to English gradually, so complete beginners can follow from the first lesson. — [Praktika blog](https://praktika.ai/blog/best-apps-to-learn-english) (vendor claim)
- Speak has localized sites for Korea, Japan and Brazil (speak.com/ko, /jp, /pt-br). Its App Store listing shows support for 16 languages, including Indonesian, Portuguese, Spanish and Vietnamese. No source confirmed explanations in the learner's own language inside lessons. — [Speak](https://www.speak.com/); [App Store](https://apps.apple.com/us/app/speak-language-learning/id1286609883) (search snippets)
- Marugoto is published in localized editions. Starter (A1) e-books exist in English, Traditional Chinese, French, Nepali, Brazilian Portuguese and German, and local publishers print overseas editions in Korea, China, Indonesia, Thailand, the Philippines, Vietnam, Malaysia, India, Peru and Egypt. — [Marugoto series page](https://marugoto.jpf.go.jp/en/about/series/). The Starter can-do checklist is published in several languages, including Indonesian. — [Marugoto Can-do Check (ID)](https://marugoto.jpf.go.jp/assets/docs/download/starter_a/MarugotoStarterActivitiesCan-doCheck_ID.pdf)
- Talkly already shares a topic spine across courses. The French draft's Unit 1 is "the same situation as the Spanish course's Unit 1, made natural for the French of France". — [content/drafts/fr/unit-1.json](C:/Users/fitsu/Desktop/ai-speaking-tutor/content/drafts/fr/unit-1.json)
- Talkly's interface is already translated into en, pt, es, id and vi, which matches the four expected base languages plus English. — [src/lib/i18n/index.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/i18n/index.ts)
- Spanish drafts wait for review by a Spanish speaker before they are applied. — [content/syllabus.md](C:/Users/fitsu/Desktop/ai-speaking-tutor/content/syllabus.md)

### Inferences
- The best-supported design is one English outline (topics, grammar order, checkpoints) shared by all four base languages, plus a layer for each base language: glosses, hints, translations of the tutor's replies, guide text, and a small set of guide notes and feedback rules specific to one first language. This matches what Duolingo does now (shared base, localized hints) and what the Japan Foundation does with Marugoto (one syllabus, localized editions).
- Duolingo's 2019 wording suggests English courses for Spanish and Portuguese speakers used to be built separately. By 2024–2025 the evidence points to one common core with localized hints and translations. The industry moved from separate courses per base language to a shared base plus localization.
- At A1, learners need explanations in their own language (ELSA's and Praktika's beginner modes do this). Duolingo drops translations at B1–B2. For Talkly: write the A1 guide fully in the learner's language. At A2, keep the guide in their language with English examples. Keep Maya's role-play speech in English throughout, since the course is speaking-first.
- The English audio is the same for every base language, so English TTS clips can be recorded once and shared. Each new base language adds text only (glosses, guide, tips, checkpoint scene and task labels, reply translations), and each needs a reviewer fluent in that language, just as the Spanish drafts need one.
- The glosses should match the learner's variety of their own language: Latin American (Mexican) Spanish for Mexico and Brazilian Portuguese for Brazil. Talkly's Spanish course teaches Spain Spanish, so its wording must not leak into the Spanish glosses (for example "móvil" or "vosotros"). Check which variety src/lib/i18n/es.ts and pt.ts use.

### Gaps
- Busuu and Cambly: I found no source on whether their English content differs by base language.
- No source says outright whether Duolingo's older A1–A2 English courses for Portuguese, Spanish, Indonesian and Vietnamese speakers have been merged into one shared base. The 2024 posts only imply a common core for new content.
- Speak: I could not verify whether its curriculum is built for each market (it started with Korea).
- I found no study comparing learning outcomes of separate courses per first language against a shared outline with notes for each first language.

## 2. English: which first-language difficulties should shape the outline, and which belong only in the guide and feedback?

### Takeaway
Learner-corpus evidence shows that the first language changes how accurately learners use English grammar endings and the order in which they master them. The shared outline should therefore build extra recycling for the items that are hardest for speakers of isolating languages like Vietnamese and Indonesian, and still hard for Spanish and Portuguese speakers: plural -s, third-person -s, past -ed and articles. Most other transfer problems belong in guide notes, pronunciation tips and feedback rules for one first language. Examples: dropped subjects and "I have 30 years" for Spanish and Portuguese speakers; an added vowel before s-clusters and after final consonants; dropped final consonants for Vietnamese and Indonesian speakers.

### Cited Findings
- Murakami and Alexopoulou (2016) studied six English grammar endings in learners from seven first-language groups across five proficiency levels, using the Cambridge Learner Corpus. They report "clear L1 influence on the absolute accuracy of morphemes and their acquisition order", and the endings that encode concepts specific to one language are the most affected. Published in SSLA 38(3), 365–401. — [Cambridge Core](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/l1-influence-on-the-acquisition-order-of-english-grammatical-morphemes/3263C3E82ECA4A7EB19D8F50E45FA1C3)
- White (1985, Language Learning 35(1), 47–62) found that adult Spanish-speaking learners accepted ungrammatical English sentences with no subject: about 30–40% by a later paper's account, and significantly more often than French speakers. Acceptance fell as proficiency rose. — [McGill eScholarship](https://escholarship.mcgill.ca/downloads/7p88cn13f); [White, Springer chapter](https://link.springer.com/chapter/10.1007/978-94-009-3727-7_10) (figures from secondary citations; the original was not read)
- Spanish and Portuguese speakers add a vowel before initial /s/ clusters ("e-spain"), and longer clusters bring more added vowels. This comes from Rauber (2002), who replicated Carlisle (1991, Applied Linguistics 12: 76–95). — [Rauber thesis, UFSC](https://core.ac.uk/download/30363722.pdf). Spanish speakers even hear an illusory [e] before s-clusters. — [de Leeuw et al. 2019](https://ueaeprints.uea.ac.uk/92230/1/de_Leeuw_Illusory_vowels_in_Spanish_English_sequential_bilinguals_Evidence_that_accurate_L2_perception_is_neither_necessary_nor_sufficient_for_accurate_L2_production_2019_Accepted.pdf)
- Brazilian Portuguese learners most often add a vowel after English word-final consonants, which follows from Brazilian Portuguese syllable structure. — [ERIC ED476290](https://files.eric.ed.gov/fulltext/ED476290.pdf). With final /t/ and /d/, /t/ is more prone to palatalization and aspiration errors and /d/ to an added vowel. — [Final alveolar stops in BP/English](https://www.academia.edu/610913/Production_of_final_alveolar_stops_in_Brazilian_Portuguese_English_interphonology); [Palatalization in BP/English](https://www.researchgate.net/publication/228513898_Palatalization_in_Brazilian_PortugueseEnglish_interphonology)
- Vietnamese has no plural marker (a numeral or quantifier shows number) and uses one verb form for all subjects, so learners often leave out third-person -s. — [SJSU guide](https://www.sjsu.edu/wac/docs/VietnameseEnglishGuide.pdf). Vietnamese marks time with time words, not tense, which leads learners to use the present for the past. — [Kerr 1988, QJER](http://www.iier.org.au/qjer/qr4/kerr.html). Learners drop or weaken final consonants, and those sounds carry plural -s and third-person -s. — [Dong 2024, e-FLT](https://e-flt.nus.edu.sg/v21n12024/dong.pdf). Other problems: /θ/ and /ð/, final consonants, consonant clusters, stress and rhythm. — [Intelligible pronunciation for Vietnamese learners](https://www.researchgate.net/publication/350389866_INTELLIGIBLE_PRONUNCIATION_TEACHING_ENGLISH_TO_VIETNAMESE_LEARNERS)
- Indonesian rarely allows consonant clusters at the end of a word, so learners drop final consonants. This weakens past -ed and plural -s, and plural, possessive and third-person endings may be weakened or left out. — [ResearchGate paper on Indonesian-influenced English](https://www.researchgate.net/publication/405761231_Common_Characteristics_of_English_Influenced_by_Indonesian_Language_Patterns_A_Transfer_Linguistics_and_Communication_Perspective) (one secondary source)
- Swan and Smith, *Learner English* (2nd ed., Cambridge University Press, 2001), has 22 chapters, one per language background, written by specialists. The 2nd edition added chapters on Malay/Indonesian, Korean and Polish. I found no Vietnamese chapter. — [Cambridge University Press](https://www.cambridge.org/9780521779395); [Cambridge Core](https://www.cambridge.org/core/books/learner-english/AD1F3E59EFD6214E40C8FBCB242C071A)

### Inferences
- **Changes to the shared outline, for every base language:** recycle -s, -ed and articles in a spiral. Teach plural -s with numbers early (café, shopping). Introduce third-person -s in "Work" and "My day" and practice it in every later unit. Add "a/an" before jobs ("I'm a nurse"). Spanish and Portuguese leave the article out ("soy médico"), and Indonesian and Vietnamese have no articles at all. Teach past -ed with its three sounds (/t/, /d/, /ɪd/) in the "Last weekend" unit. These are the endings the corpus study shows to be affected by the first language, and the Vietnamese and Indonesian sources show they are hard to hear and say.
- **Guide notes and feedback for one first language only (same sequence):**
  - Spanish and Portuguese: "I'm 30", not "I have 30 years", in the age lesson (an unsourced but standard example). Always use a subject ("It's raining", "It's cold"), which is the dropped-subject transfer White found. Put adjectives before nouns. Use do in questions and negatives. No added vowel before s-clusters ("street", "Spain", "study").
  - Portuguese only: no added vowel after final consonants ("Facebook-ee"), and no palatalized t/d ("chee" for "tea").
  - Vietnamese and Indonesian: final consonants and clusters, th, stress and rhythm, and time words versus tense.
  - Note on he/she: Indonesian and Vietnamese pronouns don't map neatly onto he/she. This is my own linguistic knowledge, not sourced here, so verify it.
- **Limit of speech recognition:** browser speech recognition relies on a language model, so it may write "works" even if the learner said "work". It may also ignore an added vowel. Matching the transcript alone probably cannot catch dropped -s or -ed or an added vowel. That would need sound-level scoring or a Gemini judgment on the audio. Test this before promising feedback on endings. The earlier speech research may help: [pronunciation_speech_tech.md](C:/Users/fitsu/Desktop/ai-speaking-tutor/research_notes/Language%20learning%20app%20feature%20ideas/pronunciation_speech_tech.md).

### Gaps
- Indonesian learner English rests on one secondary source; I did not read the Malay/Indonesian chapter of Swan and Smith.
- I found no evidence that Mexican Spanish and Brazilian Portuguese speakers need a different English order.
- I found no study showing that a sequence tailored to the first language beats a shared sequence with notes for each first language.

## 3. English: American or British English?

### Takeaway
Both varieties are legitimate at A1–A2. Cambridge's A2 Key word list and the English Vocabulary Profile cover both and label the differences. Learners are in Brazil and Mexico (plus Indonesia and Vietnam), and Talkly's app text already uses American spelling. The consistent choice is to teach American English, accept British variants as correct, and explain the differences in the guide, the way the Spanish course treats Latin American Spanish.

### Cited Findings
- The English Vocabulary Profile "shows the most common words and phrases that learners of English need to know in British or American English", with each meaning given a level from A1 to B2 in the word lists. — [A2 Key Vocabulary List, August 2025](https://www.cambridgeenglish.org/images/506886-a2-key-2020-vocabulary-list.pdf)
- The A2 Key list labels variants "Br Eng" and "Am Eng", for example "biscuit (Br Eng) (Am Eng: cookie)" and "bookshop (Br Eng) (Am Eng: bookstore)". It lists pairs such as apartment/flat, cell phone/mobile, grey/gray and jewellery/jewelry. — same source
- Cambridge English has a page for parents on choosing American or British English. — [Cambridge English](https://www.cambridgeenglish.org/learning-english/parents-and-children/information-for-parents/tips-and-advice/should-my-child-learn-american-or-british-english/index.aspx) (not fetched; content not checked)
- The British Council's LearnEnglish site uses British spelling ("organised", "practise", "favourite"). — [British Council A2 page](https://learnenglish.britishcouncil.org/level/understand-your-level/a2-pre-intermediate)
- I found no official Duolingo statement on which variety its English course teaches. — (search only)
- Talkly's app text uses American spelling, per the user's standing instruction. — [MEMORY.md](C:/Users/fitsu/.claude/projects/c--Users-fitsu-Desktop-ai-speaking-tutor/memory/MEMORY.md). The Spanish course teaches one variety and shows the other in guide notes, using `GuideRegional = { en, spain, latam, note? }`. — [src/lib/course/types.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/course/types.ts)

### Inferences
- Teach American English, with en-US for speech recognition and voices. List British forms as also correct (flat, mobile, "have got", "at the weekend"). Reuse the `regional` guide field for US/UK pairs.
- For Brazil and Mexico, American English is the natural default. That is a plausibility argument; I found no survey to back it.

### Gaps
- I found no source on which variety adult learners in Brazil, Mexico, Indonesia or Vietnam prefer, or which variety Speak, ELSA, Praktika or Duolingo officially teach.

## 4. English: which A1–A2 inventories set the order?

### Takeaway
The Core Inventory for General English (British Council and EAQUALS) gives the most usable A1 and A2 grammar lists, vocabulary areas and speaking can-dos for ordering units. The A2 Key word list gives 25 topic areas, and the A2 Key speaking test gives the model for the final checkpoint: a personal interview plus a discussion of likes and dislikes with reasons. The English Vocabulary Profile, built from the Cambridge Learner Corpus, levels individual words and meanings. Talkly's 25-unit Spanish spine maps onto these with few changes.

### Cited Findings
- **Core Inventory, A1 grammar (2018 posters):** common and demonstrative adjectives; adverbs of frequency; comparatives and superlatives; going to; how much/how many and very common uncountable nouns; I'd like; imperatives (positive and negative); very basic intensifiers; can/can't/could/couldn't; past simple of "to be"; past simple; possessive adjectives; possessive 's; common prepositions; prepositions of place; prepositions of time, including in/on/at; present continuous; present simple; simple personal pronouns; questions; there is/are; "to be", including questions and negatives.
  - A1 vocabulary: food and drink; nationalities and countries; personal information; things in the town, shops and shopping; basic verbs.
  - Source: [Core Inventory posters, 2018 update (Eaquals)](https://www.eaquals.org/wp-content/uploads/Core-Inventory-Posters-2018-update.pdf). I extracted the text from the PDF locally.
- **Core Inventory, A1 speaking can-dos:**
  - Basic greetings and goodbyes; asking how people are; interacting in a simple way if one can repeat, repair and get help.
  - Asking and answering simple personal questions ("What's your name?", "How old are you?") if the other person speaks slowly.
  - Giving personal information (address, phone number, nationality, age, family, hobbies); describing oneself, one's family and where one lives.
  - Strategies: saying "I don't understand" and asking someone to repeat.
  - Source: same PDF.
- **Core Inventory, A2 grammar:** comparatives (with "than" and "the"); superlatives (with "the"); adverbial phrases of time, place and frequency, including word order; adverbs of frequency; articles with countable and uncountable nouns; much/many; future with will and going to; gerunds; going to; imperatives; can/could; have to; should; past continuous; past simple; common phrasal verbs; possessives 's and s'; prepositional phrases of place, time and movement; on/in/at for time; present continuous; present continuous for future; present perfect; questions; verb + -ing or infinitive (like, want, would like); wh- questions in the past; zero and first conditional.
  - A2 vocabulary: adjectives for personality and description; feelings; food and drink; things in the town, shops and shopping; travel and services.
  - Source: same PDF.
- **Core Inventory, A2 speaking can-dos:**
  - Interaction: asking how people feel; simple questions about home and country, work and free time, and likes and dislikes; questions about a past event; making, accepting and politely refusing invitations; making and accepting apologies.
  - Production: describing oneself, family and other people; education and present or last job; hobbies; home; what one did at the weekend or on the last holiday; plans for the weekend or next holiday.
  - Strategies: starting, keeping up and ending a short conversation; asking for clarification; asking someone to repeat more simply.
  - The poster's A2 example sentences include a holiday story told in sequence ("First we went to Naples… After that… Finally…").
  - Source: same PDF.
- The Core Inventory document dates from April 2011, the posters were updated in 2018, and both are "published with the British Council". — [Eaquals resources page](https://www.eaquals.org/resources/the-core-inventory-for-general-english/). Its authors are Brian North, Angeles Ortega and Susan Sheehan, and it covers functions, grammar, discourse markers, vocabulary and topics by CEFR level. — [TeachingEnglish, British Council](https://www.teachingenglish.org.uk/article/british-council-eaquals-core-inventory-general-english?page=1) (search snippet). Glyn Jones (2015) validated it for the British Council against learner writing. — [British Council research](https://www.britishcouncil.org/research-insight/validating-core-inventory-general-english)
- The A2 Key Vocabulary List (August 2025) grew from the Council of Europe's Waystage (1990) specification plus high-frequency vocabulary from corpus evidence. It covers vocabulary learners must understand and vocabulary they must produce. It is updated using the Cambridge Learner Corpus ("over 44 million words") and the English Vocabulary Profile, and sensitive topics such as war and politics are excluded. — [A2 Key Vocabulary List](https://www.cambridgeenglish.org/images/506886-a2-key-2020-vocabulary-list.pdf)
- **A2 Key topic lists (Appendix 2):** Appliances; Clothes and Accessories; Colours; Communication and Technology; Documents and Texts; Education; Entertainment and Media; Family and Friends; Food and Drink; Health, Medicine and Exercise; Hobbies and Leisure; House and Home; Measurements; Personal Feelings, Opinions and Experiences (adjectives); Places: Buildings; Places: Countryside; Places: Town and City; Services; Shopping; Sport; The Natural World; Time; Travel and Transport; Weather; Work and Jobs. — same source
- **A2 Key Speaking:**
  - It takes 8–10 minutes per pair (13–15 minutes for three) and is held face to face with two examiners.
  - Part 1 (3–4 minutes): answering questions with factual or personal information.
  - Part 2 (5–6 minutes): discussing likes and dislikes and giving reasons.
  - It "shows you can take part in a conversation by answering and asking simple questions".
  - The other papers are Reading and Writing (1 hour, 50% of marks) and Listening (30 minutes, 25%).
  - Source: [Cambridge A2 Key format](https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/format/)
- The English Profile research program analyzes learner language to show what learners can and can't do at each CEFR level, in grammar, functions and vocabulary. — [English Profile Programme: the first three years](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B38E07193AFBADA096CA556CE35503D5/S2041536210000061a.pdf/english_profile_programme_the_first_three_years.pdf) (search snippet)
- Talkly's Spanish outline has 25 units aimed at DELE A2, whose speaking part is a short talk, a photo description and a role-play. — [content/syllabus.md](C:/Users/fitsu/Desktop/ai-speaking-tutor/content/syllabus.md)

### Inferences
Proposed English spine, a draft built from the findings above. The level in brackets is the Core Inventory level; notes for one first language go in the guide and feedback only.

| # | Talkly topic | English focus | Notes for one first language |
|---|---|---|---|
| 1 | Hello and introductions | I'm…, What's your name?, I'm from… (to be, pronouns, questions) [A1] | es/pt: always say the subject |
| 2 | At the café | I'd like…, a/an, Can I have…?, How much is it? [A1] | vi/id: plural -s with numbers |
| 3 | Getting around | Where's…?, There's a…, turn left (there is/are, place prepositions, imperatives) [A1] | es/pt: added vowel before "street", "station" |
| 4 | Shopping | this/that/these/those, How much are…?, Do you have…? [A1; countables A2] | vi/id: plural -s |
| 5 | Days, times, plans | on Monday, at six, Are you free…?, Let's… (time prepositions, do-questions) [A1] | es/pt: do in questions |
| 6 | Hotel | I have a reservation, Is there…?, The shower doesn't work [A1] | all: doesn't |
| 7 | Family | my/his/her, 's, How old…? I'm 30 [A1] | es/pt: not "I have 30 years"; id/vi: he/she |
| 8 | Work and studies | What do you do? I'm a nurse. She works in… (third-person -s, a/an with jobs) [A1] | es/pt: article with jobs; id/vi: -s |
| 9 | Describing people | She's tall, he has short hair, a friendly man [A1] | es/pt: adjective before noun |
| 10 | Home | There's a…, next to, under [A1] | — |
| 11 | My day | I get up at…, usually, never (frequency adverbs, phrasal verbs) [A1/A2] | id/vi: -s |
| 12 | Free time | I like swimming, I can…, me too / me neither [A1] | es/pt: "I like swim" |
| 13 | Weather and dates | It's raining, It's cold, on May 12th (present continuous, "it" as subject) [A1] | es/pt: "Is raining" |
| 14 | Clothes | Can I try it on?, too big, cheaper than [A1/A2] | — |
| 15 | Restaurant | Could I have…?, some/any, much/many [A2] | — |
| 16 | Health | My head hurts, You should…, I have to… [A2] | — |
| 17 | Experiences | Have you ever…?, I've lost my keys (present perfect) [A2] | es/pt: uses of the perfect differ |
| 18 | Plans | I'm going to…, I'm meeting… on Friday, I'll… [A2] | — |
| 19 | Last weekend | I worked, I went, What did you do? (past simple, wh- questions in the past) [A2] | -ed: es/pt added vowel; id/vi dropped consonant |
| 20 | Last holiday | First… then… after that… finally [A2] | — |
| 21 | Spanish "When I was little" → "What was happening" | I was living in…, "used to" as a set phrase (past continuous) [A2] | — |
| 22 | Phone and errands | Can I speak to…?, Could you…?, I'd like to make an appointment [A2] | — |
| 23 | Instructions and advice | Take…, Don't…, If you…, you should (imperatives, should, zero/first conditional) [A2] | — |
| 24 | Opinions and comparisons | I think…, I agree, the best (superlatives) [A2] | — |
| 25 | Ready for A2 Key | Part 1 personal questions; Part 2 likes and dislikes with reasons; "Could you repeat that?" | — |

- Where English differs from the Spanish spine:
  - Spanish Unit 21 is built on the imperfect tense, which has no single English match. The Core Inventory's A2 list has the past continuous but not "used to", so Unit 21 becomes past continuous with "used to" as a set phrase (or is replaced).
  - The final unit trains A2 Key's interview and likes/dislikes discussion, not DELE's photo description.
  - The Spanish guide's ser/estar notes have no English equivalent. Do in questions, third-person -s and articles become the guide's recurring topics.
- Use the A2 Key list to check vocabulary (it marks both varieties) and the English Vocabulary Profile to check each phrase's level.

### Gaps
- I could not retrieve the English Grammar Profile's A1/A2 entries: englishprofile.org returned 404, and the online database is interactive. Its size and structure are unverified.
- I read only the Core Inventory posters, not the full 2011 document with its examples and discourse markers for each level.
- I did not retrieve the language specifications (grammar list) in the A2 Key handbook.

## 5. Japanese: script strategy (romaji, kana, furigana, kanji) in apps and in Marugoto and the JF Standard

### Takeaway
The leading courses agree on the broad pattern. Speech comes first. Romaji is either optional (Duolingo) or used early alongside kana (Marugoto A1). Hiragana comes early, then katakana. Kanji arrive gradually as whole words with readings attached, and at A1 they are for recognition only (Marugoto doesn't teach kanji writing). Rosetta Stone and LingoDeer let learners choose the script display. For a speaking-first app, that points to a display setting (romaji / kana / kanji with furigana) plus a separate kana track.

### Cited Findings
- Duolingo (Sept 6, 2023; Strong, Denter and Chan):
  - Hiragana comes first; katakana is "woven into lessons early in Section 1"; kanji come later in Section 1 and are "spread out".
  - "Duolingo teaches kanji as part of whole words and introduces them gradually."
  - A Characters tab has three charts with tracing, matching and spelling exercises.
  - Romaji is optional, turned on with "Show pronunciation" in profile settings.
  - No kanji count is given.
  - Source: [Duolingo blog](https://blog.duolingo.com/learning-to-read-japanese-characters)
- Duolingo's Japanese course at launch (May 2017) taught all hiragana, all katakana and a set of basic kanji, and covered JLPT N5 vocabulary and grammar. Reports conflict on the count: 88 kanji in Duolingo's launch post, "nearly 100" in Japan Today. — [TechCrunch 2017](https://techcrunch.com/2017/05/18/duolingo-adds-support-for-japanese/amp/); [Japan Today](https://japantoday.com/category/tech/duolingo-introduces-new-way-to-learn-japanese); [Duolingo blog](https://blog.duolingo.com/how-we-invented-a-new-way-to-teach-one-of-the-most-difficult-languages-to-learn/) (counts from search snippets)
- A competitor's review (LingoDeer, August 2026) says Duolingo now has character tabs, kanji tracing, freehand writing and component exercises, and no furigana option. That partly conflicts with Duolingo's own description of its romaji/pronunciation options. — [LingoDeer blog](https://blog.lingodeer.com/duolingo-japanese-review/)
- Rosetta Stone's Japanese script options (Lesson Settings → Script System) are Hiragana & Katakana, Kanji/Furigana, Kanji, and Romaji. — [Rosetta Stone support](https://support.rosettastone.com/s/article/Multiscript-Language-Options?language=en_US) (page several years old)
- LingoDeer lets learners switch between kanji, hiragana and romaji display and uses Hepburn romaji by default. Reviews say its guided course ends around N4. — [LingoDeer kana page](https://www.lingodeer.com/japanese-alphabet/hiragana-katakana-kanji); [Class Central](https://www.classcentral.com/report/top-japanese-apps/) (reviews are secondary)
- Pimsleur is audio-first, with limited reading and kanji. — [Class Central](https://www.classcentral.com/report/top-japanese-apps/). Busuu has separate Hiragana & Katakana and Kanji courses, per one source. — [Toolradar](https://toolradar.com/guides/best-apps-to-learn-japanese) (both secondary)
- **Marugoto Starter (A1):**
  - The book "is written in both romaji and kana (except for the second half of the reading text)".
  - The activities book (Katsudoo) attaches kana to kanji words because "the objective Can-do is not to read (or become able to read) kanji"; the grammar book (Rikai) has a "Kanji" section.
  - "It does not matter in which order the student learns hiragana or katakana."
  - Speech comes first, and "romaji is provided alongside hiragana and katakana as a learning aid".
  - Source: [Marugoto Q&A on contents and structures](https://marugoto.jpf.go.jp/en/teacher/qateaching/)
- Marugoto Starter's checklist puts hiragana in Topic 1 and katakana in Topic 2, each with read-and-write goals. The teacher's notes say the book does not teach writing kanji. — [Starter Nihongo Check](https://marugoto.jpf.go.jp/assets/docs/download/starter_c/MarugotoStarterCompetencesNihongoCheck.pdf); [Starter teacher's notes](https://marugoto.jpf.go.jp/assets/docs/teacher/resource/starter_c/starter_competences_teachers_notes_EN.pdf); [Starter kanji list](https://www.marugoto.jpf.go.jp/assets/docs/download/starter_c/MarugotoStarterCompetencesKanjiList.pdf) (search snippets; the PDFs could not be read). Another snippet from the teacher's notes says the early topics are entirely in romaji. That differs from the Q&A page, which says the book uses both romaji and kana, and I could not verify it.
- GENKI keeps "Dialogue and Grammar" and "Reading and Writing" as separate sections. — [GENKI site](https://genki.japantimes.co.jp/site/whatis03.en.html)

### Inferences
- **Proposal for Talkly Japanese:**
  - Show each phrase in three layers, chosen by the learner: romaji (probably the default for Units 1–3), kana, and kanji with furigana.
  - Add a kana track that runs alongside the units without blocking speaking, like Duolingo's Characters tab and Marugoto's Topics 1–2.
  - Keep kanji for recognition only at A1–A2, as Marugoto does.
  - Teach kana by recognition and tapping, since the Talkly plan excludes typing exercises.
- **Romaji risks:** learners read romaji with English sounds, and Hepburn spelling can hide long vowels (ō). Keep the audio first, and spell long vowels consistently (ō, or ou/oo) so learners notice them.

### Gaps
- Renshuu: no source found. Busuu's romaji setting and the script order in Pimsleur's reading lessons: no source found.
- I found no script policy in the JF Standard itself, and nothing on how Minato courses handle scripts.
- I could not get Marugoto Starter's full topic list because the PDFs couldn't be read. Only Topic 3 (Food, たべもの) and Topic 4 (Home, いえ) are confirmed.

## 6. Japanese: politeness — desu/masu first, and when plain forms come

### Takeaway
Coursebooks teach the polite desu/masu style first and bring in plain (short) forms once the basic verb, adjective and te-form system is in place. GENKI uses only polite forms in Lessons 1–7. Lesson 8 ("Barbecue") adds plain forms for casual talk, opinions (~と思います) and reporting what someone said. Honorific and humble forms come in Lessons 19–20 of GENKI II. Marugoto uses the sentence endings ね and よ from A1 and teaches よ explicitly at A2.

### Cited Findings
- **GENKI 3rd edition syllabus, Lesson 8:** the can-dos are "Talk casually; Express thoughts and opinions; Report someone's speech; Request not to do; Talk about things we like/dislike to do". The grammar is "Short Forms; Short Forms in Informal Speech; Short Forms in Quoted Speech (~と思います / ~と言っていました); The Subject Particle が".
  - Lesson 9 adds "Past Tense Short Forms; Past Tense Short Forms in Informal Speech; Qualifying Nouns with Verbs and Adjectives", with the can-do "Talk casually about the things that happened in the past".
  - GENKI II adds "Honorific Verbs; Giving Respectful Advice" (with can-dos "Show our respect… Talk politely with bosses"), then "Extra-modest Expressions; Humble Expressions".
  - Source: [GENKI 3rd ed. syllabus, Japan Times](https://bookclub2.japantimes.co.jp/download/files/genki3/genki-3rd_syllabus_E.pdf). The PDF's text uses a scrambled font encoding, so I decoded it locally. The order of items is reliable. I assigned lesson numbers by matching content, and the GENKI workbook confirms Lesson 8.
- The GENKI Lesson 8 workbook section is titled "Short Forms (Informal Speech)". In casual questions, the か at the end drops and the intonation carries the question. — [Genki Study Resources](https://sethclydesdale.github.io/genki-study-resources/lessons/lesson-8/workbook-2) (secondary)
- In Marugoto, "'~yo' is explicitly introduced in Elementary 1 (A2) 'Katsudoo' Lesson 4". The endings ~ne and ~yo appear from Starter with minimal explanation. The page does not say when plain forms are taught. — [Marugoto Q&A](https://marugoto.jpf.go.jp/en/teacher/qateaching/)
- A university course has Level 2 students practice switching from formal to informal Japanese. — [Boise State Pathways Japanese](https://boisestate.pressbooks.pub/pathwaysjapanese/?p=45) (secondary)

### Inferences
- **Proposal:** A1 units use desu/masu throughout, including party role-plays with a new friend, because adults meeting for the first time normally use polite forms (my reasoning; no source). Plain forms start at the A1/A2 boundary, at about GENKI Lesson 8, after the te-form. Casual role-plays with friends (Momo) start from there.
- The `twins` field (tu/vous pairs in the French draft) can pair polite and plain questions, for example 食べますか？ / 食べる？.
- Keigo (honorific and humble speech) at A1–A2 is limited to set phrases: recognizing いらっしゃいませ, and using お願いします and ~ていただけますか. Using honorific and humble forms freely comes after A2.
- Answer checking should accept both polite and plain replies wherever the situation allows (`alsoRight`).

### Gaps
- I did not verify where Minna no Nihongo introduces plain forms (commonly said to be Lesson 20).
- I found nothing on when Marugoto or Duolingo introduce plain forms.

## 7. Japanese: core grammar order, JF Standard and Marugoto topics and can-dos, JLPT N5/N4 versus CEFR, and hours

### Takeaway
GENKI's syllabus gives a well-documented core order:
- X は Y です and questions
- shopping words and prices
- -masu verbs with particles and time words
- あります/います with location words, and the past tense
- adjectives and counting
- the te-form
- ~ている and counting people
- plain forms and が
- comparisons; ~たい and experiences
- explanations, advice and obligation

Marugoto is organized by topic, not by building grammar, at A1 and A2, with "I can" statements. Since December 2025 the JLPT shows a CEFR level for reference: an N5 pass (80+) counts as A1 and an N4 pass (90+) as A2, but only for listening and reading. FSI (the US Foreign Service Institute) puts Japanese in its hardest group: about 88 weeks, or 2,200 class hours, to professional proficiency.

### Cited Findings
- GENKI 3rd edition syllabus, decoded. Grammar items appear in this order, with the lesson's can-dos (the Japanese-script items such as ~てください could not be recovered from the PDF):

  | Lesson | Grammar | Can-dos |
  |---|---|---|
  | 1 | Question sentences; telephone numbers; time | Introduce ourselves; ask and tell people's names and majors |
  | 2 | — | Ask and answer how much things cost; do shopping; order food in a restaurant |
  | 3 | Verb conjugation; verb types and the "present tense"; particles; time references; frequency adverbs; word order; the topic particle は | Talk about daily activities; extend, accept and refuse invitations |
  | 4 | Describing where things are; past tense of です; past tense of verbs | Ask and describe where things or people are; talk about past events and past habits |
  | 5 | Adjectives (present tense, past tense, before nouns); counting | Talk about travel; describe people and things; make offers and invitations; talk about likes and dislikes |
  | 6 | Te-form; describing two activities | Make requests; ask for and give permission; talk about rules; offer help; give reasons |
  | 7 | Adjective/noun te-forms for joining sentences; counting people | Talk about family and friends; describe how people are dressed and how they look |
  | 8 | Short (plain) forms | See question 6 |
  | 9 | Past-tense short forms | See question 6 |
  | 10 | Comparing two items; comparing three or more | Compare things and people; talk about future plans; describe changes; talk about transportation and time required; ask about tours and make reservations |
  | 11 | — | Say what we want to do; talk about our experiences; introduce friends; talk about hometowns |
  | 12 | — | Give and ask for explanations; complain about something being too much; say what we have to do; describe symptoms; give advice |
  | GENKI II | Potential verbs ("Say what we can or cannot do"); volitional form; transitivity pairs; honorific and humble forms; passive, causative and causative-passive sentences | — |

  Source: [GENKI syllabus](https://bookclub2.japantimes.co.jp/download/files/genki3/genki-3rd_syllabus_E.pdf). Lesson numbers were assigned by matching content.
- **Marugoto's levels:** Starter (A1), Elementary 1 (A2), Elementary 2 (A2), Pre-Intermediate (A2/B1), Intermediate 1 (B1) and Intermediate 2 (B1). The Katsudoo book covers practical communication and the Rikai book covers the language system; "Both Katsudoo and Rikai can be main teaching materials". Elementary 2 covers "arranging a trip and describing a tourist destination". — [Marugoto series](https://marugoto.jpf.go.jp/en/about/series/)
- **Marugoto's approach (Q&A page):**
  - "The 'Marugoto' is not based on the accumulation of language items", so topics can be taught in any order.
  - Katsudoo works from examples toward the can-dos; Rikai explains sentence patterns first. Katsudoo should come first.
  - "We first need a large amount of spoken input to learn to speak a language." Listen before reading.
  - At A1/A2 the priority is to "manage to communicate even if they cannot pronounce the words fluently".
  - Source: [Marugoto Q&A](https://marugoto.jpf.go.jp/en/teacher/qateaching/)
- Marugoto Starter has 9 topics and 18 lessons, with Topic 3 Food (Lesson 5 "Do you like meat?") and Topic 4 Home. Its checklist has 50 can-dos: 36 speaking and interaction, 10 reading and 4 writing. Estimated classroom time is 30–40 hours. — [Starter Activities teacher's notes](https://marugoto.jpf.go.jp/assets/docs/teacher/resource/starter_a/starter_activities_teachers_notes_EN.pdf); [Starter Can-do Check](https://marugoto.jpf.go.jp/assets/docs/download/starter_a/MarugotoStarterActivitiesCan-doCheck.pdf); [Marugoto concept page](https://marugoto.jpf.go.jp/en/teacher/feature/) (search snippets; treat the hours and counts as unverified)
- The JF Standard's can-do statements begin with "I can", describe what a learner can get done, and cover six levels from A1 to C2. — [JF: What is the JF Standard](https://www.kyozai.jpf.go.jp/kyozai/help/about/jfscando/en/render.do)
- "JF Can-do for Life in Japan" (2019) has 381 can-dos at A1 (158) and A2 (223), written for foreign residents on Specified Skilled Worker visas. — [Japan Foundation Urawa](https://www.jpf.go.jp/e/urawa/e_rsorcs/seikatsu.html)
- The JFT-Basic test uses these can-dos, with daily-life situations such as hospitals and disaster preparedness. — [JFT-Basic](https://www.jpf.go.jp/jft-basic/e/about/index.html)
- Minato is the Japan Foundation's e-learning platform, with A1 and A2 courses. — [JF resource pamphlet 2025](https://www.jpf.go.jp/e/project/japanese/education/resource/dl/resource_pamphlet2025e.pdf) (search snippets)
- **JLPT and CEFR:** since the December 2025 JLPT, the score reports of people who pass show a CEFR level for reference (those who fail see an asterisk). The CEFR level covers listening and reading only. — [Japan Foundation notice (April 2026)](https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202601.html); [JLPT CEFR reference page](https://www.jlpt.jp/e/about/cefr_reference.html) (jlpt.jp was under maintenance when fetched; content via search snippet)

  | JLPT level | Total score → CEFR |
  |---|---|
  | N5 | 80+ → A1 |
  | N4 | 90+ → A2 |
  | N3 | 95–103 → A2; 104+ → B1 |
  | N2 | 90–111 → B1; 112+ → B2 |
  | N1 | 100–141 → B2; 142+ → C1 |

  The notice says: "It does not include 'Production' (referring to speaking and writing skills) or 'Interaction.'"
  - Conflict: an older Wikipedia table lists N5 as A1–A2. — [Wikipedia](https://en.wikipedia.org/wiki/Japanese-Language_Proficiency_Test). The official mapping takes precedence.
- **FSI:** Japanese takes about 88 weeks, or 2,200 class hours, to reach ILR level 3 (professional working proficiency). It sits in the hardest group with Arabic, Chinese and Korean, and is often marked "usually more difficult than other languages in the same category". — [CUNY Commons blog](https://chrysanthemum.commons.gc.cuny.edu/2021/05/is-japanese-a-really-difficult-language-the-u-s-department-of-state-thinks-so/); [World Economic Forum](https://weforum.org/stories/2018/07/these-are-the-most-difficult-languages-for-english-speakers-to-learn); [Wikibooks](https://en.wikibooks.org/wiki/Wikibooks:Language_Learning_Difficulty_for_English_Speakers) (secondary; state.gov returned 403)

### Inferences
Proposed Japanese spine, a draft. GENKI lesson numbers are approximate anchors. "Chunk" means a phrase taught whole before its grammar.

| # | Talkly topic | Japanese focus | GENKI |
|---|---|---|---|
| – | Kana track (runs alongside) | hiragana → katakana; script display setting | – |
| 1 | Hello and introductions | はじめまして、~です、~から来ました、よろしくお願いします; XはYです, の, か | 1 |
| 2 | At the café | ~をください／お願いします、いくらですか; これ/それ/あれ, numbers, prices | 2 |
| 3 | Getting around | ~はどこですか、~のとなり; まっすぐ行ってください as a chunk | 2, 4, 6 |
| 4 | Shopping | counters ~つ/~枚/~本, ~円 | 5 |
| 5 | Days, times, plans | -masu verbs; を/で/に/へ; time + に; ~ませんか/~ましょう | 3 |
| 6 | Hotel | ~はありますか; 予約しています, ~が使えません as chunks | 4 |
| 7 | Family | counting people, 結婚しています; 母/お母さん (own family vs someone else's) | 7 |
| 8 | Work and studies | ~で働いています、学生です | 7 |
| 9 | Describing people | i/na adjectives; 背が高い、髪が長い | 5, 7 |
| 10 | Home | あります/います + location words | 4 |
| 11 | My day | daily routine; 毎日/よく/時々; te-form for sequences | 3, 6 |
| 12 | Free time and likes | ~が好きです、私も; invitations | 5 |
| 13 | Weather and dates | 暑かったです; dates with irregular readings (ついたち, ふつか) | 5 |
| 14 | Clothes (A2 starts; plain forms enter) | 試着してもいいですか、~より安い | 6, 10 |
| 15 | Restaurant | ~にします、~が食べたいです | 11 |
| 16 | Health | ~んです、~ほうがいいです、~なければいけません | 12 |
| 17 | "What have you done?" | ~たことがあります、もう~ました／まだ~ていません | 9, 11 |
| 18 | Plans | ~つもりです; ~ようと思っています as a chunk | 10, 15 |
| 19 | Last weekend (casual) | plain past: 何した？ 映画を見た | 8, 9 |
| 20 | Last holiday | ~たり~たりしました | 11 |
| 21 | When I was little | ~とき、よく~ました (no separate past-habit tense) | 4 |
| 22 | Phone and errands | もしもし; いらっしゃいますか, ~ていただけますか as chunks | 16, 19 |
| 23 | Instructions and advice | ~てください、~ないでください、~たほうがいい | 6, 8, 12 |
| 24 | Opinions and comparisons | ~と思います、~より~のほうが | 8, 10 |
| 25 | A2 check | JF/Marugoto A2 can-dos; もう一度お願いします、~って何ですか | – |

- Some Spanish units don't carry over directly:
  - Japanese has no perfect tense, so the "What have you done?" unit uses experiences (~たことがある) and もう/まだ.
  - Japanese has no separate tense for past habits like the Spanish imperfect, so that unit uses ~とき and よく~ました.
  - Instructions use ~てください, so the te-form has to come early, at least as set phrases.
- Counters and dates have irregular readings (三本 さんぼん, 二日 ふつか). Answer checking must handle both numerals and readings (see question 8).
- Japanese is in FSI's hardest group, so it will likely need more lessons per can-do than Spanish: more lessons per unit, more units (perhaps 30–35), or both, plus the kana track. This is a judgment from the FSI figures; there is no A1–A2 hour data.
- The final checkpoint can't target a Japanese speaking exam. The JLPT has no speaking part, and its CEFR reference excludes speaking and interaction. Base the final checkpoint on JF Standard and Marugoto A2 can-dos, or on "JF Can-do for Life in Japan" scenes.

### Gaps
- I could not retrieve the full topic lists for Marugoto Starter and Elementary or the JF Standard's topic categories (the "15 topics" PDF was not opened).
- I found no official JLPT estimate of study hours per level.
- I could not open the FSI's own page.

## 8. Speaking-first constraints for Japanese: what speech recognition returns, how to check spoken answers, and pitch accent

### Takeaway
Japanese speech recognition returns normal written Japanese: a mix of kanji and kana, often with numerals. The same word can be written several valid ways, so spoken answers must be compared by their readings (kana) after normalizing, not by the written text. Talkly's current answer matcher can't check Japanese at all: it deletes every non-Latin character and matches words separated by spaces. Pitch accent can't be scored from a text transcript. At A1–A2, teach it through model audio and tips, and give priority to the special syllable beats Japanese counts separately: long vowels, っ and ん.

### Cited Findings
- Karita, Sproat and Ishikawa (Google; ACL CAWL workshop, 2023) write: "Japanese is notorious for 'lacking orthography': most words can be spelled in multiple ways."
  - Standard character error rate scoring penalizes valid alternative spellings.
  - They build a lattice of plausible respellings, including a model that rebuilds kanji from hiragana or katakana.
  - Raters judged 95.4% of the variants plausible, and the lenient score was 2.4–3.1 points lower.
  - Source: [arXiv 2306.04530](https://arxiv.org/abs/2306.04530)
- Speech-to-text engines pick kanji by default. An Azure user notes that "the highest confidence prediction seems to select the most plausible Kanji" and asks for hiragana output. — [Microsoft Q&A](https://learn.microsoft.com/answers/questions/598778/can-azure-japanese-speech-to-text-provide-the-hira.html)
- Web Speech API examples for Japanese set `lang = 'ja-JP'`, turn on continuous and interim results, and set `maxAlternatives = 10` to get several candidate transcripts. — [GitHub gist](https://gist.github.com/cympfh/79858c77d0ec248fc7fea919464a8290); [Chrome developer blog (Japanese)](https://developer.chrome.com/blog/voice-driven-web-apps-introduction-to-the-web-speech-api?hl=ja) (search snippets)
- kuroshiro converts Japanese text to hiragana, katakana or romaji (with furigana modes) and uses the kuromoji analyzer in the browser. — [kuroshiro on GitHub](https://github.com/hexenq/kuroshiro); [npm](https://npmjs.com/package/kuroshiro)
- Learner apps check Japanese answers in similar ways:
  - Accept each word in kanji or in its kana reading, convert romaji to kana, unify full-width and half-width characters, and allow no typos. — [Manabi PR #164](https://github.com/JHStoops/Manabi/pull/164)
  - Use kuromoji's per-token readings (katakana) and convert them to Hepburn romaji; names are the weak spot. — [BiangBiang Kana blog](https://blog.veeso.dev/blog/en/biangbiang-kana-an-ios-and-android-app-to-scan-romanize-and-translate-japanese/)
  - Combine kuroshiro and kuromoji with edit-distance scoring on kana. — [Nihongo Quest hackathon entry](https://tokyo.aitinkerers.org/hackathons/h_jBUtvDYrxSg/entries/ht_kU353MdUnPY)
- In Talkly's code:
  - `norm()` lowercases, strips accents, then runs `.replace(/[^a-z0-9 ]/g, "")`, and is described as working "for every course's language". — [src/lib/textNorm.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/textNorm.ts)
  - `speechMatch` splits the transcript on spaces, matches keys as whole space-separated words, and uses `[a-z0-9]+` as its wildcard. — [src/lib/speechMatch.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/speechMatch.ts)
  - The grader's `loose()` also strips `[^a-z0-9 ]`. — [src/lib/engine/grade.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/engine/grade.ts)
  - Speech recognition and voices take the language from `CourseMeta.locale` ("es-ES"), and `/api/transcribe` and `/api/pronounce` default to "es-ES". — [src/lib/course/types.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/course/types.ts); [src/app/api/transcribe/route.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/app/api/transcribe/route.ts)
- **Pitch accent:**
  - Heinrich and Sugita found American learners less accurate on pitch patterns in words with special beats (ん, double consonants, long vowels). Intermediate learners who had never been taught Tokyo accent patterns produced and heard them less accurately. — [Heinrich & Sugita](https://perspectivia.net/servlets/MCRFileNodeServlet/pnet_derivate_00001049/165-187_ACQUISITION-OF-JAPANESE-PITCH-ACCENT-BY-AMERICAN-LEARNERS_43-Heinrich_Sugita-11.pdf)
  - A teaching article argues for teaching pitch accent early with minimal pairs. It cites Munro and Derwing (1995), on English, that teaching rhythm and intonation improves intelligibility more than teaching individual sounds. — [NCOLCTL](https://ncolctl.org/wp-content/uploads/2020/06/fried-persimmons-and-dried-oysters.pdf)
  - A Purdue study treats pitch-accent and special-beat errors as intelligibility problems and tests repetition practice for both. — [Purdue e-Pubs](https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=1023&context=plcc)
  - Researchers disagree on how much pitch accent affects intelligibility. — [Mikey Does](https://mikeydoes.com/glossary/japanese-pitch-accent/) (secondary)
- Marugoto's A1/A2 priority is to "manage to communicate even if they cannot pronounce the words fluently", and learners shadow without reading the text. — [Marugoto Q&A](https://marugoto.jpf.go.jp/en/teacher/qateaching/)

### Inferences
- **Checking pipeline for Japanese:**
  1. Run recognition with ja-JP and several alternatives.
  2. Convert every alternative to hiragana with kuromoji/kuroshiro. Alternatively, ask the Gemini fallback for both a kana transcript and a kanji transcript.
  3. Turn numerals into readings, or accept numerals.
  4. Normalize Japanese text: remove 。、？！, merge katakana and hiragana, and handle ー and small kana.
  5. Compare against a stored kana `accept` list.
  6. Match keywords as substrings of the kana, or as kuromoji tokens, because Japanese has no spaces.
- Readings derived from kanji can be wrong (今日 きょう/こんにち, 人 ひと/にん/じん). Store the expected kana reading with each phrase instead of deriving it, and accept several readings where needed.
- The recognizer's language model may "fix" learner mistakes, such as a short vowel for a long one (おばさん aunt / おばあさん grandmother) or a wrong particle. Matching the transcript alone will therefore overstate accuracy. Keep A1 feedback lenient, and test with real learner speech.
- Pitch accent can't be scored from Web Speech text. At A1–A2, teach it through model audio and guide tips, and optionally show pitch marks in the guide (a design idea, not sourced). Later, Gemini could judge a few minimal pairs from audio. Give tips on rhythm and on long vowels, っ and ん first, since they change meaning.

### Gaps
- I found no official documentation on what Chrome's Web Speech API returns for ja-JP (kanji or kana, numerals or words), or on support in Safari or Firefox. This needs a quick hands-on test.
- I found nothing on how Duolingo, Speak or other apps score spoken Japanese.
- I found no study that directly tests whether teaching pitch accent to beginners improves how well listeners understand them.

## 9. For both courses: what the outline and data model must change, and what can stay shared

### Takeaway
Several parts can stay shared: the topic spine, the characters (Maya, Pip, Sunny, Momo) and their props, the unit shape, and the checkpoint task model. The unit shape is 4–5 lessons of six phrases, a phrase to say out loud, a question from the tutor, a spoken role-play checkpoint, a review lesson and a guide. English needs a layer in the learner's own language: glosses, guides and notes in pt/es/id/vi, plus notes for one first language. Japanese needs a script layer (reading, romaji, furigana), a Japanese-aware text normalizer, and new grammar assignments per unit.

### Cited Findings
- **Talkly's course model** ([src/lib/course/types.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/course/types.ts)):
  - `Phrase = { es: string; en: string }`: `es` means "the phrase in the course's language" and `en` is the English gloss.
  - `CourseId = "es" | "fr"`.
  - `CourseMeta` has `forSpeakers: string` ("English"), `level: "A1"`, `locale` ("es-ES", for speech and voices) and `variety`.
  - `Teach` has `informal` and `formal` (tú/usted), six present-tense `persons`, `articles`, `articleWords` and `structureSlip`.
  - `Guide = { intro, notes, sounds, regional }`, and `GuideRegional = { en, spain, latam, note? }`.
  - A checkpoint `Turn = { waiter, en, you, keys[], hint?, note?, completes }`.
- Draft units also have:
  - `ask` (q, en, accept[], hint, tip, reply, replyEn)
  - `twins` (for example tu/vous pairs)
  - `alsoRight` (accepted alternatives)
  - `checkpoint` (title, who, kind = character, prop, scene, tasks with doneWhen, turns)
  - `guide`
  - Source: [content/drafts/fr/unit-1.json](C:/Users/fitsu/Desktop/ai-speaking-tutor/content/drafts/fr/unit-1.json)
- The unit format is 4–5 lessons of six phrases (the last reviews the unit), a phrase to say and a question from Maya in each lesson, a spoken checkpoint role-play, and a guide. — [content/syllabus.md](C:/Users/fitsu/Desktop/ai-speaking-tutor/content/syllabus.md)
- The interface locales are en, pt, es, id and vi. — [src/lib/i18n/index.ts](C:/Users/fitsu/Desktop/ai-speaking-tutor/src/lib/i18n/index.ts)
- Duolingo builds a base course and customizes it for each base language. — [TechCrunch](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai). Marugoto publishes one syllabus in localized editions. — [Marugoto series](https://marugoto.jpf.go.jp/en/about/series/)
- Talkly records one voice per character. — [MEMORY.md](C:/Users/fitsu/.claude/projects/c--Users-fitsu-Desktop-ai-speaking-tutor/memory/MEMORY.md)

### Inferences
- **English course data model:**
  - A course needs a list of base languages, for example `glossLocales: ["pt","es","id","vi"]`, and `forSpeakers` becomes a list.
  - `Phrase` becomes `{ es: "<English phrase>", gloss: { pt, es, id, vi } }`; renaming `es` to `text` would remove a confusing name. The same applies to `ask.en`/`replyEn`, the checkpoint's `en`, `scene`, `tasks.label`/`doneWhen`, `notes`, and guide text and examples.
  - Guide notes for one first language could be marked with `onlyFor: ["pt","es"]`. The AI judge needs common mistakes for each first language (the role `structureSlip` plays now).
  - `Teach` changes: no tú/usted distinction (at most a Hi/Hello register note); persons reduce to the -s contrast; `articles` become a/an/the.
  - `regional` becomes US/UK.
  - Speech uses en-US. The current `norm()` already works for English.
  - English audio is shared by all base languages. Each character needs an English voice.
  - The tutor explains in the learner's language at A1 and role-plays in English.
- **Japanese course data model:**
  - `Phrase` becomes `{ es: "<kanji/kana text>", kana, romaji, en, furigana? }`.
  - `accept` and `keys` are stored in kana. `alsoRight` includes polite and plain variants, and `twins` pairs polite and plain forms.
  - A new `normJa()` handles kana conversion, character width, punctuation, ー and small kana, and numerals. Japanese keyword matching uses substrings, and speechMatch and grade choose the normalizer by course.
  - Speech uses ja-JP, and the Gemini transcription prompt asks for kana.
  - `Teach` changes: plain/polite (だ/です) instead of tú/usted; `persons` doesn't apply because verbs don't change by person; particles replace articles; `structureSlip` covers particle slips (は/が, に/で).
  - A script display setting and a kana track sit outside the 25-unit spine.
- **What stays shared:**
  - The topic spine (greetings → café → getting around → shopping → plans → hotel → family → work → people → home → day → free time → weather → clothes → restaurant → health → experiences → plans → past → holiday → childhood → phone → instructions → opinions → final check).
  - The characters, props and checkpoint structure (tasks with doneWhen), the review-lesson pattern, the guide structure, and can-do wording (the CEFR, the Core Inventory and the JF Standard all use "I can" statements).
- **What changes by course:**
  - The grammar assigned to each unit.
  - The final checkpoint: A2 Key Parts 1–2 for English; JF Standard A2 can-dos for Japanese.
  - The cultural settings and the guide's recurring topics: do-questions, -s and articles for English; particles, politeness, counters and syllable-beat timing for Japanese.
  - The number of units or lessons for Japanese, which is in FSI's hardest group.

### Gaps
- I found no evidence on how much translating the guide text, as opposed to only the glosses, improves results for adult A1 learners.
- I did not check Talkly's AI prompts or the `level: "A1"` type for further Spanish- or Latin-script-specific assumptions beyond the files read.
