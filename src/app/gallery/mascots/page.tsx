import type { Metadata } from "next";
import { Buddy, type BuddyKind, type BuddyLook, type BuddyMood, type BuddyProp } from "@/components/buddy/Buddy";

export const metadata: Metadata = { title: "Mascot styles" };

const looks: { look: BuddyLook; n: number; name: string; note: string }[] = [
  { look: "clay", n: 4, name: "3D clay", note: "Soft modelled volume, rim light, glossy eyes, ENQOR colours." },
  { look: "duotone", n: 1, name: "Duotone line", note: "Soft tint + clean outline, like the ENQOR icons." },
  { look: "halftone", n: 2, name: "Flat + halftone", note: "Flat colour, halftone dots instead of gloss. (Recommended)" },
  { look: "tile", n: 3, name: "Tile badge", note: "Small line character inside a round category tile." },
];

const cast: { kind: BuddyKind; mood: BuddyMood; prop?: BuddyProp; pose?: "wave" | "cheer" }[] = [
  { kind: "maya", mood: "talk", prop: "bowtie", pose: "wave" },
  { kind: "pip", mood: "smile", prop: "heart" },
  { kind: "sunny", mood: "grin", pose: "cheer" },
  { kind: "momo", mood: "smile", prop: "coffee" },
];

/** Side-by-side comparison of the three ENQOR mascot styles, with the current glossy look for reference. */
export default function MascotStylesPage() {
  return (
    <main className="mx-auto max-w-page px-5 py-10 md:px-10">
      <h1 className="text-[32px] leading-[1.1] tracking-[-0.02em]">Mascot styles</h1>
      <p className="mt-2 text-ink-muted">Same characters in ENQOR colours. 3D clay first.</p>

      {looks.map((l) => (
        <section key={l.look} className="mt-8 rounded-card border border-line bg-surface">
          <div className="flex items-baseline gap-3 border-b border-line px-6 py-4">
            <span className="grid size-7 place-items-center rounded-full bg-primary-soft text-[13px] font-medium text-accent-ink">{l.n}</span>
            <h2 className="text-[18px] font-medium tracking-[-0.015em]">{l.name}</h2>
            <p className="text-[14px] text-ink-muted">{l.note}</p>
          </div>
          <div className="grid grid-cols-2 gap-6 p-6 md:grid-cols-4">
            {cast.map((c) => (
              <div key={c.kind} className="grid place-items-center rounded-[12px] bg-bg p-6">
                <Buddy kind={c.kind} mood={c.mood} prop={c.prop} pose={c.pose} look={l.look} className="w-full max-w-[180px]" />
                <span className="mt-2 text-[13px] text-ink-muted capitalize">{c.kind}</span>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-8 rounded-card border border-line bg-surface">
        <div className="border-b border-line px-6 py-4">
          <h2 className="text-[18px] font-medium">Current (for reference)</h2>
        </div>
        <div className="grid grid-cols-2 gap-6 p-6 md:grid-cols-4">
          {cast.map((c) => (
            <div key={c.kind} className="grid place-items-center rounded-[12px] bg-bg p-6">
              <Buddy kind={c.kind} mood={c.mood} prop={c.prop} pose={c.pose} className="w-full max-w-[180px]" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
