"use client";

import { useId } from "react";
import { useActiveCourse } from "@/lib/courseStore";

/** Words said in a row. A pair is a common mistake and what to say instead. */
type Part = string | [wrong: string, right: string];

const spoken: Record<"es" | "fr", Part[]> = {
  es: ["hola, me llamo Ana · yo ", ["soy", "estoy"], " muy bien · ", ["soy", "tengo"], " veinte años · voy ", ["a el", "al"], " banco · me ", ["gusta", "gustan"], " los libros · ", ["la", "el"], " problema · "],
  fr: ["salut, je m’appelle Ana · je ", ["suis", "vais"], " très bien · ", ["je suis", "j’ai"], " vingt ans · je vais ", ["à le", "au"], " musée · je joue ", ["le", "au"], " foot · ", ["la", "le"], " problème · "],
};

/**
 * A winding line of speech with its corrections, drawn behind a header's words.
 * Decoration only, so it is hidden from screen readers.
 */
export function CorrectionLine() {
  const id = useId();
  const parts = spoken[useActiveCourse().meta.id === "fr" ? "fr" : "es"];
  return (
    <svg viewBox="0 0 1000 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 -z-10 size-full select-none">
      {/* Along the bottom, under the header's text, then up into a loop beside the picture. */}
      <path id={id} fill="none" d="M -20 150 C 90 205, 250 165, 380 176 S 600 190, 700 130 C 790 75, 790 12, 720 18 C 650 24, 650 120, 735 140 C 820 160, 900 70, 1030 30" />
      <text className="text-[14px] font-bold" fill="#ffffff" dominantBaseline="middle">
        <textPath href={`#${id}`}>
          {/* Said twice over, so the line is full to its end. */}
          {[...parts, ...parts].map((part, k) => typeof part === "string"
            ? <tspan key={k} fillOpacity={0.45}>{part}</tspan>
            : (
              <tspan key={k}>
                <tspan fill="#ffb26b" textDecoration="line-through">{part[0]}</tspan>
                <tspan fill="#9df5bd">{` ${part[1]}`}</tspan>
              </tspan>
            ))}
        </textPath>
      </text>
    </svg>
  );
}
