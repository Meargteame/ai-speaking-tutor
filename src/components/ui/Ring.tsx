import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Donut progress ring (minutes left, scores). `value` is 0–1. Colours are CSS
 * values, so tokens work: track="var(--color-accent-soft)". Decorative: the
 * number it shows must also be in text (pass it as children or nearby).
 */
export function Ring({
  value,
  size = 120,
  stroke = 12,
  track = "var(--color-surface-2)",
  fill = "var(--color-meter)",
  className,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  track?: string;
  fill?: string;
  className?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <span
      className={cx("relative inline-grid shrink-0 place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        aria-hidden="true"
        focusable="false"
        className="absolute inset-0 -rotate-90"
      >
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        {v > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={fill}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - v)}
          />
        )}
      </svg>
      {children && <span className="relative text-center">{children}</span>}
    </span>
  );
}
