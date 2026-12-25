/*
 * Trophies. No points, no ranks: each trophy is something the learner did,
 * worked out from the progress already saved. Only the day a trophy was first
 * earned is stored (`earned` in progressStore), so a trophy is never lost,
 * even after a course is reset. Pure: no storage, no clock.
 */

export type Group = "brave" | "ability" | "going" | "explorer";
/** The badge frame: one shape per group. */
export type Frame = "round" | "shield" | "leaf" | "star";

export const GROUPS: { id: Group; title: string; note: string; frame: Frame }[] = [
  { id: "brave", title: "Brave firsts", note: "The first time you try something out loud.", frame: "round" },
  { id: "ability", title: "Real ability", note: "Things you can really do now.", frame: "shield" },
  { id: "going", title: "Keeping going", note: "Coming back, again and again. Missed days never take these away.", frame: "leaf" },
  { id: "explorer", title: "Explorer", note: "Trying something new.", frame: "star" },
];

export type TrophyId =
  | "first-words" | "first-talk" | "long-turn" | "no-net"
  | "clear-voice" | "stuck" | "sound-sharp" | "good-ear" | "milestones"
  | "days" | "steady" | "new-tongue";

export type Trophy = {
  id: TrophyId;
  group: Group;
  name: string;
  /** What you did, in a plain sentence (the "how to earn" line while locked). */
  rule: string;
  /** What the number counts, for the progress line ("turns"). */
  unit: string;
  /** Where each tier starts. One number means a single trophy with no tiers. */
  tiers: number[];
  /** The mascot picture inside the frame (public/cast/<art>.webp). */
  art: string;
};

export const TROPHIES: Trophy[] = [
  { id: "first-words", group: "brave", name: "First words", rule: "Say one answer out loud and get a result.", unit: "answer", tiers: [1], art: "momo-talk" },
  { id: "first-talk", group: "brave", name: "First free talk", rule: "Finish one free talk.", unit: "free talk", tiers: [1], art: "maya-talk" },
  { id: "long-turn", group: "brave", name: "Long talk", rule: "Say many turns in one free talk.", unit: "turns", tiers: [8, 15, 25], art: "pip-talk" },
  { id: "no-net", group: "brave", name: "Without a net", rule: "Pass a checkpoint in challenge mode.", unit: "checkpoint", tiers: [1], art: "sunny-jump" },
  { id: "clear-voice", group: "ability", name: "Clear voice", rule: "Score 80 or more on speaking results.", unit: "results", tiers: [3, 10, 25], art: "momo-cheer" },
  { id: "stuck", group: "ability", name: "Phrases that stuck", rule: "Keep phrases in your head for 3 weeks or more.", unit: "phrases", tiers: [10, 50, 150], art: "momo-cards" },
  { id: "sound-sharp", group: "ability", name: "Sound sharp", rule: "Pass a sound check with 80 or more.", unit: "sound checks", tiers: [1, 5, 15], art: "maya-listen" },
  { id: "good-ear", group: "ability", name: "Good ear", rule: "Understand a story (67 or more on its questions).", unit: "stories", tiers: [1, 5, 15], art: "pip-listen" },
  { id: "milestones", group: "ability", name: "Course milestones", rule: "Pass unit checkpoints.", unit: "checkpoints", tiers: [5, 12, 25], art: "sunny-progress" },
  { id: "days", group: "going", name: "Days practiced", rule: "Practice on different days. They do not have to be in a row.", unit: "days", tiers: [7, 30, 100], art: "sunny-happy" },
  { id: "steady", group: "going", name: "Steady streak", rule: "Practice several days in a row. Rest days and freezes count.", unit: "days in a row", tiers: [7, 30, 100], art: "momo-ready" },
  { id: "new-tongue", group: "explorer", name: "New tongue", rule: "Start a second language.", unit: "languages", tiers: [2], art: "maya-happy" },
];

export const TIER_NAMES = ["", "Bronze", "Silver", "Gold"] as const;

/** What the trophies are worked out from. Course data is already gathered across every course. */
export type Inputs = {
  days: Record<string, number>;
  longest: number;
  /** One per course. */
  courses: { unitsDone: number[]; lessonsDone: Record<number, number>; speaking: number[]; cards: { stage: number }[] }[];
  attempts: { mode: string; score: number }[];
  sessions: { turns: number }[];
  stories: { best: number }[];
  soundScores: number[];
};

/** The number each trophy counts. */
export function valuesOf(i: Inputs): Record<TrophyId, number> {
  const speaking = i.courses.flatMap((c) => c.speaking);
  const started = i.courses.filter((c) => c.unitsDone.length > 0 || Object.values(c.lessonsDone).some((n) => n > 0)).length;
  return {
    "first-words": speaking.length > 0 ? 1 : 0,
    "first-talk": i.sessions.length > 0 ? 1 : 0,
    "long-turn": Math.max(0, ...i.sessions.map((s) => s.turns)),
    "no-net": i.attempts.some((a) => a.mode === "challenge" && a.score >= 60) ? 1 : 0,
    "clear-voice": speaking.filter((v) => v >= 80).length,
    stuck: i.courses.reduce((n, c) => n + c.cards.filter((k) => k.stage >= 3).length, 0),
    "sound-sharp": i.soundScores.filter((v) => v >= 80).length,
    "good-ear": i.stories.filter((s) => s.best >= 67).length,
    milestones: i.courses.reduce((n, c) => n + c.unitsDone.length, 0),
    days: Object.values(i.days).filter((m) => m > 0).length,
    steady: i.longest,
    "new-tongue": started,
  };
}

export const tierOf = (t: Trophy, value: number) => t.tiers.filter((n) => value >= n).length;
/** The record key for a trophy's tier: the id for the first, "id:2" and "id:3" after. */
export const earnedKey = (id: TrophyId, tier: number) => (tier <= 1 ? id : `${id}:${tier}`);

export type Result = {
  trophy: Trophy;
  value: number;
  /** 0 = locked. Never lower than a tier already in the earned record. */
  tier: number;
  maxTier: number;
  /** The number that unlocks the next tier, or null when there is none. */
  next: number | null;
  /** The day the current tier was first earned. */
  earnedOn: string | null;
};

export function computeTrophies(i: Inputs, earned: Record<string, string> = {}): Result[] {
  const values = valuesOf(i);
  return TROPHIES.map((trophy) => {
    const value = values[trophy.id];
    let tier = tierOf(trophy, value);
    for (let k = tier + 1; k <= trophy.tiers.length; k++) if (earned[earnedKey(trophy.id, k)]) tier = k;
    return { trophy, value, tier, maxTier: trophy.tiers.length, next: tier < trophy.tiers.length ? trophy.tiers[tier] : null, earnedOn: tier > 0 ? earned[earnedKey(trophy.id, tier)] ?? null : null };
  });
}

/** Tiers reached now that the record doesn't have yet (key -> today). Empty when nothing is new. */
export function newlyEarned(results: Result[], earned: Record<string, string>, today: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const r of results) for (let k = 1; k <= tierOf(r.trophy, r.value); k++) {
    const key = earnedKey(r.trophy.id, k);
    if (!earned[key]) out[key] = today;
  }
  return out;
}

/** The line under a trophy: how to earn it, or how far along you are. */
export function howToEarn(r: Result): string {
  const { trophy: t, value, next } = r;
  if (t.tiers.length === 1) return t.rule;
  const goal = next ?? t.tiers[t.tiers.length - 1];
  const steps = t.tiers.join(", ");
  return r.tier >= r.maxTier ? `${t.rule} Gold at ${goal}.` : `${t.rule} Bronze, silver and gold at ${steps}. You have ${Math.min(value, goal)} of ${goal} for the next one.`;
}

/** Plain text for the badge: name, tier and state, for screen readers. */
export function badgeLabel(r: Result): string {
  const { trophy: t } = r;
  if (r.tier === 0) return `${t.name}, locked. ${howToEarn(r)}`;
  const tier = t.tiers.length > 1 ? `, ${TIER_NAMES[r.tier].toLowerCase()}` : "";
  return `${t.name}${tier}, earned${r.earnedOn ? ` ${r.earnedOn}` : ""}`;
}
