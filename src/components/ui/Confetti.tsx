import type { CSSProperties } from "react";

const colours = ["#997cf0", "#ff7a3c", "#ffc933", "#2fbf71", "#ff5d8f", "#8b5cf6"];

/** A one-time burst of confetti that falls over the page. Decorative; stops for reduced motion. */
export function Confetti({ count = 44 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: count }, (_, i) => {
        const left = (i * 37 + 11) % 100;
        const style = {
          left: `${left}%`,
          width: 8 + (i % 3) * 3,
          height: 12 + (i % 4) * 3,
          background: colours[i % colours.length],
          borderRadius: i % 5 === 0 ? "50%" : 3,
          "--dx": `${((i * 53) % 160) - 80}px`,
          "--rot": `${360 + ((i * 97) % 540)}deg`,
          "--dur": `${2.2 + ((i * 7) % 12) / 10}s`,
          "--delay": `${((i * 13) % 10) / 20}s`,
        } as CSSProperties;
        return <span key={i} className="animate-confetti absolute top-0" style={style} />;
      })}
    </div>
  );
}
