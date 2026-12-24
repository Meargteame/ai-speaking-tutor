"use client";

import Image from "next/image";
import { useEffect } from "react";
import { cx } from "@/lib/cx";
import type { BuddyKind } from "./Buddy";

/** The reactions each character has a picture for. */
export const castMoods = ["talk", "listen", "think", "happy", "sad", "cheer"] as const;
export type CastMood = (typeof castMoods)[number];

const src = (kind: BuddyKind, mood: CastMood) => `/cast/${kind}-${mood}.webp`;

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

/** Fetches the characters' pictures ahead, so a reaction shows at once. */
export function usePreloadCast() {
  useEffect(() => {
    for (const kind of ["maya", "sunny", "pip", "momo"] as const) for (const mood of castMoods) new window.Image().src = src(kind, mood);
  }, []);
}

/** Each character's job across the app. */
export const castRoles: Record<BuddyKind, string> = {
  sunny: "Sunny · your lesson instructor",
  maya: "Maya · your speaking partner",
  pip: "Pip · your pronunciation coach",
  momo: "Momo · your review coach",
};
