import type { CSSProperties } from "react";

export const SPARKLE_GOLD = "#FFC83D";
export const SPARKLE_VIOLET = "#A58BFF";

/** A four-point sparkle (decorative). Size it with className, e.g. "w-6". */
export function Sparkle({
  color = SPARKLE_GOLD,
  className,
  style,
}: {
  color?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} style={style}>
      <path d="M12 0Q13.7 10.3 24 12Q13.7 13.7 12 24Q10.3 13.7 0 12Q10.3 10.3 12 0Z" fill={color} />
    </svg>
  );
}
