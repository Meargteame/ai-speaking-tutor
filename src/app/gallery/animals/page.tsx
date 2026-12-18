"use client";

import { useState } from "react";
import { CAT_MOODS, Critter, type CritterMood, type Species } from "@/components/buddy/critters";

const cast: { species: Species; name: string; role: string }[] = [
  { species: "cat", name: "Maya", role: "The tutor, a purple cat" },
  { species: "frog", name: "Pip", role: "A mint frog" },
  { species: "chick", name: "Sunny", role: "A yellow chick" },
  { species: "fox", name: "Momo", role: "An orange fox" },
];

const moods: CritterMood[] = [...CAT_MOODS, "talk", "listen", "calm"];

/** Animation sheet: every animal in every mood, in colour and in the flat 2D banner version. */
export default function AnimalsPage() {
  const [flat, setFlat] = useState(false);
  return (
    <main className="mx-auto max-w-page px-5 py-10 md:px-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-5xl font-extrabold">The cast, every animation</h1>
          <p className="mt-2 text-ink-muted">Four animals, {moods.length} moods each. Every tile loops.</p>
        </div>
        <button
          type="button"
          onClick={() => setFlat((f) => !f)}
          aria-pressed={flat}
          className="h-12 rounded-2xl border-2 border-line bg-surface px-5 font-display font-bold shadow-[0_3px_0_var(--color-line)] transition-[translate,box-shadow] hover:translate-y-[1.5px] hover:shadow-[0_1.5px_0_var(--color-line)] active:translate-y-[3px] active:shadow-none"
        >
          {flat ? "Show colour version" : "Show flat 2D banner version"}
        </button>
      </div>

      {cast.map(({ species, name, role }) => (
        <section key={species} className="mt-12" aria-labelledby={`h-${species}`}>
          <h2 id={`h-${species}`} className="font-display text-3xl font-bold">
            {name} <span className="text-lg font-normal text-ink-muted">· {role}</span>
          </h2>
          <ul className="mt-4 grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))" }}>
            {moods.map((mood) => (
              <li key={mood} className={flat ? "rounded-card bg-primary p-3 text-on-primary" : "rounded-card bg-surface p-3 shadow-sm"}>
                <svg viewBox="0 0 200 200" aria-hidden="true" className="block w-full overflow-visible">
                  <Critter species={species} mood={mood} flat={flat} />
                </svg>
                <p className="mt-1 text-center font-bold capitalize">{mood}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
