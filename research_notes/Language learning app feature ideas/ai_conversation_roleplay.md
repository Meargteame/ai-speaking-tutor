# AI conversation and role-play practice in language-learning apps (state as of 12 Dec 2026)

Legend for our app (Spanish A1 web app/PWA): **[HAVE]** = we already have an equivalent; **[PARTIAL]** = we have a related piece; **[NEW]** = we have nothing like it. "(search excerpt)" = the fact came from a search-result excerpt of that page, not from a full fetch. Reddit threads did not surface through the search tool, so learner sentiment comes from blogs, Trustpilot, App Store and review sites.

Our current checkpoint, checked in the repo on 12 Dec 2026 (`src/components/learn/CheckpointScreen.tsx`, `src/lib/mock/checkpoints.ts`, `src/lib/speak.ts`, `src/lib/listen.ts`):
- The partner's lines are **scripted**, one fixed line per turn.
- A task counts as done when the recognised speech contains one of the turn's `keys` (accents and case ignored).
- What it already has: a visible list of the four tasks; an English gloss under the partner's latest line; browser text-to-speech with a slow rate (0.55) and the promise that the partner "speaks slowly and only uses words from this unit"; tap-to-speak, single-utterance recognition (`continuous = false`); a fixed per-turn hint ("Try saying '…'") shown automatically after 2 misses; an "I heard '…'" message; skip a task; unlimited retries.

## 1. Which products offer AI conversation practice, and what launched or changed in 2025–2026?

### Takeaway
Nearly every major app now has some AI speaking practice. Products fall into three groups: (a) course apps that add scenario role-plays (Busuu, Babbel, Rosetta Stone, Pimsleur, Memrise, Mondly); (b) speaking-first AI apps (Speak, Praktika, Langua, TalkPal, Univerbal, Gliglish, Jumpspeak; Loora teaches English only); (c) free general tools (Google Translate Practice, which covers English→Spanish, plus ChatGPT Voice and Gemini Live). The biggest 2026 change is at Duolingo. It stopped selling Max in November 2026 and is moving unlimited Video Call into Super, after the cost per call fell from about $0.30 to under $0.01. Explain My Answer became free on 1 Jan 2026.

### Cited Findings

#### Duolingo (Video Call, Roleplay, Explain My Answer, Adventures)
- Max was introduced on 14 Mar 2023 using OpenAI's GPT-4. The current Max page says Max is offered in 188 countries on iOS and Android. English speakers learning Spanish, French, German, Italian or Portuguese get both Video Call and Roleplay; learners of Japanese, Korean or Chinese get Video Call only — [Duolingo blog: Duolingo Max](https://blog.duolingo.com/duolingo-max/)
- Video Call with Lily was announced at Duocon in September 2024 — [The Star](https://www.thestar.com.my/tech/tech-news/2024/09/28/duolingo-announces-real-time-ai-video-calls-pop-music-at-annual-event). Adventures ("video game-like experiences in your Duolingo path") launched alongside it — [GamesBeat](https://gamesbeat.com/duolingo-launches-ai-powered-adventures-mini-games-and-video-call-feature/); [Duolingo blog: Adventures](https://blog.duolingo.com/new-feature-adventures/) (search excerpt)
- Recap dated 10 Dec 2025:
  - Video Call with Lily reached Android for English, Spanish, French, German, Italian, Portuguese, Japanese and Korean.
  - Captions and "actionable feedback after calls" were added to the beginner experience.
  - **Push-To-Talk** was added to give learners more time to respond and to stop Lily interrupting mid-sentence.
  - Calls gained an XP goal, which longer answers reach faster.
  - Advanced learners got longer calls and can steer conversations more easily.
  - Source: [Duolingo product highlights](https://blog.duolingo.com/product-highlights/)
- **Changed on 1 Jan 2026:** Explain My Answer "started as an exclusive feature for Duolingo Max subscribers" and "is now free for all learners in our most popular courses!" — [Duolingo 2026 year in review (9 Dec 2026)](https://blog.duolingo.com/2026-year-in-review/); [GamesBeat](https://gamesbeat.com/duolingo-makes-its-ai-powered-explain-my-answer-feature-free-for-all-users-in-2026/). The initial scope was English speakers learning Spanish, French, German, Portuguese, Italian and Korean, on iOS first — [EdTech Innovation Hub](https://www.edtechinnovationhub.com/news/duolingo-to-offer-all-users-ai-powered-feedback-tool-explain-my-answer-starting-in-the-new-year) (search excerpt)
- **New in 2026:** "Falstaff joined Video Call" as a low-pressure partner — [Duolingo 2026 year in review](https://blog.duolingo.com/2026-year-in-review/). A beta Video Call for Dutch, with Lily, Lucy and Eddy as partners, was reported in December 2026 — [The Owl and Me, 2 Dec 2026](https://theowlandme.blog/2026/12/02/duolingo-dutch-beta-release-video-calls/) (search excerpt)
- Q1 2026 shareholder letter:
  - 12.5M paid subscribers (+21% year on year).
  - Video Call is called one of the most impactful features for paying users; "average words spoken per user in Video Call have more than doubled over the past year".
  - Duolingo had begun widening Video Call access to Super.
  - Source: [Duolingo Q1 2026 letter](https://investors.duolingo.com/node/11661/html) (search excerpt; direct fetch of the IR site returned 403)
- Q2 2026 call (August 2026): von Ahn said "It is now under $0.01 per video call", against about 30 cents at launch. The article credits the drop to a shift to open-source/open-weight models, with simpler beginner traffic sent to cheaper open-weight models (the article's paraphrase). He also said "another possibility truthfully is that we may actually sunset Max" — [TIKR](https://www.tikr.com/blog/duolingo-cut-its-priciest-ai-feature-to-under-a-penny-a-call-heres-what-that-does-to-margins)
- **Retired, November 2026:** The Q3 2026 letter (3 Nov 2026) said Duolingo is discontinuing Max.
  - Unlimited Video Call becomes part of Super, with all Super subscribers targeted by the end of 2026.
  - Individual Max subscribers move to Super Family at the same price, and new Max sales stopped in November 2026.
  - Legacy Max Family plans stay active into 2027.
  - Sources: [Jaideepass (third-party reseller)](https://www.jaideepass.com/guides/what-happened-to-duolingo-max); [Zacks](https://zacks.com/stock/news/3026122/duol-q3-earnings-miss-estimates-revenues-beat-shares-rise-25-3) (search excerpt; the page itself would not load); [Oxford English Global](https://oxfordenglishglobal.com/blog/duolingo-max-discontinued-video-call-super/) (headline)
- Q3 2026 business results:
  - DAU 64.9M (+29%), revenue $309M (+14%), paid subscribers +14%.
  - CEO: "This year, we're prioritizing teaching better and user growth".
  - Source: [Motley Fool, 4 Nov 2026](https://www.fool.com/investing/2026/11/04/why-duolingo-stock-skyrocketed-today/)
- Roleplay is "no longer sold as a Max perk" and is "being phased down as AI speaking shifts to Video Call" — [Jaideepass](https://www.jaideepass.com/guides/what-happened-to-duolingo-max). This is third-party only; I found no Duolingo statement.

#### Speak (speak.com, Speakeasy Labs)
- **Live Roleplays (1 Oct 2024):**
  - "combines Realtime API with Speak's learning engine".
  - The learner gets "specific goals/objectives to try and achieve in the roleplay" and hints "that give just the right amount of help".
  - Dialogue adapts to the learner's "proficiency graph".
  - Source: [Speak blog](https://speak.com/blog/live-roleplays)
- **Immersive Roleplay** is "a new type of free-form conversation lesson" in the Free Talk tab, next to Chat. It has a "Create Your Own" option and three characters — [Speak Help Center](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay)
- **AI Tutor Calls (20 Oct 2026):**
  - Calls are 8–10 minutes.
  - The tutor remembers past discussions and "watches out for frequently recurring mistakes".
  - Launched for English and Spanish learners.
  - Full access needs Premium Plus; Premium gets one trial call.
  - Source: [Android Authority](https://www.androidauthority.com/speak-ai-tutor-call-3725246/)
- The App Store listing advertises "immersive, audio-first roleplay that feels like a real conversation" — [App Store: Speak](https://apps.apple.com/us/app/-/id1286609883) (search excerpt)
- "Speak On" is an unrelated app (developer Hnat Danylevych) with custom roleplay chats at $9.99/month. Don't confuse it with Speak — [App Store: Speak On](https://apps.apple.com/us/app/speak-on-ai-language-learning/id6463755496) (search excerpt)

#### Praktika
- Praktika raised $35.5M in May 2024 to use AI avatars as tutors — [TechCrunch](https://techcrunch.com/2024/05/22/praktika-raises-35-5m-to-use-ai-avatars-to-make-learning-languages-feel-more-natural)
- Its help centre lists 14 languages including Spanish. The avatar builds a study plan around the learner's goals, and tutors are framed as "empathetic and non-judgmental" — [Praktika Help](https://intercom.help/praktika-ai/en/articles/12009042-what-is-praktika-and-how-does-it-work). The App Store lists 8 languages and Mexican-Spanish and Spain-Spanish tutor personas — [App Store: Praktika](https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477) (search excerpt). The two language counts conflict.
- Newer "Gen AI Avatar" tutors are "real-time, expressive AI tutors" with their own look, voice and personality — [Praktika Help](https://intercom.help/praktika-ai/en/articles/16729264) (search excerpt)

#### Loora
- Loora is an English-only AI conversation tutor built on an audio interface. It raised $9.25M in 2023 and is still active in 2026 — [TechCrunch 2023](https://techcrunch.com/2023/06/27/loora-a-generative-ai-app-that-uses-an-audio-interface-to-help-users-learn-english-raises-9-25m); [App Store: Loora](https://apps.apple.com/us/app/loora-learn-english-with-ai/id1552708303) (search excerpt). It is not relevant to Spanish.

#### TalkPal
- TalkPal offers several modes, including:
  - **Call Mode**: "a hands-free, audio-only conversation that mimics an actual phone call", with an optional "Auto Microphone Activation" setting.
  - **Roleplays**: travel, work, dating and more.
  - Chat and other modes; reviewers count 7–9 modes.
  - Sources: [Headway review](https://makeheadway.com/blog/talkpal-review/); [Unite.AI](https://www.unite.ai/talkpal-review/); [App Store: TalkPal](https://apps.apple.com/us/app/talkpal-ai/id6468219825); [Trustpilot](https://ie.trustpilot.com/review/talkpal.ai?page=9) (search excerpts; details vary by reviewer)

#### Babbel
- **Babbel Speak (16 Sep 2025, open beta)** is an AI "voice-led trainer" taking first-time learners from "silence to speech".
  - It sits in a new tab on the app home screen.
  - It covers English, Spanish, French, Italian and German.
  - Language experts define progression and the AI handles conversational flow.
  - Source: [Babbel press release](https://www.babbel.com/press/en-us/releases/babbel-speak)
- The product page lists European and Mexican Spanish and says Babbel Speak is "available for free to all registered users". It also says Babbel "may charge" for it later — [Babbel conversation practice page](https://www.babbel.com/babbel-conversation-practice)
- **Renamed:** Babbel Speak began as a 2019 internal Hackday project previously called "AI Conversation" — [Babbel Magazine](https://www.babbel.com/en/magazine/from-hackathon-to-home-screen-the-story-behind-babbel-speak) (search excerpt)

#### Busuu
- **Busuu Conversations** were announced on 22 Oct 2024 as the "biggest-ever update". Learners speak with an AI partner in everyday situations. The feature is in the Complete English, Spanish, German, Italian and French courses — [Busuu blog](https://blog.busuu.com/new-conversations-release/)
- **Renamed:** the help article is now titled "What are AI Conversations…" — [Busuu Help](https://help.busuu.com/hc/en-gb/articles/21862192336402-What-are-AI-Conversations-and-how-can-they-help-me-learn-a-language) (search excerpt; the page returns 403)

#### Memrise
- **MemBot** was launched as "an AI language partner" built on GPT-3 — [Memrise blog: Introducing MemBot](https://www.memrise.com/blog/introducing-membot). Memrise's Learn English page still promotes MemBot — [Memrise](https://www.memrise.com/en/learn-english) (search excerpt)
- **AI Buddies** (Role Play Buddy, Translator Buddy, Culture Buddy and Conjugation Buddy) are in a slow rollout. The rollout covers speakers of Spanish, German, French, Brazilian Portuguese or Chinese who are learning US/UK English, Spanish, French, German or Italian — [Memrise Help: Introducing AI buddies](https://memrisebeta.zendesk.com/hc/en-us/articles/29222065964817-Introducing-AI-buddies) (search excerpt; the page returns 403)
- The App Store describes "a chat scenario with an automated AI that will teach you the concepts through story-telling/role-playing" — [App Store: Memrise](https://apps.apple.com/us/app/id635966718) (search excerpt)

#### Langua (LanguaTalk)
- Langua is a conversation app with:
  - a hands-free Call mode;
  - several chat types: General, Roleplays (dozens, plus custom), Debates, Vocab & Games, Grammar, "Design my own" and a Beginner course;
  - voices "cloned from real people", including partnered YouTubers.
  - Source: [Langua help guide](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide)
- Langua runs on web, iOS and Android, offers 20+ languages, and syncs progress across devices — [Langua](https://languatalk.com/try-langua)

#### Univerbal (formerly Quazel)
- Univerbal is a Swiss, Y Combinator-backed company. A personal AI tutor builds a plan from CEFR level and the learner's favourite topics, with scenarios such as ordering coffee or a job interview. Every message gets instant correction, and each conversation ends with a review — [App Store: Univerbal](https://apps.apple.com/us/app/univerbal-ai-language-learning/id6443595452); [YC launch](https://www.ycombinator.com/launches/MFX-univerbal-ai-language-learning-app) (search excerpts)

#### Gliglish
- Gliglish is a voice-based AI teacher: free for 10 minutes a day with no sign-up, conversations capped at 50 messages, and limited availability at peak hours — [Gliglish](https://gliglish.com/) (search excerpt)
- It covers 30+ languages and regional varieties, with roleplays and grammar feedback. Pronunciation feedback is in beta and limited to American English — [SpeakShark review 2026](https://speakshark.com/blog/gliglish-review-2026-english-speaking) (search excerpt)
- An iOS app now exists alongside the site — [App Store: Gliglish](https://apps.apple.com/app/id6745433536)

#### Jumpspeak
- Jumpspeak is a Spanish-focused app with guided lessons and an AI conversation feature. AI tutoring needs a separate "Premium AI" add-on — [Mezzo Guild review](https://www.mezzoguild.com/jumpspeak-review/); [Trustpilot](https://ca.trustpilot.com/review/jumpspeak.com?page=2) (search excerpts)

#### Pimsleur
- The App Store listing says an "AI Conversation Coach" is "in beta and available now for All Access Latin American Spanish learners". A later update note refers to an enhanced "AI Conversation Partner" — [App Store: Pimsleur](https://apps.apple.com/us/app/pimsleur-language-learning-app/id1405735469) (search excerpt)
- Google Play calls it "AI speaking practice built on your lessons" that "uses what you've studied" — [Google Play event](https://play.google.com/store/apps/eventdetails/4831370386581492158) (search excerpt)
- The separate AI Voice Coach gives "real-time feedback on your pronunciation" and comes with Premium or All Access — [Pimsleur blog](https://www.pimsleur.com/blog/why-ai-alone-cant-teach-you-a-language-and-how-pimsleur-bridges-the-gap/)

#### Rosetta Stone (Sapphire, Chat Missions)
- Rosetta Stone Sapphire launched on 4 Aug 2026 (parent company: IXL) as an entirely new experience with "realistic conversation practice" — [Webull/PR Newswire](https://www.webull.com/news/15344517873083392); [IXL press release PDF](https://www.ixl.com/materials/us/press/Press_release__Meet_Rosetta_Stone_Sapphire.pdf) (search excerpts)
- **Chat Missions** offer 25 scenarios. Each is "a quest to achieve 3 goals, and how you get there is up to you", with a "sidekick" giving suggestions — [Rosetta Stone Chat Missions](https://www.rosettastone.com/chat-missions)

#### Mondly (Pearson)
- Mondly has a long-standing voice chatbot that takes text input and uses speech recognition — [Mondly FAQ](https://www.mondly.com/faq/technologies-we-use-in-main-app) (search excerpt)
- A newer AI conversation partner, "LUNA", is aimed at English practice and was at the waitlist stage — [Pearson blog](https://www.pearson.com/languages/en-us/community/blogs/digital-language-tutor-1-25.html) (search excerpt)
- A 2026 review says the chatbot "struggles if you try to go off script" — [Lingopie](https://lingopie.com/blog/mondly-review/) (search excerpt)

#### Google: Translate Practice, Little Language Lessons, Gemini Live
- **Translate Practice (beta, 26 Aug 2025):**
  - Gemini-powered listening and speaking sessions in the Translate app on Android and iOS.
  - At launch it covered English speakers learning Spanish or French, and Spanish, French or Portuguese speakers learning English.
  - Source: [Google blog](https://blog.google/products/translate/language-learning-live-translate/)
- **Expanded in late 2025:** German and Portuguese were added for English speakers, English was added for more source languages, and nearly 20 more countries were included — [PhoneArena](https://www.phonearena.com/news/Google-Translate-has-quietly-added-a-bunch-of-new-languages-to-its-practice-mode_id176554); [Google blog](https://blog.google/products/search/gemini-capabilities-translation-upgrades/) (search excerpts). A separate pronunciation-practice feature is limited to the US and India, for English, Spanish and Hindi — [eWeek](https://www.eweek.com/news/google-translate-pronunciation-practice-android/) (search excerpt)
- **Little Language Lessons (Google Labs, 29 Apr 2025):** three Gemini experiments:
  - "Tiny Lesson": describe a situation and get vocabulary, phrases and grammar tips.
  - "Slang Hang": a generated conversation between native speakers, with tap-to-explain slang.
  - "Word Cam": camera-based vocabulary.
  - Sources: [TechCrunch](https://techcrunch.com/2025/04/29/google-launches-ai-tools-for-practicing-languages-through-personalized-lessons); [Google Developers Blog](https://developers.googleblog.com/en/how-its-made-little-language-lessons-to-personalize-learning)
- **Gemini Live:** guides recommend it for Spanish practice, but one learner found it "much less conversational than ChatGPT's" — [learnaifast](https://learnaifast.io/en/blog/how-to-use-gemini-to-learn-a-language); [Mathias Barra](https://mathiasbarra.substack.com/p/ai-audio-conversation-learn-languages) (search excerpts; anecdotal)

#### OpenAI: ChatGPT Voice and GPT-Live
- **GPT-Live (8 Jul 2026)** is "a new generation of voice models" powering ChatGPT Voice.
  - It is full-duplex: you can interrupt it, and ChatGPT "now waits instead of jumping in" when you pause to think.
  - GPT-Live-1 mini is the default for Free users.
  - API access is planned "soon".
  - For some languages it "may have a non-native accent or gaps in fluency".
  - OpenAI notes people use Voice "to practice languages".
  - Source: [OpenAI: Introducing GPT-Live](https://openai.com/index/introducing-gpt-live)
- A learner reports ChatGPT voice "works surprisingly well" for Spanish practice — [LessWrong](https://www.lesswrong.com/posts/9L2ymTSNBZaGMGxzJ/a-spanish-speaking-robot-in-my-pocket) (search excerpt)

### Inferences
- In late 2026 every serious competitor treats AI speaking as a core feature. The baseline a learner will compare us against is a goal-based spoken scenario with hints and feedback (Busuu, Babbel, Rosetta Stone, Speak), plus an optional free-form call with a character (Duolingo, Speak, Praktika).
- Google Translate Practice is free and targets exactly our learners (English speakers learning Spanish). Our differentiators have to be course structure, the checkpoint arc and quality of feedback, not "AI conversation exists".
- Duolingo's cost collapse from about $0.30 to under $0.01 per call, and its move of Video Call down to Super, suggest per-conversation LLM cost is no longer a reason to gate short A1 conversations behind the top paid tier.
- Retired or changed items to flag in the report:
  - Duolingo Max: no longer sold from November 2026.
  - Explain My Answer: Max-only until 31 Dec 2025, free from 1 Jan 2026.
  - Duolingo Roleplay: reportedly phased down (unconfirmed).
  - Babbel "AI Conversation" renamed Babbel Speak (2025).
  - Busuu Conversations renamed "AI Conversations".
  - Memrise MemBot apparently being supplemented by AI Buddies.
  - Univerbal formerly Quazel.
  - Speak Live Roleplays (2024) followed by Immersive Roleplay and then AI Tutor Calls (October 2026).

### Gaps
- I could not open Duolingo's Q3 2026 shareholder letter (403). The Max retirement details come from secondary coverage that agrees with itself. The size of any Super Video Call cap is not confirmed: one source speculated about one call a day, and Duolingo had "not finalized" limits as of the Q2 call.
- I found no Duolingo statement on whether Adventures still exists in December 2026, or on Roleplay's official status.
- One search summary claimed Video Call became free for all users in January 2026. I found no dated source for this, and every dated source places Video Call in paid tiers (Max, then Super).
- I could not verify whether Memrise's MemBot was retired, or whether AI Buddies reach English speakers learning Spanish. The rollout list names learners whose native language is Spanish, German, French, Portuguese or Chinese.
- I could not confirm whether Rosetta Stone's Chat Missions partner is generative AI or scripted. One review calls them scripted: [Techpresso](https://academy.techpresso.co/reviews/is-rosetta-stone-worth-it) (search excerpt).

## 2. What formats are used, how are they tied to the course and review, and how are they built (models, voice pipeline, web/PWA fit)?

### Takeaway
Four formats dominate:
1. **Goal-based scenario role-plays** with 1–3 explicit objectives (Busuu, Rosetta Stone, Speak, Babbel, Duolingo Roleplay). These are closest to our checkpoint.
2. **Free-form voice or video calls with a persona** (Duolingo Video Call, Speak AI Tutor Calls and Immersive Roleplay, Praktika avatars, TalkPal and Langua Call Mode, ChatGPT/GPT-Live).
3. **Text or voice chat with tutor tools** (Langua, TalkPal, Memrise, Univerbal, Gliglish).
4. **Generated listening or speaking "scenario sessions"** (Google Translate Practice).

The best-integrated products place conversations at course milestones (Duolingo path nodes, Busuu end-of-chapter) and feed vocabulary and errors back into review (Langua, Speak). On technology, the leaders moved from cascaded speech-to-text → LLM → text-to-speech to real-time speech-to-speech (OpenAI Realtime/GPT-4o at Speak, full-duplex GPT-Live). Duolingo added push-to-talk for learners in 2025 and cut costs with open-weight models.

### Cited Findings

#### Format A: goal-based scenario role-play (closest to our checkpoint) [HAVE, keyword-judged]
- **Busuu AI Conversations, step by step:**
  1. Open the "Speak" tab, or an "AI Conversations" lesson near the end of a chapter.
  2. The lesson shows a goal, e.g. "giving your name and asking for the other person's".
  3. The AI partner improvises, and the conversation branches depending on what you say.
  4. If you drift off topic, the AI steers you back.
  5. Personalised feedback arrives after the conversation ends.
  - Source: [Busuu blog](https://blog.busuu.com/new-conversations-release/). There is "no typed reply option" — [Busuu landing page](https://www.busuu.com/en/languages/speak-fluently-with-busuu-conversations) (search excerpt)
- **Rosetta Stone Chat Missions, step by step:**
  1. Pick one of 25 scenarios.
  2. Get 3 goals; the Paris café example is "greeting the staff, asking what's available and placing an order".
  3. Start chatting; the virtual partner responds.
  4. A sidekick suggests responses.
  5. You get "real-time feedback on whether you're hitting the mark" plus tips.
  6. Replay as often as you like; missions "adapt to your level and unlock new challenges each time".
  - Sources: [Rosetta Stone](https://www.rosettastone.com/chat-missions); [IXL press release](https://www.ixl.com/materials/us/press/Press_release__Meet_Rosetta_Stone_Sapphire.pdf) (search excerpt)
- **Speak Live Roleplays:** "specific goals/objectives to try and achieve in the roleplay", hints when stuck, and dialogue adjusted to the learner's proficiency graph — [Speak blog](https://speak.com/blog/live-roleplays)
- **Babbel Speak:** curated real-life scenarios with "level-appropriate dialogues". Clear objectives are shown at the start of each session, and "gentle animations and visual cues show when to speak" — [Babbel press release](https://www.babbel.com/press/en-us/releases/babbel-speak). "Each lesson guides you through the conversation step by step", with "clear prompts and hints" — [Babbel page](https://www.babbel.com/babbel-conversation-practice)
- **Duolingo Roleplay, step by step:**
  1. Open it as a "Side Quest" by tapping a character (it is off the main path).
  2. The scenario is written by curriculum experts and "matched to where the learner is in the course", e.g. ordering coffee in Paris or shopping for furniture with Eddy.
  3. Converse with the AI character.
  4. Afterwards an avatar gives AI feedback on "accuracy and complexity" plus tips.
  5. Earn XP.
  - Source: [Duolingo blog: Duolingo Max](https://blog.duolingo.com/duolingo-max/)

#### Format B: free-form call with a character [NEW]
- **Duolingo Video Call, step by step:**
  1. A camera icon appears on certain path nodes, and Video Call is also in the Practice Hub.
  2. The node offers "Video call: Lily" with **Call** or **Skip**.
  3. "Calling Lily…" shows, with a red hang-up button.
  4. Lily opens the conversation, but "you can talk about anything".
  5. Calls last about 1 minute early in the course and up to 3 minutes later.
  - Source: [Duolingo blog: Video Call](https://blog.duolingo.com/video-call/)
  - After the call a transcript is "usually, but not always, available" — [The Owl and Me review, 10 Jan 2026](https://theowlandme.blog/2026/01/10/review-duolingo-max-video-calls/)
- **Speak Immersive Roleplay, step by step:**
  1. In the Free Talk tab, choose Immersive Roleplay instead of Chat.
  2. Under "Create Your Own", pick a character and type a scenario (e.g. "ordering at an Italian restaurant"). The system builds a matching scene and outfit.
  3. Speak. Speech is transcribed in real time, and you tap to send each sentence ("hands-free mode is not yet available").
  4. Interrupt the AI at any time.
  5. Use hints and corrections on demand, Retry a turn, or Translate.
  - Source: [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay)
- **Speak AI Tutor Calls:** go to the Practice tab, choose a direction (e.g. business talk or trip preparation), and have an 8–10 minute call with memory and tracking of recurring mistakes — [Android Authority](https://www.androidauthority.com/speak-ai-tutor-call-3725246/)
- **Hands-free "call" modes:**
  - TalkPal Call Mode, an audio-only "phone call" — [Unite.AI](https://www.unite.ai/talkpal-review/) (search excerpt).
  - Langua Call mode: "Feels incredibly realistic, you can even interrupt" — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
  - ChatGPT with GPT-Live, which is full-duplex — [OpenAI](https://openai.com/index/introducing-gpt-live).
- **Praktika avatars:** "real-time, expressive AI tutors" with their own look, voice and personality — [Praktika Help](https://intercom.help/praktika-ai/en/articles/16729264) (search excerpt)

#### Format C: text or voice chat with tutor tools [NEW]
- **Langua chat**, in three display modes: "Listen & Read" (sentences highlight as they are spoken), "Listen first" (replies hidden until tapped) and "Text only" (faster) — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide)
- **Memrise Role Play Buddy:** a chat scenario that teaches through storytelling and role-play — [App Store: Memrise](https://apps.apple.com/us/app/id635966718) (search excerpt)
- **Mondly chatbot:** takes text or speech input, and is reported to struggle off-script — [Lingopie](https://lingopie.com/blog/mondly-review/) (search excerpt)

#### Format D: generated scenario sessions (listening + speaking) [PARTIAL: we have "listen and choose"]
- **Google Translate Practice, step by step:**
  1. Tap Practice.
  2. Choose your skill level and goals.
  3. Translate generates scenarios.
  4. **Listening** mode: "listen to conversations and tap the words you hear". **Speaking** mode: practise aloud with "helpful hints".
  5. Exercises are generated on the fly, adapt to your level, and track daily progress.
  - Source: [Google blog](https://blog.google/products/translate/language-learning-live-translate/)
- **Google Tiny Lesson:** describe a situation (e.g. "finding a lost passport") and get vocabulary, phrases and grammar tips with text-to-speech — [TechCrunch](https://techcrunch.com/2025/04/29/google-launches-ai-tools-for-practicing-languages-through-personalized-lessons)
- **Duolingo Adventures:** game-like scenario experiences placed in the path — [Duolingo blog](https://blog.duolingo.com/new-feature-adventures/) (search excerpt)

#### Ties to course content and review
- Placement in the course:
  - Duolingo Roleplay scenarios are "matched to where the learner is in the course" — [Duolingo Max blog](https://blog.duolingo.com/duolingo-max/). Video Call appears as path nodes — [Duolingo Video Call blog](https://blog.duolingo.com/video-call/).
  - Busuu places AI Conversations "near the end of a chapter in the learning timeline" — [Busuu blog](https://blog.busuu.com/new-conversations-release/). This matches our end-of-unit checkpoint.
  - Pimsleur's coach "uses what you've studied" — [Google Play](https://play.google.com/store/apps/eventdetails/4831370386581492158) (search excerpt).
  - Speak says Immersive Roleplay "course integration may come later" — [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay).
- Feedback into review:
  - In Langua, saved words go to a spaced-repetition Cards/Vocab page. After 8 saved words, "Vocab & Games" weaves them into conversations. Feedback reports build "a picture of your frequent errors" that powers drills on the Grammar and Review pages — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
  - Speak AI Tutor Calls track "frequently recurring mistakes" — [Android Authority](https://www.androidauthority.com/speak-ai-tutor-call-3725246/).

#### Implementation details (models, voice pipeline, latency, cost)
- **Speak** moved from chaining transcription → text LLM → speech synthesis, which added lag and errors, to OpenAI's Realtime API on GPT-4o (direct speech-to-speech).
  - Speak says its tutor "responds as fast or faster than a human partner would" and can judge "tone, pronunciation, and prosody".
  - It also says the realtime models "aren't as good as text models on instruction following" and are not yet strong at pronunciation coaching.
  - Source: [Speak blog](https://speak.com/blog/live-roleplays)
  - OpenAI says the old cascade lost "emotion, emphasis and accents" and added "noticeable latency" — [OpenAI: Realtime API](https://openai.com/index/introducing-the-realtime-api/) (search excerpt)
- **Duolingo Video Call prompt architecture:**
  - Lily's persona ("a sarcastic emo teenage girl", introvert) plus the learner's CEFR level go in every prompt.
  - Greeting sequences exist per CEFR level.
  - The call follows a four-part blueprint: **Opener, First Question, Conversation, Closer**.
  - The first question is generated in a separate "Conversation Prep" step while the call is ringing. Putting it in the main prompt "overload[ed] the LLM" and produced over-complex sentences.
  - The system triggers the Closer after "a certain number of back-and-forths" ("Psst! Say it's time to go").
  - Mid-call evaluations check whether the learner is leading (Lily then follows), whether they mention something Lily loves (she gets excited), whether the topic is inappropriate ("hang up now") and whether they seem confused (she rephrases).
  - The vendor and model are not named.
  - Source: [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/)
- **Duolingo costs:** Video Call cost "under $0.01 per video call" by mid-2026, down from about $0.30, via open-source/open-weight models, with beginner traffic routed to cheaper models (paraphrase) — [TIKR](https://www.tikr.com/blog/duolingo-cut-its-priciest-ai-feature-to-under-a-penny-a-call-heres-what-that-does-to-margins)
- **Duolingo turn-taking:** Push-To-Talk was added to stop Lily interrupting mid-sentence — [Duolingo product highlights](https://blog.duolingo.com/product-highlights/). Speak's Immersive Roleplay is also tap-to-send — [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay).
- **Praktika** uses ElevenLabs text-to-speech for premium avatars. ElevenLabs' multilingual code-switching lets beginners study in their native language. Average session length rose 15% right after the 2024 voice upgrade, and A/B tests with other TTS models "dropped noticeably" — [ElevenLabs blog, 1 Mar 2024](https://elevenlabs.io/blog/praktika-ai)
- **Langua** uses separate AI models for transcription, responses/corrections and audio, and users can switch models in settings if one has problems — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide)
- **Google:** each Tiny Lesson is two Gemini API calls, one for vocabulary/phrases and one for grammar — [Google Developers Blog](https://developers.googleblog.com/en/how-its-made-little-language-lessons-to-personalize-learning). Translate Practice uses Gemini models — [Google blog](https://blog.google/products/translate/language-learning-live-translate/)
- **OpenAI GPT-Live** is full-duplex but has no API yet ("plan to bring them to the API soon") — [OpenAI](https://openai.com/index/introducing-gpt-live)
- **Independent developer report:** a web app (Angular/Express) using OpenAI Realtime over a direct WebRTC connection got about 500–800 ms latency — [DEV Community: Fluentio](https://dev.to/ivan_rozhon/building-fluentioapp-realtime-voice-english-tutoring-with-angular-express-and-openai-realtime-1o32) (search excerpt; unverified)

#### Web/PWA evidence
- Web-capable:
  - Langua runs on web, iOS and Android with synced progress — [Langua](https://languatalk.com/try-langua). A few features are app-only (holding the turtle button, audio summaries), and Call mode "may not work on some older Android devices" — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
  - Gliglish began as a website (gliglish.com) and added an iOS app — [Gliglish](https://gliglish.com/); [App Store](https://apps.apple.com/app/id6745433536).
- App-only:
  - Busuu AI Conversations are app-only, with other platforms planned — [Busuu Help](https://help.busuu.com/hc/en-gb/articles/21862192336402-What-are-AI-Conversations-and-how-can-they-help-me-learn-a-language) (search excerpt).
  - Babbel Speak is "built into the Babbel app"; web is not mentioned — [Babbel](https://www.babbel.com/babbel-conversation-practice).
  - Duolingo Video Call is documented for iOS and Android only — [Duolingo Max blog](https://blog.duolingo.com/duolingo-max/).
  - Google Translate Practice is Android/iOS only — [Google blog](https://blog.google/products/translate/language-learning-live-translate/).

### Inferences

**Feature catalogue (status of our app, who has it, free or paid, evidence, web/PWA fit):**

| Feature | Our app | Who has it | Free/paid | Published impact evidence | Web/PWA fit |
|---|---|---|---|---|---|
| Goal-based spoken scenario (1–3 tasks) | **[HAVE]** checkpoint with Lucía: visible task list, scripted partner lines, keyword-judged | Busuu, Rosetta Stone, Speak, Babbel, Duolingo Roleplay (sources above) | Busuu: Premium Plus (first 2 free); Babbel: free beta; Speak: Premium+ | None quantitative | Yes, turn-based |
| Partner replies generated live (adapt to what the learner said, steer back on topic) | **[NEW]** (ours are scripted) | Busuu ("can branch"; steers back), Duolingo, Speak, Rosetta Stone (adaptive) | Paid | None | Yes (LLM text call per turn) |
| Model-judged task completion / live "hitting the mark" signal | **[NEW]** (ours: keyword `keys`) | Rosetta Stone (live goal feedback); others undisclosed | Paid | None | Yes (text LLM call per turn) |
| On-demand hints / suggested replies | **[HAVE]** fixed "Try saying…" phrase per turn, auto-shown after 2 misses; **[NEW]** = hints that fit the conversation and offer several options | Speak, Langua (lightbulb = 2 replies; Suggested Replies), Google Translate (hints), Rosetta Stone sidekick, Babbel | Mostly paid; Google free | Langua: Suggested Replies "very popular with beginners and A2" | Yes |
| Per-turn translation in the conversation | **[HAVE]** English gloss under the partner's line (plus a separate LLM translator); **[NEW]** = tap a single word | Speak (per turn / "Always show translations"), Langua (tap a word or phrase, auto-translate) | Paid | None | Yes |
| Save words from a conversation into SRS; reuse saved words in chats | **[PARTIAL]** (translator → review; not from the checkpoint) | Langua | Paid | None | Yes |
| Slower speech | **[HAVE]** TTS slow rate 0.55; partner "speaks slowly" | Langua (speed slider, turtle), Duolingo (ask Lily to slow down) | Paid | None | Yes (TTS rate) |
| Captions / live transcript | **[PARTIAL]** partner text + gloss + "I heard '…'" | Duolingo (beginner captions, transcripts), Speak (real-time transcription), Langua (Listen & Read) | Paid | None | Yes |
| Push-to-talk / tap-to-send | **[HAVE]** tap-to-speak, single-utterance recognition | Duolingo Push-To-Talk, Speak tap-to-send, Langua manual record | n/a | Duolingo added it to stop interruptions | Yes, best fit for browser speech recognition |
| Hands-free / full-duplex call | **[NEW]** | Langua Call mode, TalkPal Call Mode, ChatGPT GPT-Live | Paid / ChatGPT free | None | Possible via WebRTC realtime APIs |
| Retry a turn / skip a task | **[HAVE]** retry on a miss, unlimited retries, skip a task | Speak (Retry) | Paid | None | Yes |
| Post-conversation report | **[NEW]** | Busuu, Duolingo (post-call feedback, Roleplay accuracy/complexity), Langua (after ≥6 replies), Univerbal | Paid | None | Yes |
| Configurable inline corrections; "better way to say it" | **[NEW]** | Langua (5 modes; pencil; wand), Univerbal (every message), Speak (on demand), Rosetta Stone | Paid | None | Yes |
| Pronunciation scoring | **[HAVE]** (repeat-after-tutor) | Pimsleur Voice Coach, Rosetta Stone TruAccent, Mondly, Google pronunciation practice (US/India) | Mixed | None | Yes |
| Free-form call with a persona (voice/video avatar) | **[NEW]** | Duolingo Video Call (Lily, Falstaff), Speak, Praktika, TalkPal, Langua | Duolingo: Super; Speak: Premium Plus | Duolingo: words spoken per user doubled; internal studies (see section 3) | Yes (animated mascot + TTS) |
| Memory across sessions | **[NEW]** | Duolingo ("List of Facts"), Speak AI Tutor Calls, Langua (conflicting claims) | Paid | None | Yes (server-side store) |
| Recurring-mistake tracking → drills | **[NEW]** | Speak AI Tutor Calls, Langua | Paid | None | Yes |
| Learner-created scenarios | **[NEW]** | Speak "Create Your Own", Langua custom roleplay / "Design my own", Google Tiny Lesson | Paid; Google free | None | Yes |
| Level adaptation (CEFR in prompt) | **[NEW]** | Duolingo, Speak, Rosetta Stone, Google | — | None | Yes |
| Scenario listening mode ("tap the words you hear") | **[PARTIAL]** (listen and choose) | Google Translate Practice | Free beta | None | Yes |
| XP goal for a call | **[PARTIAL]** (daily minutes goal) | Duolingo | Paid | None | Yes |
| Explain My Answer (AI explanation of an exercise mistake) | **[NEW]** | Duolingo (free since Jan 2026) | Free | None | Yes (reuse our Claude setup) |
| Native-language fallback mid-utterance | **[NEW]** | Langua (say the word in your language), Praktika (code-switching) | Paid | None | Depends on speech-recognition support for mixed languages |
| Off-topic / safety handling | **[NEW]** | Duolingo (hang up), Busuu (steer back) | — | None | Yes |

**Further inferences:**
- Our checkpoint already matches the industry's main format and placement: a Busuu-style end-of-chapter conversation with Busuu-style goals ("giving your name and asking for the other person's"). It also already has the static scaffolds (task list, gloss, slow TTS, hint phrase, tap-to-speak, retry, skip). The gaps against competitors are:
  - partner turns that react to what was actually said, instead of a fixed script;
  - judging by a model, not keywords;
  - hints that fit the conversation;
  - a post-conversation report with corrections that feed review.
  None of these needs a new format.
- Speak says realtime voice models follow instructions less well than text models, and Duolingo runs separate mid-call evaluation checks. Together these suggest a split design: one model or prompt drives the character's turns, and a separate text-model call judges task completion and builds feedback. That fits our current Claude text setup plus browser speech recognition.
- Push-to-talk is not a compromise for A1. Duolingo added it specifically so beginners have time and aren't interrupted, and Speak still uses tap-to-send. Cascaded browser speech recognition → LLM → TTS with push-to-talk is therefore a defensible first version. Full-duplex realtime is mainly a later "free talk" upgrade.
- Duolingo's "Conversation Prep while ringing" is a cheap way to hide latency in a web app. Pre-generate the opener and first question (or the checkpoint's first line) while a "calling…" animation plays.

### Gaps
- No product discloses how in-scenario goal completion is judged (LLM classifier, rubric, keywords). See Q4.
- I found no Duolingo statement on whether Video Call works on duolingo.com (web). Its own pages list only iOS and Android.
- No vendor in my sources publishes end-to-end latency figures. Speak's "as fast or faster than a human" is qualitative, and the 500–800 ms figure is one developer's unverified report.
- I did not research Anthropic/Claude real-time voice options or browser speech-recognition limits. These were outside the competitor scope but matter for the build.

## 3. How do they make it usable for near-total beginners (A1)?

### Takeaway
Beginner support is layered:
- **Short, level-pitched exchanges:** Duolingo calls run about 1 minute at the start of a course.
- **Shown objectives and visual turn cues:** Babbel.
- **On-demand hints or suggested replies:** Langua, Speak, Google, Rosetta Stone's sidekick.
- **Per-turn translation and captions:** Speak, Langua, Duolingo.
- **Slower speech:** Langua, Duolingo.
- **Push-to-talk:** Duolingo, Speak.
- **No grammar correction during the conversation, with feedback afterwards:** Duolingo, Busuu.
- **Native-language fallback:** Langua, Praktika.

The clearest beginner-specific evidence is Duolingo's report that early beginners using Video Call with Falstaff were better at speaking useful conversation phrases. It is company-run and gives no sample sizes.

### Cited Findings
- **Duolingo:**
  - Calls are "about a minute" early in a course and "up to 3 minutes" later.
  - Lily is "trained to adjust to your level", "pauses while she thinks" and doesn't correct your grammar: "one wrong word or mixed-up verb ending is completely fine".
  - Learners can ask her to repeat or slow down, or say "What? I don't understand", and can skip the node in a noisy place.
  - Source: [Duolingo blog: Video Call](https://blog.duolingo.com/video-call/)
- **Duolingo** added captions and actionable post-call feedback for beginners, plus Push-To-Talk to give more response time — [Duolingo product highlights](https://blog.duolingo.com/product-highlights/)
- **Duolingo** prompts include the learner's CEFR level and per-level greetings, and the first question must be "appropriate for the learner's CEFR level". If the learner seems confused, Lily rephrases — [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/)
- **Duolingo**, reviewer's view: Lily "will pause, look puzzled, then try to fill in what you meant to say" and is "very sympathetic when you get stuck" — [The Owl and Me](https://theowlandme.blog/2026/01/10/review-duolingo-max-video-calls/)
- **Duolingo research (30 Mar 2026):** early beginners in French and Spanish who used Video Call with Falstaff were better at speaking useful conversation phrases than non-users. English speakers in early-intermediate Spanish (Duolingo Score 45–55) using Lily showed greater speaking improvement and higher self-reported confidence. No sample sizes, effect sizes or randomisation details are given — [Duolingo research report](https://blog.duolingo.com/video-call-research-report/)
- **Langua:**
  - The **lightbulb** button offers two possible replies. **Suggested Replies** shows a suggestion every turn ("very popular with beginners and A2 level learners!").
  - Beginners are told to keep auto-record off so they can translate first.
  - Learners can "say it in your native language" mid-sentence, and transcription "generally understand[s]" the language switch.
  - A speed slider and a **turtle** button slow replies, using model-adjusted speech rather than artificial slow-down.
  - "Listen first" hides the text until tapped, and a guided Beginner course appears at beginner level.
  - "There's no pressure – you can take your time, replaying the audio, reading and translating."
  - Source: [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide)
- **Speak:** hints "that give just the right amount of help" — [Speak blog](https://speak.com/blog/live-roleplays). Translate any turn or "Always show translations", Retry a turn, and corrections are "formative" and don't affect XP — [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay)
- **Google Translate Practice:** the learner chooses skill level and goals, speaking sessions include "helpful hints", and listening sessions ask learners to "tap the words you hear" — [Google blog](https://blog.google/products/translate/language-learning-live-translate/)
- **Rosetta Stone:** the sidekick gives "helpful suggestions on your responses", and missions "adapt to your level" — [Rosetta Stone](https://www.rosettastone.com/chat-missions)
- **Babbel Speak:** objectives are shown up front, "gentle animations and visual cues show when to speak", and the interface is "scaffolded" and calming "to reduce cognitive load and speaking anxiety" — [Babbel press release](https://www.babbel.com/press/en-us/releases/babbel-speak). Some scenarios are "designed with beginners in mind" and lessons build "full sentences rather than isolated words" — [Babbel page](https://www.babbel.com/babbel-conversation-practice)
- **Busuu:** targets "entry-level" speakers, gives feedback only after the conversation "so it doesn't interrupt", and makes learners speak aloud — [Busuu blog](https://blog.busuu.com/new-conversations-release/)
- **Praktika:** ElevenLabs code-switching enables "studying in the user's native language", aimed at beginners — [ElevenLabs blog](https://elevenlabs.io/blog/praktika-ai). Reviewers say it "sometimes starts too advanced for beginners" — [LanguaTalk Praktika review](https://languatalk.com/blog/praktika-review/) (search excerpt; written by a competitor)
- **Jumpspeak:** a reviewer says the AI "didn't adapt much to their level" — [LanguaTalk Jumpspeak review](https://languatalk.com/blog/jumpspeak-review/) (search excerpt; written by a competitor)

### Inferences
- Our checkpoint already has most of the static beginner kit competitors use (see the repo note at the top):
  - visible task list (Babbel, Rosetta Stone);
  - fixed hint phrase (Rosetta Stone sidekick, Speak hints);
  - English gloss per partner line (Speak);
  - slow TTS (Langua);
  - tap-to-speak (Duolingo, Speak);
  - retry and skip (Speak).
- Still missing from the beginner kit:
  - suggestions that fit the conversation, with 1–2 options (Langua lightbulb);
  - tapping a single word for its meaning (Langua);
  - a slow-replay button on the partner's last line (Langua turtle);
  - tolerance of an English word mid-sentence, with Lucía recasting it in Spanish (Langua, Praktika);
  - corrections held back until a post-conversation report, not given mid-conversation (Duolingo, Busuu).
- Duolingo's evidence that a beginner persona (Falstaff) helps early beginners suggests keeping A1 conversations very short (about a minute) and phrase-focused. That matches our checkpoint more than open free talk does.
- Each scaffold should be logged and reflected in the result (e.g. "task done with a hint"). That keeps them from turning the checkpoint into tap-through. This is an inference; no competitor documents it.

### Gaps
- I found no source describing how Busuu, Babbel or Duolingo handle a learner who says nothing or speaks English for a whole turn. The exception is Lily's "rephrase if confused" check.
- No published A/B results on hints or suggested replies (e.g. effect on completion or learning) were found.
- Whether Duolingo's beginner captions show Spanish only or Spanish plus English is not documented in the sources.

## 4. How is feedback given, and how is completion of in-scenario tasks judged?

### Takeaway
Two feedback philosophies coexist:
- **Feedback after the conversation, with no interruptions:** Busuu, Duolingo Video Call and Roleplay, Langua's report.
- **Live but on-demand or configurable corrections:** Speak, Langua, Univerbal, Rosetta Stone's real-time "hitting the mark" signal.

The best-documented reports list what you did well, show each correction with a short explanation, or score accuracy and complexity (Duolingo Roleplay). No competitor publicly documents how task or goal completion is judged. Duolingo's design, with separate LLM "mid-call evaluations" and a system-triggered closing after N turns, is the closest published pattern. Reviewers often find automated feedback shallow or unhelpful (Duolingo transcript notes, TalkPal pronunciation) or too lenient (Babbel Speak).

### Cited Findings
- **Busuu:** feedback arrives after the conversation ends, "highlights what the learner did well and what could improve", and learners can review each correction. End-of-conversation feedback is only available for English, Italian and Spanish interfaces — [Busuu blog](https://blog.busuu.com/new-conversations-release/). The help centre says it gives "short, clear explanations" of corrections — [Busuu Help](https://help.busuu.com/hc/en-gb/articles/21862192336402-What-are-AI-Conversations-and-how-can-they-help-me-learn-a-language) (search excerpt)
- **Duolingo Roleplay:** after the conversation an avatar gives "AI-powered feedback on the accuracy and complexity" of responses, plus tips — [Duolingo Max blog](https://blog.duolingo.com/duolingo-max/)
- **Duolingo Video Call:**
  - Lily doesn't correct grammar during the call — [Duolingo Video Call blog](https://blog.duolingo.com/video-call/).
  - "Actionable feedback after calls" was added for beginners in 2025 — [product highlights](https://blog.duolingo.com/product-highlights/).
  - The reviewer found the post-call transcript comments on pronunciation and grammar "often unhelpful" and the transcripts sometimes incomplete — [The Owl and Me](https://theowlandme.blog/2026/01/10/review-duolingo-max-video-calls/).
  - A competitor review says Max "does not score pronunciation; it only tells you whether it understood you" — [Practiceme](https://practiceme.app/vs/duolingo-max) (search excerpt; written by a competitor)
- **Speak:** hints and corrections are "available on demand" during the conversation, corrections are "formative" and don't affect XP, and "Retry" reopens the turn — [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay). Speak's realtime model can comment on "tone, pronunciation, and prosody" but isn't yet strong at pronunciation coaching — [Speak blog](https://speak.com/blog/live-roleplays)
- **Langua:**
  - Correction Mode has five options: Off / Text corrections / Implicitly correct me / Explicitly correct me / Ask me to repeat.
  - The **pencil** checks any reply on demand, and the **wand** "will show you an alternative way of phrasing what you've just said" (a "better way to say it").
  - A feedback report is available after ≥6 replies, and correction modes are off in roleplays, the guided course and custom prompts.
  - Frequent errors feed drills.
  - It cautions that "like humans, AI is prone to occasionally make mistakes".
  - Source: [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide)
- **Univerbal:** "instant correction for every message you send" plus "a personalized review after each conversation" — [App Store: Univerbal](https://apps.apple.com/us/app/univerbal-ai-language-learning/id6443595452) (search excerpt)
- **Rosetta Stone:** "real-time feedback on whether you're hitting the mark" plus "tips and tricks to level up your responses" — [Rosetta Stone](https://www.rosettastone.com/chat-missions). Also "immediate guidance on grammar, spelling, vocabulary and phrasing" — [IXL press release](https://www.ixl.com/materials/us/press/Press_release__Meet_Rosetta_Stone_Sapphire.pdf) (search excerpt)
- **Babbel Speak:** "judgment-free" feedback on progress — [Babbel press release](https://www.babbel.com/press/en-us/releases/babbel-speak). Tom's Guide found it lenient: "you aren't measured on your pronunciation or even your ability to have a conversation" — [Tom's Guide](https://www.tomsguide.com/ai/i-spent-2-weeks-speaking-to-a-spanish-ai-in-babbel-heres-why-it-could-be-the-future-of-learning-languages) (search excerpt)
- **TalkPal:** pronunciation feedback "only checks if you've said the words, without evaluating how correctly you've pronounced them" — [Test Prep Insight](https://testprepinsight.com/reviews/talkpal-review/); [Unite.AI](https://www.unite.ai/talkpal-review/) (search excerpts)
- **Praktika:** feedback sits behind a small button beside each line and is easy to miss. There is "no post-lesson breakdown, no categorized error list, and no follow-up exercises" — [LanguaTalk Praktika review](https://languatalk.com/blog/praktika-review/) (search excerpt; written by a competitor)
- **Duolingo Explain My Answer** explains why an exercise answer was right or wrong in a chat (e.g. about the possessive "ses") and is now free in popular courses — [Duolingo Max blog](https://blog.duolingo.com/duolingo-max/); [Duolingo 2026 year in review](https://blog.duolingo.com/2026-year-in-review/)
- **Task judging, closest published mechanism:** Duolingo runs a mid-call evaluation that checks the learner's state (leading, confused, off-limits topic) and changes Lily's behaviour. The system, not the model, ends the call after "a certain number of back-and-forths" — [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/)
- Busuu's goal example, "giving your name and asking for the other person's", is shown, but its assessment is not explained — [Busuu blog](https://blog.busuu.com/new-conversations-release/). Speak's roleplay goals are likewise not explained — [Speak blog](https://speak.com/blog/live-roleplays)

### Inferences
- For our checkpoint, the natural upgrade from keyword matching is a separate text-LLM "judge" call after each learner turn. It would return which tasks were satisfied, with evidence quotes and confidence, and the UI would tick tasks live, as with Rosetta Stone's "hitting the mark".
- The conversation itself should stay uncorrected (Duolingo, Busuu). It should end with a report showing tasks met, 2–3 corrections each with a "better way to say it" (Langua's wand) and a one-line explanation (Busuu), plus "add to review" buttons feeding our existing SRS.
- Keeping the character model and the judge separate mirrors Duolingo's evaluation checks and Speak's warning about instruction-following in realtime models. It also makes judging auditable and testable against fixed transcripts.
- Leniency is a known complaint (Babbel). For a checkpoint gating unit completion, the judge should require the task to be expressed in Spanish, with flexible wording. Partial credit for tasks done with hints or English fallback should be shown honestly.

### Gaps
- No product documents its goal-completion criteria, rubric or accuracy. No published numbers on judge accuracy or false positives were found.
- The format of Duolingo's 2025 "actionable feedback after calls" (scores, number of corrections, explanations) is not described in available sources.
- No independent study compares post-conversation feedback with live correction for A1 learners in these apps.

## 5. Personalisation: memory, interest-based topics, learner-created scenarios, characters with personalities

### Takeaway
Memory is now a headline feature:
- Duolingo distils each call into a "List of Facts" injected into the next call.
- Speak's October 2026 AI Tutor Calls remember past discussions and recurring mistakes.
- Langua offers "smart memory", though its own help guide contradicts this.

Interest-driven topics and learner-created scenarios are common in speaking-first apps (Speak "Create Your Own", Langua custom/"Design my own", Google generating scenarios from goals). Strong character personas are a deliberate engagement lever: Duolingo's sarcastic Lily, Praktika's personality avatars and regional tutors, and Langua's voices cloned from real native speakers.

### Cited Findings
- **Duolingo memory:** after each call the transcript is sent back to the LLM with "What important information have we learned about the User?". The answers become a "List of Facts" added to the next call's system instructions — [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/). Launch coverage says the memory is per account and Duolingo doesn't train a model on it — [heise](https://heise.de/-9951940); [Tech Brew](https://www.techbrew.com/stories/2024/09/25/duolingo-debuts-ai-video-chats) (search excerpts)
- **Duolingo steering:** if the learner leads, Lily should "ignore what you originally were going to talk about" — [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/). In 2025 advanced learners can "more easily steer discussions with Lily" — [product highlights](https://blog.duolingo.com/product-highlights/)
- **Duolingo persona:** Lily is "a sarcastic emo teenage girl" and an introvert — [Duolingo blog: AI and Video Call](https://blog.duolingo.com/ai-and-video-call/). Her sarcasm grows as you progress ("Don't be offended if you get one of her classic eyerolls") — [Duolingo blog: Video Call](https://blog.duolingo.com/video-call/). Falstaff is a gentler, beginner-oriented partner — [Duolingo research report](https://blog.duolingo.com/video-call-research-report/); [2026 year in review](https://blog.duolingo.com/2026-year-in-review/)
- **Speak AI Tutor Calls:** "remembers what you've discussed in the past" and focuses on "frequently recurring mistakes". The learner shapes the direction (business, trip) — [Android Authority](https://www.androidauthority.com/speak-ai-tutor-call-3725246/)
- **Speak Immersive Roleplay:** "Create Your Own" lets the learner pick a character and type a scenario, and the system builds the scene and outfit. Three characters are available for now — [Speak Help](https://help.speak.com/en/articles/13182402-free-talk-immersive-roleplay). Premium Plus gets unlimited "Made For You" custom lessons; Premium gets up to 3 a day — [Speak Help Center plans](https://help.speak.com/en/articles/5358417) (search excerpt)
- **Langua:**
  - In General conversation "your partner learns facts about you and refers to them later" (can be turned off). However, "Currently, the AI does not share memories of what you've said between conversations" — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
  - The marketing page, by contrast, claims "Smart memory" that "retains your interests and key facts" — [Langua](https://languatalk.com/try-langua). This conflicts with the help guide.
  - Custom roleplays and "Design my own" saved instructions are available — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
  - Character voices are "cloned from real people, including YouTubers", with dialect options — [Langua help](https://support.languatalk.com/article/160-learn-how-to-use-langua-effectively-conversations-help-guide).
- **Praktika:** avatars have "their own look, voice, and personality" — [Praktika Help](https://intercom.help/praktika-ai/en/articles/16729264) (search excerpt). There are Mexican-Spanish and Spain-based tutor personas — [App Store](https://apps.apple.com/us/app/praktika-ai-language-tutor/id1624701477) (search excerpt), and the study plan is built around goals such as a job interview or exam — [Praktika Help](https://intercom.help/praktika-ai/en/articles/12009042-what-is-praktika-and-how-does-it-work)
- **Univerbal:** a plan based on CEFR "and the conversation topics they like" — [App Store: Univerbal](https://apps.apple.com/us/app/univerbal-ai-language-learning/id6443595452) (search excerpt)
- **Rosetta Stone:** "Pick from 25 scenarios based on your interests or real-world language goals" — [Rosetta Stone](https://www.rosettastone.com/chat-missions)
- **Google:** Translate Practice generates scenarios from the learner's chosen level and goals — [Google blog](https://blog.google/products/translate/language-learning-live-translate/). Tiny Lesson takes any described situation — [TechCrunch](https://techcrunch.com/2025/04/29/google-launches-ai-tools-for-practicing-languages-through-personalized-lessons)
- **Memrise** splits help into persona-like "Buddies" (Role Play, Translator, Culture, Conjugation) — [Memrise Help](https://memrisebeta.zendesk.com/hc/en-us/articles/29222065964817-Introducing-AI-buddies) (search excerpt)
- **Counter-example:** a Jumpspeak reviewer found "the AI rarely remembered details from earlier in the conversation" — [LanguaTalk Jumpspeak review](https://languatalk.com/blog/jumpspeak-review/) (search excerpt)

### Inferences
- Our Lucía checkpoint character and mascot already give us a persona base **[PARTIAL]**. Duolingo shows a fixed personality with level-dependent behaviour (more sarcasm later) can carry engagement. For A1, a warm, patient persona in the Falstaff style is the safer evidence-backed choice.
- A light "List of Facts" memory is cheap to build. After each checkpoint or chat, extract 3–5 facts (name, home town, interests) and store them per account. Then Lucía can greet the learner by name and refer back in later units. That would reward sign-up, which fits our guest limit.
- Learner-created scenarios (Speak, Langua) suit intermediate learners. At A1 a curated scenario list tied to unit vocabulary is a better fit, with interests used only to flavour the scenario (inference).

### Gaps
- No source quantifies the engagement or learning effect of memory or personas. The only number found is Praktika's +15% session length after a voice upgrade — [ElevenLabs blog](https://elevenlabs.io/blog/praktika-ai).
- How learners can view or delete stored "facts" (privacy UX) is not described by Duolingo or Speak in the sources found.

## 6. What do learners praise and complain about?

### Takeaway
Learners praise low-pressure, judgment-free speaking (Praktika, Babbel, Duolingo's sympathetic Lily), realistic voices and avatars (Langua, Praktika), and simply getting speaking time. The recurring complaints are:
- latency, audio glitches or a stalled AI (Duolingo, Univerbal, Gliglish, Jumpspeak);
- the AI interrupting (the reason Duolingo added Push-To-Talk);
- repetitive or narrow topics (Duolingo's "same breakfast questions", Gliglish "goes round in circles");
- difficulty pitched too easy or too hard (Praktika, Babbel's leniency, Jumpspeak);
- feedback that is shallow, hidden or wrong (Duolingo transcript notes, Praktika, TalkPal);
- speech-recognition errors;
- price and billing confusion (Jumpspeak add-on, Duolingo Max cost).

### Cited Findings
- **Duolingo Video Call:**
  - "Sometimes there are pauses between the time Lily speaks and the words are heard", and sometimes "her sentences are not audible at all".
  - Transcripts are incomplete, and the reviewer still says "I find them very helpful, even with the glitches" and calls it "a work in progress".
  - Topics centred on cheeses, salads, drinks and pets.
  - Source: [The Owl and Me](https://theowlandme.blog/2026/01/10/review-duolingo-max-video-calls/)
- **Duolingo**, other reviewers: a long-time Max user reported every call asking the same breakfast questions and wondered if ChatGPT could do the same for free. Another review described a call that ended abruptly when Lily got stuck on a pronunciation point and called Max "Expensive, Sad, and Ineffective" — [David William Rosales review](https://davidwilliamrosales.com/2025/09/27/duolingo-max-review/); [Nuclear Monster](https://nuclearmonster.com/2025/06/duolingo-max-is-expensive-sad-and-ineffective) (search excerpts; which review said which is not certain)
- **Duolingo:** Roleplay topics are "narrow" and AI explanations "sometimes get grammar wrong" — [CourseVerdict](https://courseverdict.vercel.app/languages/duolingo-max-ai-tier) (search excerpt)
- **Interruptions:** Duolingo added Push-To-Talk to stop Lily "interrupting mid-sentence" — [Duolingo product highlights](https://blog.duolingo.com/product-highlights/). OpenAI marketed GPT-Live as now waiting "instead of jumping in and interrupting" when you pause — [OpenAI](https://openai.com/index/introducing-gpt-live)
- **Babbel Speak:** realistic but lenient — [Tom's Guide](https://www.tomsguide.com/ai/i-spent-2-weeks-speaking-to-a-spanish-ai-in-babbel-heres-why-it-could-be-the-future-of-learning-languages) (search excerpt)
- **Praktika:**
  - Praised for realistic avatar conversations and a low-stress setting.
  - Criticised for difficulty that is sometimes too easy and sometimes too advanced, feedback hidden behind a small button, voice recognition marking correct speech as wrong, and subscription and cancellation frustrations.
  - Sources: [LanguaTalk Praktika review](https://languatalk.com/blog/praktika-review/); [Trustpilot Praktika](https://www.trustpilot.com/review/praktika.ai?page=5) (search excerpts)
- **TalkPal:** shallow pronunciation feedback; Call Mode doesn't show what you said; a reply button must be pressed each turn, which is hard while driving; errors in less common languages — [Trustpilot TalkPal](https://ie.trustpilot.com/review/talkpal.ai?page=9); [Test Prep Insight](https://testprepinsight.com/reviews/talkpal-review/) (search excerpts)
- **Univerbal:** a Product Hunt reviewer (November 2024) said the AI "often sat and processed without responding" and that some structured material had errors. App Store ratings are about 4.6–4.7 from about 550 reviews — [Product Hunt](https://producthunt.com/r/W4XJCKW4NDO6FJ); [App Store](https://apps.apple.com/us/app/univerbal-ai-language-learning/id6443595452) (search excerpts)
- **Gliglish:** "conversations often go round in circles and it sometimes glitches out completely"; not worth the price; minimal progress tracking and it "can become repetitive" — [Trustpilot Gliglish](https://ca.trustpilot.com/review/gliglish.com); [SpeakShark](https://speakshark.com/blog/gliglish-review-2026-english-speaking) (search excerpts)
- **Jumpspeak:**
  - The AI rarely remembered details and didn't adapt to level.
  - Speech recognition was poor, and the conversation "seems to be from a predetermined script".
  - Verdict: "Innovative AI Spanish Chat But Very Buggy".
  - Billing anger: "the unlimited AI tutoring that I was pitched is not a feature of premium, it's a feature of AI premium".
  - Support and guided lessons were praised.
  - Sources: [LanguaTalk](https://languatalk.com/blog/jumpspeak-review/); [Mezzo Guild](https://www.mezzoguild.com/jumpspeak-review/); [Trustpilot](https://ca.trustpilot.com/review/jumpspeak.com?page=2) (search excerpts)
- **Langua:** App Store users call the voices authentic and "not at all robotic". There are too few ratings to show an overview — [App Store: Langua](https://apps.apple.com/app/id6737520234) (search excerpt)
- **Busuu:** beta feedback was "overwhelmingly positive" (no numbers), and quoted learners: "So far, I've had better results with the app than with traditional classes" — [Busuu blog](https://blog.busuu.com/new-conversations-release/)
- **ChatGPT Voice:** "works surprisingly well" for Spanish — [LessWrong](https://www.lesswrong.com/posts/9L2ymTSNBZaGMGxzJ/a-spanish-speaking-robot-in-my-pocket). Others say the transcript is hard to use after the session — [LanguaTalk: ChatGPT for language learning](https://languatalk.com/blog/chatgpt-for-language-learning/) (search excerpts)

### Inferences
- The top avoidable complaints for us:
  - **Repetitive openers:** vary them per unit and use memory.
  - **Silent stalls:** show a "thinking" state and keep server round trips short.
  - **Interruptions:** use push-to-talk.
  - **Unhelpful or wrong feedback:** keep feedback to a few high-confidence corrections and let learners flag mistakes.
  - **Leniency:** require each task in Spanish.
  - **Hidden feedback:** surface it in the end report rather than behind small per-line icons.
- Billing transparency matters. Several of the harshest complaints are about AI features being in a different tier than expected (Jumpspeak), so whatever we gate should be labelled clearly.

### Gaps
- Reddit (r/languagelearning, r/duolingo, r/Spanish) did not surface through the search tool, so community sentiment is under-sampled. Many review sources are competitors (LanguaTalk, Practiceme) or affiliate sites.
- No systematic review-mining (e.g. counts of App Store complaints by theme) was found.

## 7. Which tiers and prices include these features?

### Takeaway
AI conversation is moving down-tier as costs fall:
- Duolingo moved Video Call from the discontinued Max into Super (rolling out through the end of 2026) and made Explain My Answer free.
- Babbel Speak is free for registered users during its beta.
- Google Translate Practice has no stated price.
- ChatGPT's GPT-Live mini voice is free.

Premium differentiation is shifting to "tutor" features (memory, mistake tracking, longer calls): Speak puts AI Tutor Calls in Premium Plus ($40/month or $165/year). Speaking-first apps meter free use by minutes or messages (Gliglish 10 min a day; TalkPal 10 min a day; Langua Standard with 75 messages and 30 min of Call Mode a day).

### Cited Findings

| Product | Conversation feature(s) | Tier | Price / limits (source) |
|---|---|---|---|
| Duolingo | Video Call (Lily, Falstaff) | Super; Max not sold from Nov 2026; target all Super subscribers by end-2026 | Super "up to $12.99/month or $119.99/year" — [Jaideepass](https://www.jaideepass.com/guides/what-happened-to-duolingo-max) (third-party). Max had been "about $29.99/month or $168/year" — [Practiceme](https://practiceme.app/vs/duolingo-max) (competitor; search excerpt) |
| Duolingo | Explain My Answer | Free in most popular courses since 1 Jan 2026 | — [Duolingo 2026 year in review](https://blog.duolingo.com/2026-year-in-review/) |
| Duolingo | Roleplay | Max (being phased down per a third party) | — [Jaideepass](https://www.jaideepass.com/guides/what-happened-to-duolingo-max) |
| Speak | Roleplays / Free Talk | Premium and Premium Plus ("Situational Roleplay" under both) | — [Speak Help plans](https://help.speak.com/en/articles/5358417) (search excerpt) |
| Speak | AI Tutor Calls; unlimited "Made For You" lessons | Premium Plus (Premium: 1 trial call; 3 custom lessons/day) | Premium $18/month or $84/year; Premium Plus $40/month or $165/year — [Android Authority, Oct 2026](https://www.androidauthority.com/speak-ai-tutor-call-3725246/) |
| Busuu | AI Conversations | Premium Plus (24/7); free and Premium users get the first two lessons | Price not found — [Busuu blog](https://blog.busuu.com/new-conversations-release/) |
| Babbel | Babbel Speak | "available for free to all registered users" (beta; "may charge" later) | The press release says "subscribers" (conflict) — [Babbel page](https://www.babbel.com/babbel-conversation-practice); [press release](https://www.babbel.com/press/en-us/releases/babbel-speak) |
| Rosetta Stone | Chat Missions | Sapphire membership | Price not found — [Rosetta Stone](https://www.rosettastone.com/chat-missions) |
| Pimsleur | AI Conversation Coach (beta, Latin American Spanish) | All Access | Price not found — [App Store](https://apps.apple.com/us/app/pimsleur-language-learning-app/id1405735469) (search excerpt) |
| Langua | All conversation modes | Standard (75 chat messages/day; 30 min Call Mode/day) or Unlimited; 1 free conversation; trial 5 days (monthly) or 7 days (annual), card required; organisations from $500/month | Consumer prices were not in the fetched text — [Langua](https://languatalk.com/try-langua) |
| Gliglish | Voice conversations, roleplays | Free 10 min/day, 50 messages per conversation; Plus | Plus USD 29/month (official); annual figures conflict ($192/year third-party; a reviewer cited $50/year) — [Gliglish](https://gliglish.com/); [Trustpilot](https://ca.trustpilot.com/review/gliglish.com) (search excerpts) |
| TalkPal | Chat, Call Mode, Roleplays | Free Basic chat 10 min/day; Premium | "$6.99/month" per one review (unverified) — [Medium review](https://medium.com/@emmamillerw1990/talkpal-review-worth-your-time-0bbbf37d7621) (search excerpt) |
| Univerbal | AI tutor conversations | 7-day trial; passes | Monthly pass USD 14.99 on one US listing — [App Store](https://apps.apple.com/us/app/univerbal-ai-language-learning/id6443595452) (search excerpt) |
| Jumpspeak | AI conversation | Separate "Premium AI" add-on on top of Premium | $9.99/month, $69.99/year, $299 lifetime (base) — [Mezzo Guild](https://www.mezzoguild.com/jumpspeak-review/) (search excerpt) |
| Mondly | AI chatbot | Subscription required | — [Lingopie](https://lingopie.com/blog/mondly-review/) (search excerpt) |
| Google Translate | Practice (beta) | No price stated | — [Google blog](https://blog.google/products/translate/language-learning-live-translate/) |
| ChatGPT | Voice (GPT-Live) | GPT-Live-1 mini is the Free default; GPT-Live-1 for Go/Plus/Pro | — [OpenAI](https://openai.com/index/introducing-gpt-live) |
| Speak On (unrelated app) | Roleplay chats | Monthly Premium | $9.99/month — [App Store](https://apps.apple.com/us/app/speak-on-ai-language-learning/id6463755496) (search excerpt) |

### Inferences
- The A1 checkpoint is a core course step. Free competitors such as Babbel Speak (beta) and Google Translate Practice set the expectation that basic scenario speaking costs nothing. Duolingo's per-call cost of under $0.01 suggests short A1 role-plays are cheap to run (inference). The checkpoint upgrade therefore probably belongs in the free or signed-in experience, not behind a paywall.
- Natural paid differentiators, following Speak and Duolingo: unlimited free-talk calls with Lucía, cross-session memory, recurring-mistake drills, longer calls and custom scenarios. Clear limits (minutes or messages per day, as at Gliglish, TalkPal and Langua) are the common pattern for metering cost.

### Gaps
- Consumer prices for Langua, Praktika, Loora, Busuu Premium Plus, Rosetta Stone Sapphire and Pimsleur All Access were not found in fetched pages. Regional prices vary.
- The exact Super price after the Max sunset, and whether Super Video Call will be capped, are unconfirmed by primary Duolingo sources.
- I did not verify whether Memrise's free plan is limited to 2 conversations a day with unlimited speaking on Pro. A search summary said so, but I could not pin it to a Memrise page.
- Babbel Speak scenario count: a search summary said 28 scenarios, but I could not confirm this on Babbel's own pages.
