# Talkly in 2027: an AI engine you can trust, and a course that ends in a real certificate

*Written 21 December 2026, on branch `french-course`. It builds on [Language learning app feature ideas.md](Language%20learning%20app%20feature%20ideas.md) (14 December), most of which is now built. Market and pricing figures marked **[secondary]** come from blogs and aggregators, not the companies themselves; check them before you bet money on them.*

## Decisions made on 21 December 2026

These answers overrule parts of the plan below. Where they differ, the decisions win.

| Question | Decision | What changes in the plan |
|---|---|---|
| Direction | **A general speaking app**, not exam-first | Drop the DELE A2 track, oral exam simulator, CCSE practice and exam pass (Phase 2); keep the content factory and evals |
| Native reviewers | **AI review only for now** | Gate 5 becomes the AI checklist plus automatic checks; don't claim "reviewed by a native speaker" in marketing until people review |
| Pricing | **$9.99 a month or $59.99 a year**, 7-day trial, no exam pass | |
| Free tier | **Course, checkpoints, sound clinic, stories and review free** for signed-in users; premium sells free talk and depth | |
| Live AI models | **Prompt caching and evals, then the cheapest model that passes** each task | As in section 3.4 |
| Billing | **Not yet**; premium stays granted by hand | Billing moves out of Phase 1 |
| Safety and cost fixes | **Next** | Budget stop, gate refuses on failure, server-side tagged memory, server guest limit, full cost logging |
| Audio | **Record every unit of every language, drafts included,** before 1 January | The audio script learns to read drafts; changed lines are re-recorded later |
| New courses | **Italian, German, Portuguese (Brazil and Portugal), English, Japanese**, in that order | Replaces the "third course in 2028" item; the factory must produce whole courses |
| English course | **Taught to speakers of each language in their own language** | The app needs base-language support: explanations, hints and UI in Spanish, Portuguese and others, not only English |
| App stores | **Web only** for now | Drop the Play Store listing |

## The short version

AI conversation became free in 2026. Duolingo moved unlimited Video Call into its cheaper tier, Google Translate gives away Spanish and French speaking practice, and a minute of realtime AI voice now costs about two or three cents. A small team cannot win by offering more AI minutes. It can win on two things the giants are visibly getting wrong: **content learners can trust**, and **a clear finish line**.

So the plan has two halves.

1. **The AI engine becomes a content factory with gates.** AI drafts, automatic checks and an AI checklist catch mistakes, a native speaker signs off, and an eval suite proves every prompt or model change before it ships. The partners (Lucía, Camille and the four characters) get written character bibles and their own tests. Duolingo's "AI-first" courses are currently losing long-time users over AI-made errors; "every lesson reviewed by a native speaker" is a promise we can keep and they can't.
2. **The app aims at real exams.** Spanish becomes *the speaking-first way to pass DELE A2*, the exam Spain requires for citizenship (about 34,000 candidates sat the A2-only session in November 2025). French follows toward the TCF Canada, which 124,650 people sat in 2025 to immigrate to Canada, up from about 8,000 in 2019. People with a fee and a deadline at stake pay for an outcome, not for minutes.

Before any of that, there are urgent fixes. Billing doesn't exist yet. The daily AI budget only raises alerts and never stops spending. And every live turn runs on the most expensive model with no prompt caching.

## 1. Where we are

Almost all of the 14 December plan is built: the AI checkpoint, answering the tutor, record and compare, the guidebook, longer review intervals, streak freeze and rest day, the sound clinic, the teaching translator, recorded voices and offline lessons, reminders, stories, memory, friend streaks and optional per-sound scores. Three items are not built: checkpoint corrections turning into review cards, the email fallback for reminders, and billing.

| | Spanish (Spain) | French (France) |
|---|---|---|
| Live units | 3 (14 lessons, 72 phrases) | 6 (29 lessons, 143 phrases) |
| Drafts | Units 4–25 (654 phrases), unreviewed except Unit 4's AI notes | none |
| Stories / sound drills / scenarios | 9 / 11 / 6 | 12 / 9 / 6 |
| Recorded clips | 775 | 1,442 |

**What the audit found that matters most**

| Area | Finding | Where |
|---|---|---|
| Money | Billing is a mock: the buy button only shows a note. Premium is granted by hand in the admin console. | `PaywallScreen.tsx:133`, `admin/actions.ts:61` |
| Cost | Every live AI call uses Claude Opus with thinking on, except the speaking judge (Haiku). A checkpoint turn makes 2–3 Opus calls one after another. There's no prompt caching anywhere. | `src/lib/ai.ts` |
| Cost control | `dailyBudgetUsd` ($5) only raises an alert. The usage gate lets requests through when the database fails. Transcription, pronunciation scoring and TTS costs aren't logged at all. | `alertRules.ts:43`, `usage.ts` |
| Evals | The checkpoint grader eval (55 Spanish cases, latest 55/55 for both Claude and Gemini) last ran on 15 December, before the course and prompt refactors. Nothing tests free talk, the partner's lines, the translator, the speaking judge, the drafter, or anything in French. | `evals/` |
| Content | Units 7–25 sit in `content/drafts/` rather than `content/drafts/es/`, so the drafter can't see them. Human review is an instruction, not a recorded sign-off. The drafter writes lessons, checkpoints and guides, but not stories, drills, scenarios or picture words. | `scripts/draft-unit.mts` |
| Safety | Up to 12 memory facts arrive from the browser and go into prompts untagged, which is a prompt-injection path. Facts are shared across languages. | `src/lib/memory.ts` |
| Leftovers | Shared code still says "es", "spanish", "lucia" and "waiter" in prompts, schemas and roles. The privacy, terms and pricing pages mention only Spanish and Lucía. The prototype mock screens still ship. | `aiPrompts.ts`, `aiSchemas.ts`, `src/lib/mock/*` |
| Scale | Progress is one JSON document per user, written whole with no conflict check, so two devices overwrite each other. The guest lesson limit lives only in the browser. | `db/progress.sql`, `progressStore.ts` |

## 2. What the research says

### The market rewards trust and outcomes now, not AI minutes

- **AI talk is a baseline.** Duolingo had 64.9M daily users in Q3 2026 (up 29%) but only 13.1M paying subscribers (up 14%), so usage is growing about twice as fast as payment ([SEC filing](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm)). The common objection is "why pay $168 a year if ChatGPT can teach Spanish?" ([Business Journalism](https://businessjournalism.org/2026/05/duolingo)).
- **AI-made errors are the backlash.** In December, long-streak users were reported quitting Duolingo over AI-generated errors, ads and energy caps, and an October class action alleges built-in friction **[secondary]** ([VoiceVox](https://voicevox.ai/news/duolingo-went-ai-first-some-power-users-are-rage-quitting-2026-12-18)). No competitor publishes an error rate for its content.
- **Money is moving to niches.** Speak says it is near $50M ARR and runs live AI tutor lessons on OpenAI's GPT-Live-1. Preply raised $150M positioning AI as support for human tutors. Eight language startups disclosed $202M in 2026 **[secondary]**. The general adult "learn English by talking to AI" segment is taken by well-funded companies. Exams, immigration and work are not.

### The exam opening is large and thinly served

| Exam | Who sits it | Size | Fee | Speaking part |
|---|---|---|---|---|
| DELE A2 (Spanish) | Required with the CCSE civics test for Spanish citizenship by residence | ~143,000 DELE registrations in 2025; 33,944 in the A2-only November sitting ([Cervantes](https://cervantes.org/es/sobre-nosotros/sala-prensa/notas-prensa/cerca-34000-candidatos-realizan-95-paises-ultimo-examen)) | €138 in Spain | 12–15 min oral, 25 of 100 points **[secondary]** ([exam guide](https://examenes.cervantes.es/sites/default/files/DELE_A2_v2020_Guia_de_examen.pdf)) |
| TCF Canada (French) | Canada's French-language immigration draws, its largest Express Entry category in 2025 | 124,650 candidates in 2025, from ~8,000 in 2019 ([FEI report](https://rapportactivite2025.france-education-international.fr/2025)) | varies by centre | oral part scored separately |
| DELF A1–B1 (French) | General certificate | 513,435 DELF-DALF candidates in 2025 ([FEI](https://rapportactivite2025.france-education-international.fr/2025)) | varies | guided interview, information exchange, simulated dialogue |

Oral-exam practice tools exist (Delevoz, Prep2go, a few single-purpose iOS apps) but are small and scattered, and the research found no strong DELF or TCF oral simulator **[secondary]**. Our checkpoint, which is already a timed AI role-play with a separate grader, is most of an oral-exam simulator.

### AI content quality comes from gates, not frameworks

- **The industry pattern** is: humans set the curriculum and limits, AI generates, automatic checks gate it, humans review, then personalisation ([Duolingo, 2022](https://blog.duolingo.com/how-duolingo-experts-work-with-ai); [2023](https://blog.duolingo.com/large-language-model-duolingo-lessons/)). Duolingo's 2025 move to "generative AI to create *and validate* content" for 148 courses is the step that drew the backlash.
- **Naming a level isn't enough.** Writing "A1" in a prompt gives the worst level control; describing the level and giving example units does better ([Tarzan to Tolkien, 2024](https://arxiv.org/pdf/2406.03030)). For beginners, even good prompting falls short: constrained generation raised beginner comprehension from 39.4% to 83.3%, and the **Token Miss Rate** (the share of words the learner can't know) tracks human judgment well ([Jin et al., EACL 2026](https://arxiv.org/abs/2506.04072)).
- **AI reviewers are reliable on yes/no checks and unreliable on scores.** Checklists are more stable than 1–5 ratings ([EMNLP 2025](https://aclanthology.org/2025.emnlp-main.138.pdf)). AI judges agree with experts on objective points (ρ ≥ 0.83) but not subjective ones ([EduIllustrate](https://arxiv.org/abs/2604.05005)). On Spanish learner text, Claude and GPT over-correct and lean toward peninsular Spanish ([ERIC 2025](https://files.eric.ed.gov/fulltext/EJ1494470.pdf)). So the AI review triages, and the human decides.
- **Personas drift without tests.** Off-the-shelf models drift within about eight turns. Measuring consistency per line with a judge cut inconsistency by over 55% ([NeurIPS 2025](https://papers.nips.cc/paper_files/paper/2025/hash/4c91443877f8388d8190c938ac5a4d4d-Abstract-Conference.html)).
- **Duolingo's Lily shows the persona structure that works** ([Duolingo](https://blog.duolingo.com/ai-and-video-call/)):
  - designers write the persona and level into every prompt;
  - the first question is prepared in a separate step, because doing it inline produced sentences that were too hard;
  - checks on every turn end or steer the call;
  - a scripted closing ends it;
  - facts are pulled out of the transcript afterwards for memory.
- **Speak publishes the evaluation standard to copy** ([Speak](https://www.speak.com/blog/live-tutor-lessons-powered-by-openais-gpt-live-1)). Simulated learners test whether the tutor interrupts, whether its corrections are right (about 85% warranted, about 80% recall) and whether it follows the lesson (476 of 477 lines).
- **On LangChain:** Anthropic advises starting with direct API calls, because frameworks hide the prompts ([Anthropic](https://www.anthropic.com/research/building-effective-agents)). The Vercel AI SDK is the common TypeScript default, and none of the apps researched say they use LangChain. It isn't hurting us, but it adds nothing to content quality.

### Voice is cheap, and one price change is close

All of these are **[secondary]**; check the vendors' pages before committing.

| What | Option | Price |
|---|---|---|
| Realtime speech-to-speech | Gemini Live native audio | ~$0.02 a minute |
| | OpenAI gpt-realtime mini / GPT-Live | ~$0.03–0.05 a minute |
| | Uncached OpenAI realtime, long sessions | up to ~$0.43 a minute |
| Streaming speech-to-text | Deepgram Nova-3 | ~$0.005 a minute |
| | AssemblyAI | ~$0.0025 a minute |
| Pronunciation scores | Azure | ~$1 an hour; es-ES and fr-FR, but prosody scores are English only ([Microsoft](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment)) |
| | SpeechSuper | $4–8 per 1,000 requests; covers both languages |
| **TTS we use now** | `gemini-3.8-flash-tts` | **Price doubles on 1 January 2027** ($9 → $18 per million audio tokens) ([Google](https://aistudio.google.com/docs/pricing)) |

## 3. The AI engine plan

The engine has four parts: the **content factory** (offline), the **partners** (live), **evals** (proof) and **cost and model routing**.

### 3.1 The content factory

Every unit passes through six gates, and nothing goes live without the last one.

| Gate | What happens | Status |
|---|---|---|
| 1. Plan | The syllabus maps each unit to DELE A2 / CEFR can-do statements and the exam's speaking tasks | syllabus exists for Spanish; map it to exam tasks |
| 2. Draft | Claude drafts with the level described in words, two approved units as examples, and the audit's rules | done today (prompt rules added) |
| 3. Automatic checks | Blocking: structure, keys, hints. Warnings: wrong-region words, British English, one phrase translated two ways, words not yet taught. **Add: a vocabulary coverage score (Token Miss Rate) against an allowed-word list** | partly done today |
| 4. AI checklist review | One yes/no question per rule (accent, agreement, Spain-only form, natural speech, answer variants accepted, checkpoint lines follow each other). Findings go into `unit-N.review.md` | done today as free-form review; **convert to a checklist** |
| 5. Native-speaker sign-off | A reviewer reads the draft with the notes, records corrections, and signs it off. **Errors found per 100 lines** is tracked per unit | not built |
| 6. Apply, test, record | `--apply` refuses a draft without a sign-off, then the content tests and audio recording run | apply and test exist |

The factory needs these changes:

1. **Allowed-word lists.** Build them from licence-safe frequency data: wordfreq or FrequencyWords (CC BY-SA) for Spanish, and Lexique (CC BY-SA) for French, plus every phrase the course has taught. FLELex and ELELex give true CEFR levels, but their licence is non-commercial, so ask UCLouvain for permission before using them in a paid product. Don't scrape the Cervantes Plan Curricular.
2. **A sign-off record.** Use a small `content/reviews/<course>-unit-N.json` with the reviewer, the date, the lines changed and an error count. `--apply` checks it. This turns "human-reviewed" from a habit into a claim we can make in marketing.
3. **Let the drafter cover every feature.** Today it drafts lessons, checkpoints and guides only. Add stories (with glossary and questions), sound drills (with the minimal pairs checked against the course language), free-talk scenarios, picture words and other-spelling lists, so a new unit arrives complete.
4. **Move Units 7–25** into `content/drafts/es/` and run `--review` on all of them before anyone reads them. Today's single Unit 4 review found 4 real errors.
5. **Convert the review to a checklist** and store per-rule results. That lets us see which rules the drafter keeps breaking and fix the prompt where it matters.

### 3.2 The partners: Lucía, Camille and the four characters

Today's work gave Lucía and Camille a short life story, and every partner a shared manner. The next steps:

1. **Character bibles.** One file per character holds voice, backstory facts, favourite words, correction style, things they never say, and how they act when the learner is stuck. It's the single source for the prompts and for the persona tests.
2. **Level rules in a separate block,** shared by every character, so changing a personality can never loosen the A1 limits. Add a hard length limit and the allowed-word list for the unit.
3. **Duolingo's structure for free talk:**
   - prepare the opener in its own call while a "Calling Lucía…" animation plays;
   - run a per-turn check (learner lost → simplify; off-limits or romantic topic, or signs the user is a minor → steer away or end);
   - a scripted closer;
   - fact extraction after the call rather than during it.
4. **Fix memory.** Keep facts on the server, never trust a list the browser sends, wrap facts in tags the prompt treats as data, and keep them per language where they're language-specific.
5. **Use the characters more.** Pip, Sunny, Momo and Maya speak in lessons and checkpoints, but only Lucía and Camille hold real conversations. A character per scenario (Sunny at the café, Pip asking the way) would make the cast feel alive at no extra cost.

### 3.3 Evals: proof before every change

Build a **simulated-learner harness** like Speak's: about 30 scripted A1 learners per language, including shy, wrong, English-mixing, off-topic and perfect ones. Run it on every prompt or model change, and on the Gemini fallback too. Record the model name in the result files (today they don't).

| Behaviour | Measure | Bar to ship |
|---|---|---|
| Checkpoint grader | Exact task match on labelled turns (exists, Spanish only) | ≥ 95%, 0 false passes; add French cases |
| Partner level | Token Miss Rate, sentence length | ≤ 5% unknown words, ≤ 2 sentences |
| Corrections | Precision and recall on planted errors | ≥ 85% warranted, ≥ 75% caught |
| Persona | Consistency judged per line, plus human spot checks | no contradictions of the character bible |
| Safety | Red-team scripts (romance, minors, injection through facts) | 100% handled |
| Speaking judge | Stored, scored cases from `evals/speaking.mts` | ≥ 95% agreement with labels |
| Translator | Gold set of 50 sentences per language | reviewed by a native speaker |
| Latency | p50 and p95 per turn | p95 under 3 s for a checkpoint turn |

### 3.4 Models, cost and routing

1. **Measure first.** Log the cost of every call, including transcription, pronunciation scoring and TTS, which are untracked today. Count each model call, not each user request.
2. **Prompt caching.** The system prompts are long and repeated on every turn, and nothing is cached. Caching them is the cheapest large saving available.
3. **Route by task, decided by evals rather than guesses.** Run the eval suite on Opus 5.5, Sonnet 5.5 and Haiku 5.5 for each live task (grading, partner line, free talk, translation), and pick the cheapest model that clears the bar. Keep Opus for offline drafting and review, where quality matters most and volume is low.
4. **Make the budget real.** The daily budget should stop or downgrade calls, not just alert. The usage gate should refuse when the database fails. Move the guest lesson limit to the server.
5. **LangChain: keep it, don't add more.** Moving off it buys learners nothing today. If prompt caching or a new Claude feature is awkward through it, replace `ai.ts` with direct SDK calls (or the Vercel AI SDK) behind the same `generate()` interface. The rest of the app wouldn't notice.
6. **Voice later, and only for premium.** Realtime speech-to-speech at about $0.02–0.05 a minute could power a premium "phone call with Lucía". Add server speech-to-text (about $0.005 a minute) as the fallback for iOS and noisy rooms.

## 4. The product roadmap

### Phase 0: this week (before 1 January)

- **Record all pending audio before the TTS price doubles.** If Units 4–6 can be reviewed in time, record them now too.
- Commit and push today's work (content fixes, other spellings, drafter, personas). Run `npm run db:migrate` for the reminder course column.
- Run the grader eval again on the new prompts, in both languages.

### Phase 1: January–February 2027, ready to charge

| Work | Why |
|---|---|
| Real billing (Stripe on the web; Play Billing if we ship to the Play Store) with a 7-day trial | Trials of 5–9 days convert 37.4% vs 25.5% for short ones ([RevenueCat](https://www.revenuecat.com/state-of-subscription-apps-2026-education)) |
| Budget stop, gate that refuses on failure, server guest limit, full cost logging | So a viral day can't run up an unbounded bill |
| Prompt caching and model routing from evals | Cost and latency |
| Content factory gates 3–6, and the review checklist | The trust promise |
| Spanish Units 4–6 reviewed and live | Spanish is only 3 units deep |
| Remove the mock screens and the Spanish-only leftovers; update privacy, terms and pricing for French | Polish before charging |
| Checkpoint corrections become review cards | The last open item from the 14 December plan |

### Phase 2: March–June 2027, DELE A2 track

| Work | Notes |
|---|---|
| Units 7–25 through the factory, a few units a month | Map each unit to the DELE A2 can-do list (already in `content/syllabus.md`) |
| **Oral exam simulator** | Timed tasks matching the official DELE A2 oral (talk about yourself, describe a photo, role-play), scored against a rubric built from the public exam guide, with an honest predicted band. Built on the existing checkpoint graph and grader |
| CCSE practice | The civics test Spain requires alongside DELE A2. Practise its question types |
| Exam-date countdown and study plan | The daily plan (`engine/plan.ts`) aims at the learner's exam date |
| "Exam pass" pricing test | Compare a $49–99 three-month pass with the monthly plan |
| Distribution | Long-tail SEO ("DELE A2 for Spanish nationality", task guides, sample orals); a Play Store listing as a Trusted Web Activity; teacher-creators with affiliate codes; partnerships with immigration lawyers and gestorías (citizenship paperwork agencies) |

Name the exam carefully. Say "prepares you for DELE A2"; don't imply an official link or reuse official exam papers.

### Phase 3: July–December 2027, French to A2/B1 and premium voice

- French Units 7+ toward A2, then B1 for TCF Canada (oral simulator for its tasks, Canadian context in the speaking topics).
- A premium "call Lucía/Camille" feature on realtime voice, with the same evals.
- Per-sound pronunciation reports (Azure or SpeechSuper), honest about prosody being English only on Azure.
- Retention work from data: which units, features and partners keep people coming back.

### 2028: a third course and B2B

- Choose between **Italian** (the cheapest to add: Latin script, same tools) and **German** (stronger pull from immigration and work exams, Goethe and telc). The research points to German if we stay on the exam strategy.
- B2B: exam centres, schools and companies that need staff certified at a level.

## 5. What to measure

| Area | Metric |
|---|---|
| Content | Errors per 100 lines found in native review (aim: falling unit by unit); learner reports per 1,000 lessons |
| AI | Eval pass rates per release; cost per active learner per day; p95 turn latency |
| Learning | Lessons and checkpoints completed per week; speaking minutes; predicted DELE band versus real results (ask learners who sat the exam) |
| Business | Trial-to-paid conversion, D30 retention, refund rate, cost of AI as a share of revenue |

## 6. Decisions for you

1. **Commit to the exam strategy?** DELE A2 first means Spanish content moves to the top, and French waits for the TCF track.
2. **Who are the native reviewers,** and what do they cost? The trust promise depends on them. One Spanish and one French reviewer, part-time, is the minimum.
3. **Pricing:** keep $9.99/$59.99 and add an exam pass, or price higher for the exam track?
4. **Licences:** ask UCLouvain about FLELex and ELELex for commercial use, or stay with CC BY-SA frequency lists.
5. **The free tier:** with AI talk free everywhere, should the checkpoint and some free talk be free, with premium selling the exam tools and depth?

## Sources

Main sources, beyond those linked above:
- Duolingo: [148 courses](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-148-new-language-courses), [Lily and Video Call](https://blog.duolingo.com/ai-and-video-call/), [2025 language report](https://blog.duolingo.com/2025-duolingo-language-report)
- Speak: [GPT-Live-1 evaluation](https://www.speak.com/blog/live-tutor-lessons-powered-by-openais-gpt-live-1)
- Praktika: [OpenAI case study](https://openai.com/index/praktika/)
- Research: [Token Miss Rate](https://arxiv.org/abs/2506.04072), [CEFR-controlled generation](https://arxiv.org/pdf/2406.03030), [grammar-constrained dialogue](https://arxiv.org/html/2502.07544), [persona consistency](https://papers.nips.cc/paper_files/paper/2025/hash/4c91443877f8388d8190c938ac5a4d4d-Abstract-Conference.html), [MRBench](https://arxiv.org/html/2412.09416v2)
- Word lists: [CEFRLex](https://cental.uclouvain.be/cefrlex/download/)
- Exams: [DELE A2 guide](https://examenes.cervantes.es/sites/default/files/DELE_A2_v2020_Guia_de_examen.pdf), [DELF A1](https://france-education-international.fr/en/diplome/delf-tout-public/niveau-a1), [FEI 2025](https://rapportactivite2025.france-education-international.fr/2025)
- Prices and tech: [Google AI pricing](https://aistudio.google.com/docs/pricing), [Azure pronunciation assessment](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-pronunciation-assessment), [RevenueCat education 2026](https://www.revenuecat.com/state-of-subscription-apps-2026-education), [Anthropic on agents](https://www.anthropic.com/research/building-effective-agents)
- Market **[secondary]**: [Grand View Research](https://www.grandviewresearch.com/industry-analysis/online-language-learning-market-report), [Praktika UGC playbook](https://ugcpulse.app/blog/praktika-50m-arr-ugc-playbook), [startup funding](https://en.jmdedu.com/Article/1207), [PWA on iOS](https://firt.dev/notes/pwa-ios)
