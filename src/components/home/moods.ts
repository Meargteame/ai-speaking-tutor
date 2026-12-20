import type { BuddyKind } from "@/components/buddy/Buddy";
import type { CastMood } from "@/components/buddy/Cast";
import type { Dictionary } from "@/lib/i18n";

export type Mood = "nervous" | "okay" | "ready" | "excited";
export type Speed = "slow" | "normal" | "fast";

/** The check-in: each feeling is a friend, and it sets the tutor's speed. */
export const moods: { id: Mood; kind: BuddyKind; face: CastMood; speed: Speed }[] = [
  { id: "nervous", kind: "momo", face: "sad", speed: "slow" },
  { id: "okay", kind: "sunny", face: "listen", speed: "slow" },
  { id: "ready", kind: "pip", face: "happy", speed: "normal" },
  { id: "excited", kind: "maya", face: "cheer", speed: "fast" },
];

export const moodText = (t: Dictionary, mood: Mood) =>
  ({
    nervous: { label: t.home.moodNervous, effect: t.home.effectNervous },
    okay: { label: t.home.moodOkay, effect: t.home.effectOkay },
    ready: { label: t.home.moodReady, effect: t.home.effectReady },
    excited: { label: t.home.moodExcited, effect: t.home.effectExcited },
  })[mood];

export const speedLabel = (t: Dictionary, speed: Speed) =>
  ({ slow: t.conversation.speedSlow, normal: t.conversation.speedNormal, fast: t.conversation.speedFast })[speed];

export const speedOf = (mood: Mood) => moods.find((m) => m.id === mood)?.speed ?? "slow";
