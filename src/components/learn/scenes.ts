import type { CourseId } from "@/lib/course";
import type { StageArt } from "./ui";

/* Each unit's scene (public/illustrations), drawn with Gemini and cut out. There are no words in them, so every course
   can use them, except Spanish's own first two, which have Spanish speech bubbles. */
const scene = (name: string, w: number, h: number): StageArt => ({ src: `/illustrations/unit-${name}`, w, h });
const scenes: StageArt[] = [
  scene("hello.webp", 1000, 579),
  scene("cafe.webp", 874, 600),
  scene("3-3d-clean.png", 519, 300),
  scene("4.webp", 844, 600),
  scene("5.webp", 933, 600),
  scene("6.webp", 1000, 570),
  scene("7.webp", 876, 600),
  scene("8.webp", 1000, 568),
  scene("9.webp", 1000, 545),
  scene("10.webp", 1000, 555),
  scene("11.webp", 1000, 537),
  scene("12.webp", 1000, 529),
  scene("13.webp", 1000, 575),
  scene("14.webp", 1000, 459),
  scene("15.webp", 1000, 534),
  scene("16.webp", 874, 600),
  scene("17.webp", 1000, 551),
  scene("18.webp", 1000, 593),
  scene("19.webp", 938, 600),
  scene("20.webp", 907, 600),
  scene("21.webp", 875, 600),
  scene("22.webp", 1000, 571),
  scene("23.webp", 932, 600),
  scene("24.webp", 1000, 556),
  scene("25.webp", 1000, 534),
];
const ownScenes: Partial<Record<CourseId, StageArt[]>> = { es: [scene("1-3d-clean.png", 604, 300), scene("2-3d-clean.png", 433, 300)] };
/** A unit's scene. */
export const artOf = (course: CourseId, unit: number): StageArt => ownScenes[course]?.[unit - 1] ?? scenes[unit - 1] ?? "maya-happy";
/** Loads a unit's picture ahead of time, so it slides in whole. */
export function loadArt(art: StageArt) {
  const img = new window.Image();
  img.src = typeof art === "string" ? `/cast/${art}.webp` : art.src;
  return img.decode().catch(() => {}); // the page shows it when it can
}
