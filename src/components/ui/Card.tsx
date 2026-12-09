import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** "raised" adds a shadow; "flat" uses a border only. */
  tone?: "raised" | "flat";
};

export function Card({ tone = "raised", className, ...props }: CardProps) {
  return (
    <div
      className={cx(
        "rounded-lg bg-surface p-4",
        tone === "raised" ? "shadow-md" : "border border-line",
        className,
      )}
      {...props}
    />
  );
}
