import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "danger";
export type ButtonSize = "md" | "lg" | "xl";

/*
 * ENQOR buttons: pills with a glassy top edge. One primary per area; every
 * variant keeps its own colour and presses down 1px.
 */
const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium " +
  "transition-colors duration-fast active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary btn-sheen text-on-primary hover:bg-primary-hover " +
    "shadow-[inset_0_0_0_1px_rgb(10_44_138/0.5),inset_0_2px_0_#0a2c8a]",
  secondary:
    "bg-surface text-ink hover:bg-surface-2 shadow-[inset_0_0_0_1px_var(--color-line),inset_0_2px_0_var(--color-ink)]",
  soft: "bg-surface text-ink hover:bg-surface-2 shadow-[inset_0_0_0_1px_var(--color-line),inset_0_2px_0_var(--color-ink)]",
  ghost: "bg-transparent text-ink-muted hover:bg-surface-2 hover:text-ink",
  danger:
    "bg-surface text-danger hover:bg-danger-soft shadow-[inset_0_0_0_1px_var(--color-line),inset_0_2px_0_var(--color-danger)]",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-9 px-4 text-[14px]",
  lg: "h-10 px-5 text-[14px]",
  xl: "h-11 px-6 text-[15px]",
};

/** Class string for anything that should look like a button (e.g. a Link). */
export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  fullWidth = false,
) {
  return cx(base, variants[variant], sizes[size], fullWidth && "w-full");
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(buttonClasses(variant, size, fullWidth), className)}
      {...props}
    />
  );
}
