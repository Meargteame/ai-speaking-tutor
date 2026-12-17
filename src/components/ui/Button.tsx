import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "danger" | "success" | "wrong";
export type ButtonSize = "md" | "lg" | "xl";

/*
 * Talkly Play buttons: chunky keys. A solid ledge sits under every button and
 * it sinks when pressed. One primary per area.
 */
const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[16px] font-sans font-bold " +
  "transition-[transform,box-shadow,background-color] duration-fast active:translate-y-[3px] active:shadow-none " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover shadow-[0_4px_0_#4a24a6]",
  secondary: "border-2 border-line bg-surface text-ink hover:bg-surface-2 shadow-[0_4px_0_var(--color-line)]",
  soft: "border-2 border-line bg-primary-soft text-accent-ink hover:bg-surface-2 shadow-[0_4px_0_var(--color-line)]",
  ghost: "bg-transparent text-ink-muted hover:bg-surface-2 hover:text-ink",
  danger: "border-2 border-line bg-surface text-danger hover:bg-danger-soft shadow-[0_4px_0_var(--color-line)]",
  // Continue after an answer: the lesson bar's green or red, filled.
  success: "bg-success text-surface hover:brightness-110 shadow-[0_4px_0_color-mix(in_srgb,var(--color-success)_65%,black)]",
  wrong: "bg-danger text-surface hover:brightness-110 shadow-[0_4px_0_color-mix(in_srgb,var(--color-danger)_65%,black)]",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-10 px-4 text-[15px]",
  lg: "h-12 px-5 text-[16px]",
  xl: "h-14 px-7 text-[17px]",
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
