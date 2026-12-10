import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";

type Tail = "bottom-left" | "bottom-right" | "bottom" | "left" | "right";

const tailPosition: Record<Tail, string> = {
  "bottom-left": "-bottom-1.5 left-8",
  "bottom-right": "-bottom-1.5 right-8",
  bottom: "-bottom-1.5 left-1/2 -translate-x-1/2",
  left: "top-1/2 -left-1.5 -translate-y-1/2",
  right: "top-1/2 -right-1.5 -translate-y-1/2",
};

/**
 * A character's speech bubble. Set `--bubble` (a colour) in `style` to change
 * its fill; the tail follows. Pass a position in className ("relative" or
 * "absolute …"); `tailClassName` overrides where the tail sits (use it for
 * responsive tails).
 */
export function SpeechBubble({
  children,
  tail = "bottom-left",
  tailClassName,
  className,
  style,
}: {
  children: ReactNode;
  tail?: Tail;
  tailClassName?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx("rounded-bubble bg-[var(--bubble,var(--color-surface))]", className)} style={style}>
      <span
        aria-hidden="true"
        className={cx(
          "absolute size-4 rotate-45 rounded-[3px] bg-[var(--bubble,var(--color-surface))]",
          tailClassName ?? tailPosition[tail],
        )}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
