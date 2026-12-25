# Achievements page: design brief

Status: research and proposal, 25 Dec 2026. No code changed. Plain language, for the owner and a designer.

## 1. The short answer

Do not copy the "streak card + points rank + 18 shiny trophies" screen. It rewards time in the app. Our learners are adults who are often nervous about speaking, and what we want to reward is **speaking courage and real ability**. So our page is:

1. **Your voice, not your points.** No points, no ranks, no leaderboard. Instead a "can-do" ladder (what you can now say, per course) plus trophies for brave and real things.
2. **A kind streak** (we already built most of it) shown as a calm week strip, never as a threat.
3. **Trophies that can never be lost**, that grow only, and that are tied to evidence (a score, a recording, a finished story), not to taps.
4. **Our own mascots as the art**, not generic 3D medals.
5. **Quiet by default**: nothing to hide behind a toggle that we should not already hide, and no streak-guilt notifications.

## 2. What the research says (and how reliable it is)

Most findings on streaks come from blogs and case studies, not peer review. Duolingo has published no peer-reviewed streak research. I mark confidence below.

| Finding | Source | Confidence | What we do with it |
|---|---|---|---|
| Streaks work because of loss aversion, but the freeze is the best-supported part; being able to repair a broken streak softens the damage. | [Datafield case study](https://datafield.dev/algorithmic-addiction/part-03/chapter-16/case-study-01.html), [Shahzeb psychology audit](https://www.shahzebspeaks.com/brand-psychology-audits/duolingo-psychology-audit-the-owl-the-streak-and-the-price-of-guilt/), [BatLab](https://batlab.substack.com/p/the-billion-dollar-feature-how-duolingo) | Medium (second-hand; numbers conflict: 5% fewer deletions vs 21% less churn) | Keep freezes. Add a gentle "come back" repair, never a paid one. |
| Streak freezes: Duolingo reports freezes raise return visits and cut deletions caused by broken streaks. | [BP Studio](https://global.bestpartner.bp-studio.com/blog/how-duolingos-streak-freeze-cut-app-deletions-by-5-a-retenti-a28a0c54) | Low to medium | Same. |
| Streaks can make people do the easiest possible lesson at midnight, and cause "streak grief" at long lengths. | [Nerdsip](https://nerdsip.com/blog/gamification-gone-wrong-when-streaks-become-the-point), [Datafield](https://datafield.dev/algorithmic-addiction/part-03/chapter-16/case-study-01.html) | Low to medium | Do not make the streak the hero. Count a day only for real practice (we already do: any practice adds minutes). Offer a "hide streak" switch (exists). |
| Expected, tangible rewards for an activity can undermine interest in it (overjustification; Deci, Koestner and Ryan meta-analysis of 128 studies). Unexpected rewards and informational feedback do not. | [aitutors.me summary](https://aitutors.me/blog/step-size/gamification-overjustification-effect), [Trophy](https://trophy.so/blog/how-to-gamify-study-revision-app) | High for the principle (classic psychology); the blog summaries are second-hand | Make trophies informational ("your accuracy rose") and often a surprise, not a promised prize for X taps. |
| Gamification has a small positive effect on intrinsic motivation (g about 0.26), stronger on autonomy and relatedness. Shallow "badges, points, leaderboards" fail. Fixes: require real study, let users personalise, remind them why they learn. | [aitutors.me](https://aitutors.me/blog/step-size/gamification-overjustification-effect), [arXiv: negative effects of gamification in education software](https://arxiv.org/pdf/2305.08346), [arXiv: gamification misuse in a language app](https://arxiv.org/pdf/2203.16175) | Medium | Matches our approach: evidence-based trophies, user control, show their own goal. |
| In one correlation study, points and Friends Quest mattered more to enjoyment than badges and leaderboards; friends give relatedness. | [SCITEPRESS 2025](https://www.scitepress.org/Papers/2025/140031/140031.pdf), [Oulu thesis on Duolingo and Self-Determination Theory](https://oulurepo.oulu.fi/bitstream/handle/10024/54117/nbnfioulu-202502121605.pdf?sequence=1&isAllowed=y) | Low to medium (small correlation study) | Friends already exist (src/lib friends API). A shared weekly goal beats a ranking. |
| Leagues motivate people near the top and demoralise those at the bottom; some Duolingo users find demotion stressful and want to switch it off. Reminders split opinion evenly. | [Oulu thesis](https://oulurepo.oulu.fi/bitstream/handle/10024/54117/nbnfioulu-202502121605.pdf?sequence=1&isAllowed=y), [Deconstructor of Fun](https://duolingo.deconstructoroffun.com/mechanics/leagues) | Medium | No leagues, no demotion. |
| AI conversation practice lowers speaking anxiety (a 16-week study of 72 adults; Nature-family mixed-methods study). It can raise anxiety if learners feel overwhelmed. Some sources are vendor blogs. | [Humanities & Social Sciences Communications](https://www.nature.com/articles/s41599-025-05550-z), [Talkio (vendor)](https://www.talkio.ai/blog/the-science-is-in-ai-conversation-partners-actually-reduce-speaking-anxiety-here-is-what-the-research-says), [arXiv: embodied agents](https://arxiv.org/pdf/2607.21887) | Medium (peer-reviewed core; small samples) | Reward the first brave attempts. Celebrate courage as an event, then ability. Never reward only perfect scores. |
| Apple Fitness: one glanceable visual (rings) carries the system; awards are cumulative (not only consecutive), dense early, sparse late, extendable at the top; art is dimensional and metallic; goals adapt to the person. | [SaaS Designer](https://saasdesigner.com/saas-gamification/apple-fitness/), [Trophy](https://trophy.so/blog/badges-feature-gamification-examples), [xolace issue #678 (design comparison)](https://github.com/xolace-official/xolace/issues/678) | Medium | Cumulative trophies; early ones come quickly, later ones are rare. Our daily goal is already a personal minute goal. |
| Headspace lets you hide the streak and puts it at the centre of the app, with art that grows; Finch shows a repair hammer, never an X. Wellness users rate guilt notifications and leaderboards worst. | [xolace issue #678](https://github.com/xolace-official/xolace/issues/678) | Low (a project issue summarising other apps) | Never show a red X or "you lost" screen. A missed day is a blank, not a failure. |
| GitHub and similar: history on a profile only grows; a streak that resets feels worse than a total that keeps rising. | [xolace issue #678](https://github.com/xolace-official/xolace/issues/678) | Low | Lead with "total days practised" next to the streak, so a break never zeroes the number the learner sees first. |
| Duolingo Streak Society: tiers at 7, 30, 100, 365 with bonus freezes as reward; Friend Streaks reportedly lift daily completion by 22% (Duolingo figure via a blog). | [Ludaxis](https://www.ludaxis.io/blog/gamification-in-apps-duolingo-case-study-2026), [Deconstructor of Fun](https://duolingo.deconstructoroffun.com/mechanics/streaks) | Low to medium | Streak milestones can give a freeze (we already do at every 7). |
| Speak and Babbel Speak market speaking confidence; busuu leans on CEFR levels and certificates rather than playful badges. No public badge detail found for Speak. | [Babbel Speak press](https://uk.babbel.com/press/en-gb/releases/babbel-speak), [Praktika roundup](https://praktika.ai/blog/best-language-learning-apps) | Low | Our differentiator: CEFR-style "can-do" statements plus evidence of speaking. |

Not found: reliable research on notification fatigue and uninstalls, and on badge accessibility. I rely on standard WCAG practice for the latter (contrast 3:1 for graphics, text alternatives, never colour alone) and on the user-research split above for notifications: keep them few, always user-controlled.

## 3. What data we already have (no new tracking)

| Data | Where | Good for |
|---|---|---|
| Days practised with minutes, current streak, longest streak, freezes, rest day, pause, show-streak switch | `Saved` in src/lib/progressStore.ts (`days`, `streak`, `longest`, `freezes`, `restDay`, `paused`, `showStreak`). Streak and minutes are the learner's, shared across courses. | Streak card, total days, "back after a break", minutes spoken |
| Lessons done, units done (= checkpoints passed), per course | `lessonsDone`, `unitsDone`; `lessonsFinished()` | Course milestones, CEFR-style level (src/lib/level.ts) |
| Speaking scores 0-100 (last 30, per course) | `speaking` | "First good answer", improvement |
| Review cards with stage (1-5 = 3 days to 6 months) and misses | `cards` | "Phrases that stuck" (stage 3+ = 3 weeks or more), "turned a miss into a win" |
| Checkpoint attempts: score, mode (guided/challenge), hints, fixes, turns, minutes, date | src/lib/checkpointStore.ts | Challenge-mode pass, no-hint pass, retake improvement |
| Free-talk sessions: turns, minutes, goals met/total, fixes the AI flagged, date | src/lib/talkStore.ts | Conversation trophies, "first free talk", "ten turns" |
| Story results: tries, best quiz %, read-aloud best | src/lib/storyStore.ts | Story and listening trophies |
| Sound clinic: per-word tries/right, ear checks, drills passed (80+), sessions | src/lib/soundStore.ts | Pronunciation trophies |
| Learner model: six skills, strengths, trends, weak spots | src/lib/engine/learner.ts (`buildLearnerModel`) | "Skill reached 80", "trend up" |
| Friends and friend streaks | src/app/api/friends/route.ts, FriendsScreen.tsx | Shared goal, no ranking |
| Account sync | every store syncs via learnerSync / learnerAreas (areas: sounds, stories, translations, talk, checkpoints, progress, memory, course) | Trophies can be computed from synced data on any device |

Two catches found while reading: (a) `lessonsOn` and `checkpointsOn` are overwritten with only today's count when a lesson/checkpoint finishes (completeLesson, passCheckpoint), so there is no per-day history of lessons; fix before relying on it. (b) `days` is minutes only, with no record of what kind of practice it was.

**Needs new tracking (all small):**
- A tiny `earned` record: `{ trophyId: firstEarnedDate }`, per learner, synced. Needed so trophies never disappear when the learner resets one course or the data shifts. This is the one real new store.
- First time the microphone is used and first time a recording is played back (HearYourself exists but nothing is saved).
- Counts of "tried again after a miss" in a lesson (nice, optional).
- Number of distinct courses practised (derivable from the per-course parts, but cheap to store).
- Lesson counts per day (see catch a).

**Principle: compute trophies from the stores, then only store the earned date.** No new events, no server, no AI calls.

**Where it lives:** a new route `/achievements` under src/app/(screens)/achievements, built with `AppPage`/`PageTitle`/`panel` from src/components/learn/ui.tsx. Do not add a fifth top-nav tab (nav has Learn, Review, Translate, Progress; phone tab bar is crowded). Instead make it a section reached from Progress ("My trophies", with the latest earned) and from Profile. The Progress screen already shows week and longest streak; the page should extend, not duplicate it.

**Design tokens to reuse:** the panel style is a 2px line border, 24px radius and a hard offset shadow (`panel` in ui.tsx); colours are CSS variables (primary, accent, success, warning, and the pastel peach/mint/butter/lilac pairs in globals.css); fonts: display for headings. Use the pastel pairs as tier colours, so the page matches the app.

## 4. The page, top to bottom

1. **Header banner** (use `Banner` with the Momo trophy image, `/cast/momo-trophy.webp`): "Your speaking so far". One sentence summarising evidence, e.g. "You have spoken for 214 minutes and kept 63 phrases for 3 weeks or longer."
2. **Streak strip** (compact, hideable): the 7-day dots (data exists: `useCourse().days`), "current streak", "total days practised", "longest". A rest day shows as a leaf, a freeze-covered day as a snowflake, a missed day as an empty dot (never red). The `showStreak` switch hides it and the page still works.
3. **"What you can do now"** (the course ladder): per course, the checkpoints passed shown as can-do sentences ("I can order food and ask the price"). This replaces the points rank. Data: `unitsDone`, `levelOf`. Progress to the next one is a bar of lessons left in the current unit.
4. **Trophy shelf**, grouped as "Brave firsts", "Real ability", "Keeping going", "Explorer". Locked ones show a silhouette and the rule in words, never a mystery. Tap for details: the rule, the date earned, and a "practise this" button for locked ones.
5. **This week's goal** (not a challenge race): one personal goal chosen from today's data (e.g. "Speak in 2 free talks this week"), shared optionally with a friend. It resets quietly; missing it records nothing.
6. **Share** a trophy card (ShareCard.tsx exists).

## 5. Points and ranks: decision

**No points, no ranks, no leagues.** Reasons: (1) overjustification evidence, strongest for expected tangible rewards; (2) points reward quantity (taps, minutes), the opposite of our "real ability" aim; (3) rankings hurt the bottom half, and our audience is anxious; (4) a "rank" invites cheating by easy repetition; (5) the CEFR-like can-do ladder already gives a truthful sense of progress. If the owner insists on a number, show **"phrases kept (3 weeks+)"**: it is honest, comes from `cards`, and cannot be inflated by tapping.

## 6. Trophies (22)

Tiers: **Bronze / Silver / Gold** where there is a ladder; single trophies are marked "one". Ladders are cumulative, dense early, sparse late, and extendable (Apple style). Dates earned are stored once and kept.

| # | Name | Rule | Data | Tier |
|---|---|---|---|---|
| **Brave firsts** | | | | |
| 1 | First words | Say one answer aloud and get a result | `speaking` has 1 entry | one |
| 2 | I heard myself | Play back your own recording | NEW: playback flag | one |
| 3 | Said it anyway | Finish a lesson after missing a phrase and get it right on the retry | lesson missed list, then review ok (derive from `cards` misses>=1 and stage>=2) | one |
| 4 | First free talk | Finish one free-talk session | `talkStore` 1 session | one |
| 5 | Long turn | Say 8 or more turns in one free talk | Session.turns | Bronze 8, Silver 15, Gold 25 |
| 6 | Without a net | Pass a checkpoint in challenge mode | Attempt mode=challenge, score>=60 | one |
| 7 | Tried again | Retake a checkpoint and beat your last score | checkpoints list order | one |
| **Real ability** | | | | |
| 8 | Clear voice | Score 80+ on three speaking results | `speaking` | Bronze 3, Silver 10, Gold 25 results at 80+ |
| 9 | No hints needed | Pass a checkpoint with 0 hints and 0 fixes | Attempt | one |
| 10 | Phrases that stuck | Phrases reaching 3 weeks or more | `cards` stage>=3 | Bronze 10, Silver 50, Gold 150 |
| 11 | Back from a mistake | Fix a phrase that was forgotten at 2 months or more (resume set, then right) | `cards` resume | one |
| 12 | Sound sharp | Pass a sound-clinic drill at 80+ | `soundStore.passed` | Bronze 1, Silver 5, Gold 15 |
| 13 | Good ear | Understand a story (quiz 67+) | `storyStore` | Bronze 1, Silver 5, Gold 15 |
| 14 | Read it out loud | Read a story aloud, 80+ | `readAloud` | Bronze 1, Silver 5, Gold 15 |
| 15 | Fixed for good | A correction from free talk ("try instead") you never needed again after 3 talks | talk fixes | one |
| 16 | Course milestones | Pass 5, 12, 25 unit checkpoints | `unitsDone` | Bronze 5, Silver 12, Gold 25 |
| **Keeping going** | | | | |
| 17 | Back again | Practise after a gap of 7+ days (never shown as failure; a welcome) | `days` | one |
| 18 | Days practised | Total days, not consecutive | `days` | Bronze 7, Silver 30, Gold 100 (then 365) |
| 19 | Steady week | Practise 7 days in a row, with freezes and rest day counting | `streak` | Bronze 7, Silver 30, Gold 100 |
| 20 | Small and often | Reach your daily goal on 10 days | `days` vs `dailyGoal` | Bronze 10, Silver 30, Gold 100 |
| **Explorer** | | | | |
| 21 | New tongue | Start a second course | per-course `lessonsDone` | one |
| 22 | All the ways | In one week do a lesson, a review, a story, a sound drill and a free talk | days + stores (this week's dates) | one |

Name the trophy by what the learner did, not by "Level 3 Badge". Every trophy page text states the rule and one tip. Rules 3, 11 and 15 especially reward recovering from errors, which is the thing nervous speakers fear most. Sensitive point: free-talk and checkpoint trophies need the AI to have run; the scripted version (`ai: false`) still counts for firsts but not for "fixes" trophies.

## 7. Streak design (kind rules)

We already have most of this in progressStore.ts: up to 2 freezes, one earned per 7 days, a weekly rest day, a pause, and a hide switch. Keep and extend:

- **Missed day rule:** a missed day is absorbed in this order: rest day, then a freeze, then **a one-time "welcome back" repair**: the next 2 days of practice restore the streak to where it was (similar to Duolingo's June 2026 "revival", but free). Only after that does the streak restart, and the old number stays as "longest".
- A broken streak never shows red, an X, or "you lost". Text: "Welcome back. Your 12 days are kept in your total."
- Lead with **total days practised** and the **longest streak**, so zero is never the first number seen.
- Streak minimum: any real practice counts (a spoken answer or finished review), not just opening the app.
- Milestones (7, 30, 100) give a freeze, not a prize.
- Reminders: one optional daily reminder at a time the learner picks (src/lib/reminders.ts exists). No guilt copy, no "streak at risk" pushes, and none after two ignored in a row.
- Friends: shared weekly goal, no ranking; a friend sees only first name and streak (already so).

## 8. What to avoid

Leaderboards, leagues and demotion; points for taps or minutes; mystery locked trophies; red or sad states for missing; paid streak protection; trophies that expire or reset; streaks as the only visible number; confetti on every action (reserve for rare events); badges requiring perfect scores; auto-sharing; push notifications that mention loss; colour-only tier distinction (use shape and label too).

## 9. Artwork plan

We have a cast: Maya, Momo, Pip, Sunny, many poses in /cast (momo-trophy, sunny-cheer, momo-cheer exist), plus unit illustrations in /illustrations and gallery pages src/app/gallery/{mascots,animals,characters}.

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| A. Generic 3D metal medals | Familiar, Apple-like | Looks like a copy, ignores our mascots, costly to render | No |
| B. **Mascot-in-a-shape**: a shared badge frame per category (round, shield, star, leaf; four pastel colours) with the mascot or a unit illustration inside, tier shown as ring colour plus a small number/stars | Reuses assets we own, on-brand, quick, tiers readable without colour (pips) | Needs a designer for 4 frames and some new poses | **Choose** |
| C. Fully custom illustrated badge per trophy | Best look | 22+ pieces, slow, hard to extend | Later, for rare ones |

Plan: 4 frame shapes by category (Brave = round, Ability = shield, Keeping going = leaf or flame, Explorer = star), tiers as bronze/silver/gold ring plus 1-3 pips, locked = flat grey silhouette with the same shape (readable). Each badge has alt text with name, tier and state ("Clear voice, silver, earned 12 Dec" / "locked: score 80 or more on 3 speaking results"). Check 3:1 contrast for graphics and don't rely on colour. Use the same 2px outline and hard shadow style as the app.

## 10. MVP vs later

**MVP (about a sprint):** `/achievements` page; link from Progress and Profile; streak strip + total days; can-do ladder; 12 trophies computed from existing data (1, 4, 5, 6, 8, 10, 12, 13, 16, 18, 19, 21) with the `earned` record; mascot-in-frame art for 4 frames; tap-to-see detail; share card reuse; `lessonsOn` history fix.

**Next:** the rest of the 22; playback flag; "welcome back" repair; weekly personal goal; friend shared goal; "new trophy" toast after a session (once per session, never mid-exercise); admin view of trophy counts for the owner.

**Later:** custom art for rare trophies; per-language collections; certificate of a CEFR level that comes from our checkpoint evidence; yearly summary.

## 11. Risks

- **Data gaps:** `lessonsOn`/`checkpointsOn` overwrite bug; trophies relying on AI results are missing in scripted mode. Mitigation: fix, then rules fall back to scripted results.
- **Perverse incentives:** learners could farm easy review taps. Mitigation: tier thresholds on mastery (`stage>=3`), not on counts of taps.
- **Anxiety:** even a kind page can pressure. Mitigation: hide switch (exists), "no streak" mode that also hides the trophy count, no losing.
- **Trophies lost after reset:** `resetProgress` clears data. Mitigation: the `earned` record survives resets.
- **Multi-course confusion:** streak is global, the rest per course. Mitigation: label trophies by course where relevant.
- **Evidence quality:** much research here is blog-level; treat the numbers as directional and run our own check (compare return rates before and after launch).
- **Sync conflicts:** two devices earning the same trophy: keep the earliest date.
- **Art load:** webp mascots are 512px; lazy-load the shelf (22+ images) and keep each under about 30 KB.
