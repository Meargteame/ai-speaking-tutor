"use client";

import { useId } from "react";
import { cx } from "@/lib/cx";

/**
 * Chunky colour icons, drawn for this project: the object alone (no tile behind it) in one colour
 * family (main shade, a neighbouring accent hue, a white shine), with its lower part shaded darker. Decorative (aria-hidden); the card text carries meaning.
 */
export type ClayIconName =
  | "briefcase" | "chat" | "coffee" | "smalltalk" | "plane" | "key"
  | "mic" | "headphones" | "chart" | "speed" | "flame" | "check" | "target" | "book" | "profile" | "more" | "settings" | "install" | "logout";

/** base: the main shape; accent: a neighbouring hue for one part (same colour family, never an opposite); deep: the 3D ledge. */
type Tone = { light: string; base: string; deep: string; accent: string };
const tones: Record<string, Tone> = {
  blue: { light: "#A6CCFF", base: "#5A9BF5", deep: "#2F66C2", accent: "#8FD3FF" },   // blue → sky
  lilac: { light: "#B9A2FF", base: "#7B52F2", deep: "#5C37D1", accent: "#C79BFF" },  // violet → orchid
  orange: { light: "#FFB09B", base: "#FF7459", deep: "#C9452B", accent: "#FFC23D" }, // coral → amber (a flame's core)
  teal: { light: "#8FEBC9", base: "#38BF93", deep: "#22966F", accent: "#A6E36B" },   // mint → lime
  gold: { light: "#FFE890", base: "#FFBE2E", deep: "#C98206", accent: "#FF8A3D" },   // gold → orange
  pink: { light: "#FFA9C8", base: "#F0679A", deep: "#B93670", accent: "#FF9C84" },   // pink → peach
  green: { light: "#8FEBC9", base: "#38BF93", deep: "#22966F", accent: "#A6E36B" },  // mint → lime
};

export const clayTone: Record<ClayIconName, keyof typeof tones> = {
  briefcase: "blue", chat: "lilac", coffee: "orange", smalltalk: "teal", plane: "blue", key: "gold",
  mic: "pink", headphones: "blue", chart: "green", speed: "lilac", flame: "orange", check: "green",
  target: "gold", book: "green", profile: "pink", more: "lilac", settings: "blue", install: "teal", logout: "orange",
};

/** Main shapes in the icon's colour (currentColor), one part in its accent (A / AS), white details. viewBox 0 0 64 64. */
const A = { fill: "var(--clay-accent)" } as const;    // accent fill
const AS = { stroke: "var(--clay-accent)" } as const; // accent stroke
const SHINE = { fill: "none", stroke: "#fff", strokeWidth: 3, strokeLinecap: "round", opacity: 0.6 } as const;
const glyph: Record<ClayIconName, React.ReactNode> = {
  briefcase: (
    <>
      <path d="M25 22v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" style={AS} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="14" y="22" width="36" height="25" rx="6" fill="currentColor" />
      <path d="M19 27h6" {...SHINE} />
      <rect x="28" y="29" width="8" height="7" rx="2" style={A} />
    </>
  ),
  chat: (
    <>
      <path d="M14 22a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7H28l-8 7v-7a7 7 0 0 1-6-7Z" fill="currentColor" />
      {[24, 32, 40].map((x) => <circle key={x} cx={x} cy="28" r="3" style={A} />)}
      <path d="M19 19.5h5" {...SHINE} />
    </>
  ),
  coffee: (
    <>
      <path d="M26 12c-2 3 2 4 0 7M33 12c-2 3 2 4 0 7" fill="none" style={AS} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M15 25h28v10a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12Z" fill="currentColor" />
      <path d="M43 28h3a5 5 0 0 1 0 10h-4" fill="none" stroke="currentColor" strokeWidth="3.4" />
    </>
  ),
  smalltalk: (
    <>
      <path d="M12 20a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-9l-6 5v-5a6 6 0 0 1-7-6Z" fill="currentColor" />
      <path d="M52 32a6 6 0 0 0-6-6h-3v4a9 9 0 0 1-9 9h-4a6 6 0 0 0 6 5h6l6 5v-5a6 6 0 0 0 4-6Z" style={A} />
    </>
  ),
  plane: (
    <>
      <path d="M31 12c2 0 3 2 3 4v10l15 9v5l-15-5v9l5 4v4l-8-2-8 2v-4l5-4v-9l-15 5v-5l15-9V16c0-2 1-4 3-4Z" fill="currentColor" />
      <path d="M34 26l15 9v5l-15-5ZM28 26l-15 9v5l15-5Z" style={A} />
    </>
  ),
  key: (
    <>
      <path d="M31 33 46 48M40 42l4-4M44 46l4-4" fill="none" style={AS} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="24" cy="26" r="10" fill="currentColor" />
      <circle cx="24" cy="26" r="4" fill="#fff" opacity="0.6" />
    </>
  ),
  mic: (
    <>
      <path d="M17 31a15 15 0 0 0 30 0M32 46v6M25 53h14" fill="none" style={AS} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="24" y="11" width="16" height="27" rx="8" fill="currentColor" />
      <path d="M28.5 16v7" {...SHINE} />
    </>
  ),
  headphones: (
    <>
      <path d="M15 37v-5a17 17 0 0 1 34 0v5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <rect x="11" y="33" width="11" height="16" rx="5" style={A} />
      <rect x="42" y="33" width="11" height="16" rx="5" style={A} />
    </>
  ),
  chart: (
    <>
      <rect x="14" y="34" width="9" height="15" rx="3" fill="currentColor" />
      <rect x="27.5" y="25" width="9" height="24" rx="3" fill="currentColor" />
      <rect x="41" y="15" width="9" height="34" rx="3" style={A} />
    </>
  ),
  speed: (
    <>
      <path d="M13 42a19 19 0 1 1 38 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 42 41 29" style={AS} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="32" cy="42" r="4.5" style={A} />
    </>
  ),
  flame: (
    <>
      <path d="M33 10c1 8 13 12 13 25a14 14 0 0 1-28 0c0-7 4-10 6-14 1 4 3 6 5 6-2-6 0-12 4-17Z" fill="currentColor" />
      <path d="M32 29c2 5 8 7 8 13a8 8 0 0 1-16 0c0-4 3-6 4-9 1 2 2 3 3 3-1-3 0-5 1-7Z" style={A} />
      <path d="M23 30c-1 2-1.5 4-1.5 6" {...SHINE} />
    </>
  ),
  check: (
    <>
      <circle cx="32" cy="32" r="20" style={A} opacity="0.35" />
      <path d="m19 33 9 9 17-19" fill="none" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  target: (
    <>
      <circle cx="30" cy="34" r="16" fill="currentColor" />
      <path d="M19 28a12 12 0 0 1 5-5" {...SHINE} />
      <circle cx="30" cy="34" r="10" fill="#fff" opacity="0.5" />
      <circle cx="30" cy="34" r="4.5" style={A} />
      <path d="M31 33 47 17M42 15h6v6" fill="none" style={AS} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  profile: (
    <>
      <circle cx="32" cy="23" r="9" fill="currentColor" />
      <path d="M27.5 20a5 5 0 0 1 2.5-2.5" {...SHINE} />
      <path d="M15 49a17 14 0 0 1 34 0v1H15Z" style={A} />
    </>
  ),
  settings: (
    <>
      <path d="M14 24h36M14 40h36" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="25" cy="24" r="6" style={A} />
      <circle cx="40" cy="40" r="6" style={A} />
    </>
  ),
  install: (
    <>
      <path d="M32 13v22M21 26l11 11 11-11" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 43v3a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-3" fill="none" style={AS} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  logout: (
    <>
      <path d="M28 16H20a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h8" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 32h24M42 23l9 9-9 9" fill="none" style={AS} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  more: (
    <>
      <rect x="15" y="19" width="34" height="5.5" rx="2.75" fill="currentColor" />
      <rect x="15" y="29.5" width="34" height="5.5" rx="2.75" style={A} />
      <rect x="15" y="40" width="34" height="5.5" rx="2.75" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path d="M32 20c-5-4-12-5-18-4v29c6-1 13 0 18 4Z" fill="currentColor" opacity="0.85" />
      <path d="M18 21v8" {...SHINE} />
      <path d="M32 20c5-4 12-5 18-4v29c-6-1-13 0-18 4Z" fill="currentColor" />
      <path d="M39 17.5V31l3.5-2.5L46 31V16.6" style={A} />
    </>
  ),
};

export function ClayIcon({ name, size = 60, className }: { name: ClayIconName; size?: number; className?: string }) {
  const id = useId();
  const t = tones[clayTone[name]];
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className={cx("shrink-0 overflow-visible", className)} style={{ color: t.base, "--clay-accent": t.accent } as React.CSSProperties}>
      {/* No tile: the object alone, scaled up to fill the space the tile took. */}
      <g transform="translate(32 32) scale(1.35) translate(-32 -32)">
        <defs><clipPath id={`${id}lo`}><rect x="0" y="40" width="64" height="30" /></clipPath></defs>
        {glyph[name]}
        {/* Flat game-icon shading: the lower part of every shape a shade darker, so it has weight without a drop shadow. */}
        <g clipPath={`url(#${id}lo)`} style={{ color: t.deep, "--clay-accent": t.deep } as React.CSSProperties} opacity="0.3">{glyph[name]}</g>
      </g>
    </svg>
  );
}
