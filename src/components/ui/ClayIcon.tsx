"use client";

import { useId } from "react";
import { cx } from "@/lib/cx";

/**
 * Pillow-puff icon tiles, drawn for this project: a smooth inflated rounded tile
 * (soft inner light and shade, like the Buddies) with a white object on it. Decorative (aria-hidden); the card text carries meaning.
 */
export type ClayIconName =
  | "briefcase" | "chat" | "coffee" | "smalltalk" | "plane" | "key"
  | "mic" | "headphones" | "chart" | "speed" | "flame" | "check" | "target" | "book" | "profile" | "more" | "settings" | "install" | "logout";

type Tone = { light: string; base: string; deep: string };
const tones: Record<string, Tone> = {
  blue: { light: "#A6CCFF", base: "#5A9BF5", deep: "#2F66C2" },
  lilac: { light: "#B9A2FF", base: "#7B52F2", deep: "#5C37D1" },
  orange: { light: "#FFB09B", base: "#FF7459", deep: "#C9452B" },
  teal: { light: "#8FEBC9", base: "#38BF93", deep: "#22966F" },
  gold: { light: "#FFE890", base: "#FFBE2E", deep: "#C98206" },
  pink: { light: "#FFA9C8", base: "#F0679A", deep: "#B93670" },
  green: { light: "#8FEBC9", base: "#38BF93", deep: "#22966F" },
};

export const clayTone: Record<ClayIconName, keyof typeof tones> = {
  briefcase: "blue", chat: "lilac", coffee: "orange", smalltalk: "teal", plane: "blue", key: "gold",
  mic: "pink", headphones: "blue", chart: "green", speed: "lilac", flame: "orange", check: "green",
  target: "gold", book: "green", profile: "pink", more: "lilac", settings: "blue", install: "teal", logout: "orange",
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
  profile: (
    <>
      <circle cx="32" cy="23" r="9" fill="#fff" />
      <path d="M15 49a17 14 0 0 1 34 0v1H15Z" fill="#fff" opacity="0.92" />
    </>
  ),
  settings: (
    <>
      <path d="M14 24h36M14 40h36" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="25" cy="24" r="6" fill="#fff" />
      <circle cx="40" cy="40" r="6" fill="#fff" />
    </>
  ),
  install: (
    <>
      <path d="M32 13v22M21 26l11 11 11-11" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 43v3a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-3" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  logout: (
    <>
      <path d="M28 16H20a4 4 0 0 0-4 4v24a4 4 0 0 0 4 4h8" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 32h24M42 23l9 9-9 9" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  more: (
    <>
      <rect x="15" y="19" width="34" height="5.5" rx="2.75" fill="#fff" />
      <rect x="15" y="29.5" width="34" height="5.5" rx="2.75" fill="#fff" opacity="0.9" />
      <rect x="15" y="40" width="34" height="5.5" rx="2.75" fill="#fff" opacity="0.8" />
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
        {/* pillow puff: soft inner shade underneath, soft inner light on top */}
        <filter id={`${id}p`} x="-20%" y="-20%" width="140%" height="150%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b" />
          <feOffset in="b" dx="0" dy="3" result="bo" />
          <feComposite in="SourceAlpha" in2="bo" operator="arithmetic" k2="1" k3="-1" result="inner" />
          <feFlood floodColor={t.deep} floodOpacity="0.35" />
          <feComposite in2="inner" operator="in" result="sh" />
          <feOffset in="b" dx="0" dy="-3" result="bt" />
          <feComposite in="SourceAlpha" in2="bt" operator="arithmetic" k2="1" k3="-1" result="inner2" />
          <feFlood floodColor="#fff" floodOpacity="0.7" />
          <feComposite in2="inner2" operator="in" result="hi" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="sh" /><feMergeNode in="hi" /></feMerge>
        </filter>
        <filter id={`${id}d`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.2" floodColor={t.deep} floodOpacity="0.4" />
        </filter>
      </defs>
      <ellipse cx="32" cy="60" rx="20" ry="2.6" fill={t.deep} opacity="0.25" />
      <rect x="4" y="4" width="56" height="54" rx="22" fill={t.base} filter={`url(#${id}p)`} />
      <g filter={`url(#${id}d)`}>{glyph[name]}</g>
    </svg>
  );
}
