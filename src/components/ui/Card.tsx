import type { HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type CardTone = "raised" | "flat";

/** Class string for a ENQOR panel (use on <article>, <section>, <a>…). */
export function cardClasses(tone: CardTone = "raised", padded = true) {
  return cx(
    "rounded-card border border-line bg-surface",
    padded && "p-6",
    tone === "flat" && "bg-surface-2",
  );
}

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** "raised" is the white panel; "flat" sits on paper. Both use a 1px border, no shadow. */
  tone?: CardTone;
};

export function Card({ tone = "raised", className, ...props }: CardProps) {
  return <div className={cx(cardClasses(tone), className)} {...props} />;
}
