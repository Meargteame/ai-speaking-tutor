"use client";

import { cx } from "@/lib/cx";
import { useMicLevel } from "@/lib/micLevel";

const BARS = 24;

/** How loud the microphone hears you: more bars light up the louder you are. Mount it only while listening. */
export function MicMeter() {
  const level = useMicLevel();
  if (level === null) return null;
  const lit = Math.round(level * BARS);
  return (
    <div aria-hidden="true">
      <div className="flex h-10 items-end justify-center gap-1">
        {Array.from({ length: BARS }, (_, i) => (
          <span key={i} className={cx("w-1.5 rounded-full", i < lit ? "bg-primary" : "bg-line")} style={{ height: `${30 + (70 * i) / (BARS - 1)}%` }} />
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-muted short:hidden">Mic volume</p>
    </div>
  );
}
