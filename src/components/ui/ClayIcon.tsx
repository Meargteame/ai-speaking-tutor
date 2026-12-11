"use client";

import { useId } from "react";
import { cx } from "@/lib/cx";

/**
 * 3D clay icon tiles, drawn for this project: a soft glossy rounded tile with a
 * modelled object on it. Decorative (aria-hidden); the card text carries meaning.
 */
export type ClayIconName =
  | "briefcase" | "chat" | "coffee" | "smalltalk" | "plane" | "key"
  | "mic" | "headphones" | "chart" | "speed" | "flame" | "check" | "target" | "book";

type Tone = { light: string; base: string; deep: string };
const tones: Record<string, Tone> = {
  blue: { light: "#b9c3ff", base: "#5b6cf0", deep: "#2f2fa6" },
  lilac: { light: "#d9c8ff", base: "#8b5cf6", deep: "#5b2fc4" },
  orange: { light: "#ffc9a3", base: "#f07a3c", deep: "#a8461a" },
  teal: { light: "#a6eadf", base: "#2db3a0", deep: "#0c6559" },
  gold: { light: "#ffe7a0", base: "#f4b52c", deep: "#a86f00" },
  pink: { light: "#ffc2cf", base: "#ef5f7d", deep: "#a52a45" },
  green: { light: "#b5ecc6", base: "#34b768", deep: "#13703a" },
};

export const clayTone: Record<ClayIconName, keyof typeof tones> = {
  briefcase: "blue", chat: "lilac", coffee: "orange", smalltalk: "teal", plane: "blue", key: "gold",
  mic: "pink", headphones: "blue", chart: "green", speed: "lilac", flame: "orange", check: "green",
  target: "gold", book: "green",
};

/** White glyphs with a soft drop, sitting on the tile. viewBox 0 0 64 64. */
const glyph: Record<ClayIconName, React.ReactNode> = {
  briefcase: (
    <>
      <path d="M25 22v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
      <rect x="14" y="22" width="36" height="25" rx="6" fill="#fff" />
      <rect x="29" y="30" width="6" height="5" rx="1.5" fill="currentColor" opacity="0.45" />
    </>
  ),
  chat: (
    <>
      <path d="M14 22a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7H28l-8 7v-7a7 7 0 0 1-6-7Z" fill="#fff" />
      {[24, 32, 40].map((x) => <circle key={x} cx={x} cy="28" r="2.6" fill="currentColor" opacity="0.6" />)}
    </>
  ),
  coffee: (
    <>
      <path d="M26 13c-2 3 2 4 0 7M33 13c-2 3 2 4 0 7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <path d="M15 25h28v10a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12Z" fill="#fff" />
      <path d="M43 28h3a5 5 0 0 1 0 10h-4" fill="none" stroke="#fff" strokeWidth="3.4" />
    </>
  ),
  smalltalk: (
    <>
      <path d="M12 20a6 6 0 0 1 6-6h16a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-9l-6 5v-5a6 6 0 0 1-7-6Z" fill="#fff" />
      <path d="M52 32a6 6 0 0 0-6-6h-3v4a9 9 0 0 1-9 9h-4a6 6 0 0 0 6 5h6l6 5v-5a6 6 0 0 0 4-6Z" fill="#fff" opacity="0.8" />
    </>
  ),
  plane: <path d="M31 12c2 0 3 2 3 4v10l15 9v5l-15-5v9l5 4v4l-8-2-8 2v-4l5-4v-9l-15 5v-5l15-9V16c0-2 1-4 3-4Z" fill="#fff" />,
  key: (
    <>
      <circle cx="24" cy="26" r="10" fill="#fff" />
      <circle cx="24" cy="26" r="4" fill="currentColor" opacity="0.45" />
      <path d="M31 33 46 48M40 42l4-4M44 46l4-4" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
    </>
  ),
  mic: (
    <>
      <rect x="24" y="11" width="16" height="27" rx="8" fill="#fff" />
      <path d="M17 31a15 15 0 0 0 30 0M32 46v6M25 53h14" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
    </>
  ),
  headphones: (
    <>
      <path d="M15 37v-5a17 17 0 0 1 34 0v5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <rect x="11" y="33" width="11" height="16" rx="5" fill="#fff" />
      <rect x="42" y="33" width="11" height="16" rx="5" fill="#fff" />
    </>
  ),
  chart: (
    <>
      <rect x="14" y="34" width="9" height="15" rx="3" fill="#fff" opacity="0.8" />
      <rect x="27.5" y="25" width="9" height="24" rx="3" fill="#fff" opacity="0.9" />
      <rect x="41" y="15" width="9" height="34" rx="3" fill="#fff" />
    </>
  ),
  speed: (
    <>
      <path d="M13 42a19 19 0 1 1 38 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M32 42 41 29" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="32" cy="42" r="4.5" fill="#fff" />
    </>
  ),
  flame: <path d="M33 10c1 8 13 12 13 25a14 14 0 0 1-28 0c0-7 4-10 6-14 1 4 3 6 5 6-2-6 0-12 4-17Z" fill="#fff" />,
  check: <path d="m17 33 10 10 20-22" fill="none" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />,
  target: (
    <>
      <circle cx="30" cy="34" r="16" fill="#fff" />
      <circle cx="30" cy="34" r="10" fill="currentColor" opacity="0.35" />
      <circle cx="30" cy="34" r="4.5" fill="#fff" />
      <path d="M31 33 47 17M42 15h6v6" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  book: (
    <>
      <path d="M32 20c-5-4-12-5-18-4v29c6-1 13 0 18 4Z" fill="#fff" opacity="0.9" />
      <path d="M32 20c5-4 12-5 18-4v29c-6-1-13 0-18 4Z" fill="#fff" />
    </>
  ),
};

export function ClayIcon({ name, size = 60, className }: { name: ClayIconName; size?: number; className?: string }) {
  const id = useId();
  const t = tones[clayTone[name]];
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className={cx("shrink-0 overflow-visible", className)} style={{ color: t.deep }}>
      <defs>
        <radialGradient id={`${id}g`} cx="0.32" cy="0.25" r="0.9">
          <stop offset="0" stopColor={t.light} />
          <stop offset="0.5" stopColor={t.base} />
          <stop offset="1" stopColor={t.deep} />
        </radialGradient>
        <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="170%">
          <feOffset in="SourceAlpha" dx="-2" dy="-3" result="o" />
          <feGaussianBlur in="o" stdDeviation="2.5" result="b" />
          <feComposite in="SourceAlpha" in2="b" operator="out" result="rim" />
          <feFlood floodColor="#000" floodOpacity="0.25" />
          <feComposite in2="rim" operator="in" result="dark" />
          <feOffset in="SourceAlpha" dx="1.5" dy="2" result="o2" />
          <feGaussianBlur in="o2" stdDeviation="1.6" result="b2" />
          <feComposite in="SourceAlpha" in2="b2" operator="out" result="rim2" />
          <feFlood floodColor="#fff" floodOpacity="0.5" />
          <feComposite in2="rim2" operator="in" result="lite" />
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor={t.deep} floodOpacity="0.35" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="dark" />
            <feMergeNode in="lite" />
          </feMerge>
        </filter>
        <filter id={`${id}d`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.2" floodColor={t.deep} floodOpacity="0.55" />
        </filter>
      </defs>
      <rect x="4" y="4" width="56" height="56" rx="16" fill={`url(#${id}g)`} filter={`url(#${id}s)`} />
      <ellipse cx="22" cy="13" rx="13" ry="5" fill="#fff" opacity="0.28" />
      <g filter={`url(#${id}d)`}>{glyph[name]}</g>
    </svg>
  );
}
