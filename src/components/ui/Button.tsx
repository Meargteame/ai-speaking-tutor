import type { ButtonHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "danger" | "success" | "wrong";
export type ButtonSize = "md" | "lg" | "xl";

/*
 * Voquilo Play buttons: chunky keys. A solid ledge sits under every button and
 * it sinks when pressed. One primary per area.
 */
const base =
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-[16px] font-sans font-bold " +
  "transition-[translate,box-shadow,background-color] duration-fast active:translate-x-[3px] active:translate-y-[3px] active:shadow-none " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-x-0 disabled:active:translate-y-0";

/*
 * The ledge's color sits in --ledge. Hover sinks a button halfway into its ledge and keeps its color; a press
 * sinks it all the way. A disabled button doesn't move.
 */
export const ledge =
  "shadow-[4px_4px_0_var(--ledge)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_var(--ledge)] " +
  "disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_var(--ledge)]";

const variants: Record<ButtonVariant, string> = {
  primary: cx("bg-primary text-on-primary [--ledge:var(--ledge-primary,#4a24a6)]", ledge),
  secondary: cx("border-2 border-line bg-surface text-ink [--ledge:var(--color-line)]", ledge),
  soft: cx("border-2 border-line bg-primary-soft text-accent-ink [--ledge:var(--color-line)]", ledge),
  ghost: "bg-transparent text-ink-muted hover:bg-surface-2 hover:text-ink",
  danger: cx("border-2 border-line bg-surface text-danger [--ledge:var(--color-line)]", ledge),
  // Continue after an answer: the lesson bar's green or red, filled.
  success: cx("bg-success text-surface [--ledge:color-mix(in_srgb,var(--color-success)_65%,black)]", ledge),
  wrong: cx("bg-danger text-surface [--ledge:color-mix(in_srgb,var(--color-danger)_65%,black)]", ledge),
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
