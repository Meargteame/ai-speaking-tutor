import type { IconName } from "@/components/ui/Icon";
import type { ScenarioKey } from "@/lib/mock/types";
import type { BuddyKind, BuddyMood, BuddyProp } from "./Buddy";

/** Pastel card grounds (literal classes so Tailwind can see them). */
export const pastel = {
  lilac: "bg-[linear-gradient(150deg,var(--color-pastel-lilac),var(--color-pastel-lilac-2))]",
  butter: "bg-[linear-gradient(150deg,var(--color-pastel-butter),var(--color-pastel-butter-2))]",
  peach: "bg-[linear-gradient(150deg,var(--color-pastel-peach),var(--color-pastel-peach-2))]",
  mint: "bg-[linear-gradient(150deg,var(--color-pastel-mint),var(--color-pastel-mint-2))]",
} as const;

/** Which friend hosts each scenario, what they hold, and the card's ground. */
export const scenarioArt: Record<
  ScenarioKey,
  { kind: BuddyKind; prop: BuddyProp; mood: BuddyMood; ground: keyof typeof pastel; icon: IconName }
> = {
  jobInterview: { kind: "maya", prop: "bowtie", mood: "smile", ground: "lilac", icon: "briefcase" },
  teamMeeting: { kind: "sunny", prop: "bubble", mood: "talk", ground: "butter", icon: "chat" },
  cafe: { kind: "momo", prop: "coffee", mood: "grin", ground: "peach", icon: "coffee" },
  smallTalk: { kind: "pip", prop: "heart", mood: "talk", ground: "mint", icon: "chat" },
  airport: { kind: "sunny", prop: "suitcase", mood: "wow", ground: "lilac", icon: "plane" },
  hotel: { kind: "momo", prop: "key", mood: "smile", ground: "butter", icon: "home" },
};
