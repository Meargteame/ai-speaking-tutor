"use client";

import Image from "next/image";
import { useEffect } from "react";
import { cx } from "@/lib/cx";
import { useIsTalking } from "@/lib/speak";
import type { BuddyKind } from "./Buddy";

/** The reactions each character has a picture for. */
export const castMoods = ["talk", "listen", "think", "happy", "sad", "cheer"] as const;
export type CastMood = (typeof castMoods)[number];

/** The pictures for a conversation: also "rest" (quiet, mouth closed) and "shut" (the talk picture with its mouth closed). */
const frames = [...castMoods, "rest", "shut"] as const;
type Frame = (typeof frames)[number];

const src = (kind: BuddyKind, mood: Frame) => `/cast/${kind}-${mood}.webp`;

/**
 * A lesson character as a still 3D picture, in the style of the unit banners.
 * Only the picture changes with the mood. They stand on the same spot in every
 * picture, so a change of mood doesn't make them jump.
 *
 * The service worker keeps these files for good: give a redrawn picture a new name.
 * Decorative: always aria-hidden (the page says what matters in text).
 */
export function Cast({ kind, mood, className }: { kind: BuddyKind; mood: CastMood; className?: string }) {
  return <Image src={src(kind, mood)} alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" draggable={false} className={cx("h-auto select-none", className)} />;
}

/** Pictures drawn a little to one side of the resting one: how far to move them back, in % of their width. */
const nudge: Partial<Record<BuddyKind, Partial<Record<Frame, number>>>> = { sunny: { think: -3, happy: -0.6, sad: -1.7, cheer: -2 } };

/**
 * A lesson character who acts, standing still: only the picture changes. Their mouth moves while their voice
 * is heard and they rest when it stops, and they have a picture for listening, a right answer and a wrong one.
 * `mood` "talk" means it's their turn, whether or not they're saying something yet.
 */
export function LiveCast({ kind, mood, className }: { kind: BuddyKind; mood: CastMood; className?: string }) {
  const talking = useIsTalking(kind) && mood === "talk";
  const still: Frame = mood === "talk" ? "rest" : mood;
  return (
    <span aria-hidden="true" data-cast={talking ? "talking" : still} className={cx("grid", className)}>
      {/* Every picture stays in place, unseen, so none of them blinks in late. */}
      {frames.map((f) => (
        <Image
          key={f}
          src={src(kind, f)}
          alt=""
          width={512}
          height={512}
          unoptimized
          loading="eager"
          draggable={false}
          style={nudge[kind]?.[f] ? { translate: `${nudge[kind][f]}%` } : undefined}
          className={cx("h-auto w-full select-none [grid-area:1/1]", talking && f === "talk" ? "animate-mouth-open" : talking && f === "shut" ? "animate-mouth-shut opacity-0" : f !== (talking ? "talk" : still) && "opacity-0")}
        />
      ))}
    </span>
  );
}

/** Fetches the characters' pictures ahead, so a reaction shows at once. */
export function usePreloadCast() {
  useEffect(() => {
    for (const kind of ["maya", "sunny", "pip", "momo"] as const) for (const mood of frames) new window.Image().src = src(kind, mood);
  }, []);
}

/** Each character's job across the app. */
export const castRoles: Record<BuddyKind, string> = {
  sunny: "Sunny · your lesson instructor",
  maya: "Maya · your speaking partner",
  pip: "Pip · your pronunciation coach",
  momo: "Momo · your review coach",
};
