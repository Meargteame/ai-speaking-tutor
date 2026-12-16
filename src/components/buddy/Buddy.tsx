"use client";

import { type CSSProperties } from "react";
import { cx } from "@/lib/cx";
import { Critter, critterTop, type CritterMood, type CritterPose, type Species } from "./critters";

/**
 * The Buddy family is an animal cast (drawn in critters.tsx):
 *
 *   maya   the tutor: a purple cat with a collar and gold tag
 *   pip    a mint frog
 *   sunny  a butter-yellow chick
 *   momo   an orange fox
 *
 * The API is unchanged so every screen keeps working: kind, mood, pose, prop, fx, blink, gaze.
 * Decorative: always aria-hidden (pages say what matters in text).
 * Colours are fixed brand colours; they look right on light and dark grounds.
 */

export type BuddyKind = "maya" | "pip" | "sunny" | "momo";
export type BuddyMood = "smile" | "talk" | "grin" | "worried" | "calm" | "wow" | "think" | "listen";
export type BuddyProp = "bowtie" | "coffee" | "bubble" | "suitcase" | "medal" | "crown" | "heart" | "key";
export type BuddyFx = "listen" | "think" | "sparkle";
export type BuddyPose = "rest" | "wave" | "cheer";
/** Kept for older gallery pages. "tile" puts the animal in a round tile; "flat" is the white 2D version for coloured banners. */
export type BuddyLook = "plush" | "gloss" | "duotone" | "halftone" | "tile" | "clay" | "flat";

const species: Record<BuddyKind, Species> = { maya: "cat", pip: "frog", sunny: "chick", momo: "fox" };

/** Buddy moods mapped onto the animals' moods. */
const moodMap: Record<BuddyMood, CritterMood> = {
  smile: "happy",
  talk: "talk",
  grin: "excited",
  worried: "sad",
  calm: "calm",
  wow: "surprised",
  think: "thinking",
  listen: "listen",
};

/** Soft round tile behind each animal for look="tile". */
const tileColour: Record<BuddyKind, string> = { maya: "#e6dcfa", pip: "#d9f1ef", sunny: "#fbf0c9", momo: "#fbe5d8" };

/** Friends breathe and blink out of step, so a group never moves at once. */
const offset: Record<BuddyKind, string> = { maya: "0s", pip: "-0.9s", sunny: "-1.7s", momo: "-2.3s" };

const INK = "#23193F";
const GOLD = "#FFC83D";

/** Where props and effects anchor: the top of the head and the eye line (eyes sit at y 60 on every animal). */
type Geometry = { top: number; eyeY: number };

function Prop({ prop, g, deep }: { prop: BuddyProp; g: Geometry; deep: string }) {
  const neck = g.eyeY + 38;
  switch (prop) {
    case "bowtie":
      return (
        <g>
          <path d={`M100 ${neck} L82 ${neck - 10} Q77 ${neck} 82 ${neck + 10} Z`} fill="url(#bowG)" />
          <path d={`M100 ${neck} L118 ${neck - 10} Q123 ${neck} 118 ${neck + 10} Z`} fill="url(#bowG)" />
          <defs>
            <linearGradient id="bowG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff9bb8" />
              <stop offset="1" stopColor="#e8336b" />
            </linearGradient>
          </defs>
          <circle cx="100" cy={neck} r="5" fill="#E8336B" />
        </g>
      );
    case "medal":
      return (
        <g>
          <path d={`M86 ${neck - 8} L100 ${neck + 10} L114 ${neck - 8}`} fill="none" stroke="#FF5C8A" strokeWidth="6" strokeLinejoin="round" />
          <circle cx="100" cy={neck + 18} r="12" fill={GOLD} />
          <circle cx="100" cy={neck + 18} r="8" fill="#FFE08A" />
          <path
            d={`M100 ${neck + 12} l1.9 4 4.3.6-3.1 3 .8 4.3-3.9-2.1-3.9 2.1.8-4.3-3.1-3 4.3-.6z`}
            fill="#E8A21A"
          />
        </g>
      );
    case "crown":
      return (
        <g>
          <path
            d={`M80 ${g.top + 8} L83 ${g.top - 14} L92 ${g.top - 3} L100 ${g.top - 19} L108 ${g.top - 3} L117 ${g.top - 14} L120 ${g.top + 8} Z`}
            fill={GOLD}
            stroke="#E8A21A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="100" cy={g.top - 3} r="3.4" fill="#FF5C8A" />
        </g>
      );
    case "coffee":
      return (
        <g>
          <path d="M176 94 q-5 -7 0 -14 M186 94 q-5 -7 0 -14" fill="none" stroke={INK} strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
          <path d="M166 100 h32 l-4 32 q-1 7 -8 7 h-8 q-7 0 -8 -7 Z" fill="#fff" />
          <path d="M167.4 111 h29.2 l-1.5 12 h-26.2 Z" fill="#B7764A" />
          <rect x="163" y="95" width="38" height="8" rx="4" fill="#F4ECFF" />
        </g>
      );
    case "suitcase":
      return (
        <g>
          <path d="M166 138 v-8 q0 -6 6 -6 h10 q6 0 6 6 v8" fill="none" stroke={deep} strokeWidth="4" />
          <rect x="156" y="136" width="42" height="48" rx="9" fill="#5A2EE0" />
          <rect x="164" y="136" width="5" height="48" fill="#7B57F2" />
          <rect x="185" y="136" width="5" height="48" fill="#7B57F2" />
          <circle cx="177" cy="166" r="7" fill={GOLD} />
          <circle cx="164" cy="186" r="3.5" fill={INK} />
          <circle cx="190" cy="186" r="3.5" fill={INK} />
        </g>
      );
    case "bubble":
      return (
        <g>
          <path d={`M150 ${g.top - 2} h40 q9 0 9 9 v14 q0 9 -9 9 h-26 l-9 8 v-8 h-5 q-9 0 -9 -9 v-14 q0 -9 9 -9 Z`} fill="#fff" />
          {[160, 170, 180].map((x) => (
            <circle key={x} cx={x} cy={g.top + 14} r="3.2" fill={INK} />
          ))}
        </g>
      );
    case "key":
      // A hotel key on a diamond fob, pinched in the right hand.
      return (
        <g>
          <path d="M197 94 Q201 103 208 112 Q201 121 197 130 Q193 121 186 112 Q193 103 197 94 Z" fill="#FF5C8A" />
          <circle cx="197" cy="101" r="2.4" fill="#fff" opacity="0.9" />
          <g fill="none" stroke={GOLD} strokeLinecap="round">
            <circle cx="197" cy="134" r="3.6" strokeWidth="2.6" />
            <circle cx="197" cy="144" r="6.5" strokeWidth="4.2" />
            <path d="M197 150.5 V170 M197 162 h6 M197 168 h5" strokeWidth="4.2" />
          </g>
        </g>
      );
    case "heart":
      return (
        <path
          d={`M36 ${g.top + 22} c-7 -8 -20 -3 -18 8 c2 9 18 18 18 18 s16 -9 18 -18 c2 -11 -11 -16 -18 -8 z`}
          fill="#FF5C8A"
        />
      );
  }
}

function Fx({ fx, g }: { fx: BuddyFx; g: Geometry }) {
  if (fx === "listen") {
    return (
      <g fill="none" stroke="#6a3fd8" strokeWidth="4.5" strokeLinecap="round">
        <path d={`M182 ${g.eyeY - 16} Q192 ${g.eyeY} 182 ${g.eyeY + 16}`} className="animate-dot" />
        <path d={`M194 ${g.eyeY - 28} Q210 ${g.eyeY} 194 ${g.eyeY + 28}`} className="animate-dot" style={{ animationDelay: "0.25s" }} />
      </g>
    );
  }
  if (fx === "think") {
    const t = Math.max(g.top, 48);
    return (
      <g>
        <circle cx="160" cy={t + 6} r="5" fill="#fff" />
        <circle cx="172" cy={t - 6} r="7" fill="#fff" />
        <path d={`M170 ${t - 34} h28 q9 0 9 9 v4 q0 9 -9 9 h-28 q-9 0 -9 -9 v-4 q0 -9 9 -9 Z`} fill="#fff" />
        {[176, 184, 192].map((x, i) => (
          <circle key={x} cx={x} cy={t - 23} r="2.8" fill={INK} className="animate-dot" style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </g>
    );
  }
  const star = (x: number, y: number, s: number, fill: string) => (
    <path
      key={`${x}-${y}`}
      d={`M${x} ${y - s} Q${x + s * 0.2} ${y - s * 0.2} ${x + s} ${y} Q${x + s * 0.2} ${y + s * 0.2} ${x} ${y + s} Q${x - s * 0.2} ${y + s * 0.2} ${x - s} ${y} Q${x - s * 0.2} ${y - s * 0.2} ${x} ${y - s}Z`}
      fill={fill}
    />
  );
  return (
    <g>
      {star(22, g.top + 18, 9, GOLD)}
      {star(182, g.top + 4, 7, "#A58BFF")}
      {star(190, g.eyeY + 34, 6, GOLD)}
      {star(14, g.eyeY + 22, 5, "#A58BFF")}
    </g>
  );
}

export function Buddy({
  kind = "maya",
  mood = "smile",
  pose = "rest",
  prop,
  fx,
  blink = true,
  look = "plush",
  gaze,
  className,
}: {
  kind?: BuddyKind;
  mood?: BuddyMood;
  pose?: BuddyPose;
  prop?: BuddyProp;
  fx?: BuddyFx;
  /** Turn off for tiny sizes and static places: stops every loop. */
  blink?: boolean;
  look?: BuddyLook;
  /** -1..1 each axis: where the eyes look (follows the pointer in the hero). */
  gaze?: { x: number; y: number };
  className?: string;
}) {
  const s = species[kind];
  const g: Geometry = { top: critterTop[s], eyeY: 60 };
  const holds = prop === "coffee" || prop === "key" || prop === "suitcase";
  const critterPose: CritterPose = pose === "rest" && holds ? "hold" : pose;
  const art = (
    <>
      <Critter species={s} mood={moodMap[mood]} pose={critterPose} gaze={gaze} flat={look === "flat"} />
      {prop && <Prop prop={prop} g={g} deep="#5a32c9" />}
      {fx && <Fx fx={fx} g={g} />}
    </>
  );
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      className={cx("overflow-visible", !blink && "pcat-still", className)}
      style={{ "--pcat-offset": offset[kind] } as CSSProperties}
    >
      {look === "tile" ? (
        <>
          <circle cx="100" cy="100" r="100" fill={tileColour[kind]} />
          <g transform="translate(100 104) scale(0.74) translate(-100 -100)">{art}</g>
        </>
      ) : (
        art
      )}
    </svg>
  );
}
