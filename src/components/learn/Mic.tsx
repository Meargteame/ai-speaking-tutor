"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

/** After a miss, brings the microphone back into view: on a phone the result bar can cover it. */
export function useMicInView(missed: boolean) {
  const mic = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (missed) mic.current?.scrollIntoView({ block: "nearest" }); }, [missed]);
  return mic;
}

/** The microphone: a plain icon, big enough to tap easily. */
export function Mic({ ref, label, listening, checking, disabled, onStart, onStop }: { ref: React.Ref<HTMLButtonElement>; label: string; listening: boolean; checking: boolean; disabled?: boolean; onStart: () => void; onStop: () => void }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={listening ? onStop : onStart}
      disabled={checking || disabled}
      aria-label={listening ? "Stop listening" : label}
      className={cx("mx-auto mt-1 grid size-20 sm:mt-3 scroll-mb-12 place-items-center rounded-full text-primary transition-transform hover:scale-110 active:scale-95 disabled:opacity-60", (listening || checking) && "animate-pulse")}
    >
      <Icon name={listening ? "stop" : "mic"} size={60} />
    </button>
  );
}
