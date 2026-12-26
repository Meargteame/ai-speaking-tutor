import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

/** `learn`: something new the learner didn't know yet. Not a mistake, so it's neither green nor red. */
export type Tone = "idle" | "right" | "wrong" | "learn";

/** Button variant that matches the bar's colour. */
export const toneButton = { idle: "primary", right: "success", wrong: "wrong", learn: "primary" } as const;

/** Top of a lesson: just a way out and how far along you are. */
export function LessonTop({ exit, title, progress }: { exit: string; title: string; progress: number }) {
  return (
    <header className="shrink-0 pt-[var(--safe-top)]">
      <div className="mx-auto flex h-16 w-full max-w-[1040px] items-center gap-4 px-5 sm:mt-8 sm:gap-6">
        <Link href={exit} aria-label="Leave and go back" className="-ml-2.5 grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-surface-2">
          <Icon name="close" size={26} />
        </Link>
        <div role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} className="h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-line">
          <div className="animate-fill relative h-full overflow-hidden rounded-full bg-primary transition-[width] duration-700 ease-[cubic-bezier(0.3,1.35,0.5,1)]" style={{ width: `${Math.max(4, progress * 100)}%` }}>
            <span aria-hidden="true" className="absolute top-1 right-2 left-2 h-1 rounded-full bg-[rgb(255_255_255/0.3)]" />
            {/* A glint runs along the bar each time it moves on: the key restarts it. */}
            <span key={progress} aria-hidden="true" className="animate-glint absolute inset-y-0 left-0 w-full bg-linear-to-r from-transparent via-[rgb(255_255_255/0.65)] to-transparent" />
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * One lesson step: the task scrolls on its own, and a full-width bar stays at
 * the bottom with the way out (`left`: Skip) and the way on (`action`:
 * Check or Continue). The bar turns green or red once there is an answer, at once:
 * a fade would lag behind the text and button, which change in one frame.
 */
export function LessonStep({ children, tone = "idle", title, detail, left, action, tight, aside }: {
  children: ReactNode;
  tone?: Tone;
  /** Result headline and explanation, shown when `tone` isn't idle. */
  title?: ReactNode;
  detail?: ReactNode;
  left?: ReactNode;
  action: ReactNode;
  /** Less space around the task, for the speaking steps: they fit on one screen without scrolling. */
  tight?: boolean;
  /** A box beside the task, on screens wide enough to have room there. Anything it says must also be in `detail`, for the others. */
  aside?: ReactNode;
}) {
  const answered = tone !== "idle";
  const ink = tone === "right" ? "text-success" : tone === "learn" ? "text-accent-ink" : "text-danger";
  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className={cx("relative mx-auto w-full max-w-[640px] px-5", tight ? "py-1.5" : "pt-4 pb-4 sm:pt-9")}>
          {children}
          {/* Its foot lines up with the last answer. One taller than the task starts at the top instead, and scrolls with it. */}
          <div role="status" className="absolute top-9 bottom-4 left-full hidden w-[290px] flex-col justify-end-safe xl:flex">{aside}</div>
        </div>
      </div>
      <footer className={cx(
        "flex shrink-0 items-center border-t-2 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:min-h-[140px] [&_button]:tracking-wide [&_button]:uppercase",
        tone === "right" ? "border-success-soft bg-success-soft" : tone === "wrong" ? "border-danger-soft bg-danger-soft" : tone === "learn" ? "border-primary-soft bg-primary-soft" : "border-line bg-bg",
      )}>
        <div className={cx("mx-auto flex w-full max-w-[960px] justify-between px-5", answered ? "flex-col gap-4 sm:flex-row sm:items-center" : "items-center")}>
          <div role="status" className={cx("min-w-0", answered && "flex items-start gap-4 sm:flex-1 sm:pb-1")}>
            {answered && (
              <>
                <span aria-hidden="true" className={cx("animate-snap hidden size-20 shrink-0 place-items-center rounded-full bg-surface sm:grid", ink)}>
                  <Icon name={tone === "right" ? "check" : tone === "learn" ? "hint" : "close"} size={44} strokeWidth={tone === "learn" ? 2.5 : 4} />
                </span>
                {/* Only the words scroll: the icon grows past its size as it pops in, which would flash a scrollbar.
                    The padding holds the tails of the letters, which would do the same. */}
                <div className="max-h-[35dvh] min-w-0 self-center overflow-y-auto py-1.5">
                  <p className={cx("font-display text-2xl", ink)}>{title}</p>
                  {detail && <div className="mt-1 text-ink">{detail}</div>}
                </div>
              </>
            )}
          </div>
          <div className={cx("flex items-center gap-3", answered ? "shrink-0 justify-end" : "flex-1 justify-between")}>
            {/* On a phone a long label ("I can't speak right now") takes two lines, so everything fits on one row. */}
            <div className="flex min-w-0 items-center gap-2 max-sm:[&_button]:leading-tight max-sm:[&_button]:whitespace-normal">{left}</div>
            <div className="shrink-0">{action}</div>
          </div>
        </div>
      </footer>
    </>
  );
}
