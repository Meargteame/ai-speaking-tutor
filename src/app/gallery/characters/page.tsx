import type { Metadata } from "next";
import { Buddy, type BuddyKind, type BuddyMood, type BuddyProp } from "@/components/buddy/Buddy";

export const metadata: Metadata = { title: "Characters" };

const kinds: BuddyKind[] = ["maya", "pip", "sunny", "momo"];
const moods: BuddyMood[] = ["smile", "talk", "grin", "wow", "think", "calm", "worried", "listen"];
const props: { kind: BuddyKind; prop: BuddyProp }[] = [
  { kind: "maya", prop: "bowtie" },
  { kind: "momo", prop: "coffee" },
  { kind: "sunny", prop: "suitcase" },
  { kind: "pip", prop: "bubble" },
  { kind: "maya", prop: "medal" },
  { kind: "maya", prop: "crown" },
  { kind: "momo", prop: "heart" },
  { kind: "momo", prop: "key" },
];

/** Character sheet: the Buddy family, every mood and prop. */
export default function CharactersPage() {
  return (
    <main className="mx-auto max-w-page px-5 py-10 md:px-10">
      <h1 className="font-display text-5xl font-extrabold">The Buddy family</h1>
      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
        {kinds.map((kind) => (
          <figure key={kind} className="rounded-card bg-surface p-6 shadow-md">
            <Buddy kind={kind} pose={kind === "maya" ? "wave" : "rest"} className="w-full animate-float" />
            <figcaption className="mt-2 text-center font-display text-2xl font-bold capitalize">{kind}</figcaption>
          </figure>
        ))}
      </div>
      <h2 className="mt-12 font-display text-3xl font-bold">Moods</h2>
      <div className="mt-4 grid grid-cols-4 gap-4 md:grid-cols-7">
        {moods.map((mood, i) => (
          <figure key={mood} className="rounded-card bg-surface p-3">
            <Buddy kind={kinds[i % 4]} mood={mood} fx={mood === "think" ? "think" : mood === "wow" ? "listen" : undefined} className="w-full" />
            <figcaption className="text-center font-bold">{mood}</figcaption>
          </figure>
        ))}
      </div>
      <h2 className="mt-12 font-display text-3xl font-bold">Props</h2>
      <div className="mt-4 grid grid-cols-4 gap-4 md:grid-cols-8">
        {props.map(({ kind, prop }) => (
          <figure key={prop} className="rounded-card bg-surface p-3">
            <Buddy kind={kind} prop={prop} pose={prop === "medal" ? "cheer" : "rest"} mood={prop === "medal" ? "grin" : "smile"} fx={prop === "medal" ? "sparkle" : undefined} className="w-full" />
            <figcaption className="text-center font-bold">{prop}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
