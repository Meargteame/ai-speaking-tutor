import { Sparkle, SPARKLE_GOLD, SPARKLE_VIOLET } from "./Sparkle";

/** Hero card ground: soft lavender gradient (literal class for Tailwind). */
export const sceneGround =
  "relative isolate overflow-clip rounded-3xl bg-[linear-gradient(160deg,var(--color-hero-from)_0%,var(--color-hero-to)_100%)] shadow-lg";

/**
 * The Buddy scenery behind characters: a glow, a hill to stand on and a few
 * sparkles. Place inside a `relative isolate` box; it sits behind content.
 */
export function SceneDecor({ glowAt = "50% 60%", hill = true }: { glowAt?: string; hill?: boolean }) {
  const [x, y] = glowAt.split(" ");
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div
        className="absolute aspect-square w-[min(110%,620px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-glow)_55%,transparent),transparent)]"
        style={{ left: x, top: y }}
      />
      {hill && (
        <svg viewBox="0 0 600 200" preserveAspectRatio="none" focusable="false" className="absolute inset-x-0 bottom-0 h-[38%] w-full">
          <path d="M0 200C70 120 170 64 290 54C410 44 500 30 600 36V200Z" fill="var(--color-surface)" fillOpacity="0.38" />
          <path d="M0 200C90 150 200 122 330 118C440 115 520 104 600 108V200Z" fill="var(--color-surface)" fillOpacity="0.75" />
        </svg>
      )}
      <Sparkle color={SPARKLE_GOLD} className="absolute top-[16%] right-[38%] w-6 animate-twinkle" />
      <Sparkle color={SPARKLE_VIOLET} className="absolute top-[10%] right-[9%] w-4 animate-twinkle [animation-delay:0.9s]" />
      <Sparkle color={SPARKLE_GOLD} className="absolute top-[44%] right-[5%] w-3.5 animate-twinkle [animation-delay:1.6s]" />
    </div>
  );
}
