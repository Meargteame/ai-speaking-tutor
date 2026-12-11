"use client";

import type { BuddyFx, BuddyMood, BuddyPose, BuddyProp } from "@/components/buddy/Buddy";
import { speedLabel, type Speed } from "@/components/home/moods";
import { Icon } from "@/components/ui/Icon";
import { Ring } from "@/components/ui/Ring";
import { useLocale } from "@/hooks/useLocale";
import type { ConversationStatus } from "@/hooks/useMockConversation";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";

export const isBusy = (status: ConversationStatus) => status === "processing" || status === "tutor-thinking";

/** How Maya looks in each state: she listens, thinks, talks, worries and cheers. */
export function mayaLook(
  status: ConversationStatus,
  speaking: boolean,
): { mood: BuddyMood; fx?: BuddyFx; pose: BuddyPose; prop: BuddyProp } {
  switch (status) {
    case "listening":
      return { mood: "listen", fx: "listen", pose: "rest", prop: "bowtie" };
    case "processing":
    case "tutor-thinking":
      return { mood: "think", fx: "think", pose: "rest", prop: "bowtie" };
    case "mic-denied":
      return { mood: "worried", pose: "rest", prop: "bowtie" };
    case "done":
      return { mood: "grin", fx: "sparkle", pose: "cheer", prop: "medal" };
    default:
      return speaking
        ? { mood: "talk", pose: "wave", prop: "bowtie" }
        : { mood: "smile", pose: "rest", prop: "bowtie" };
  }
}

/** The one-line status, shared by the dock (announced) and Maya's stage. */
export function useStatusLine(status: ConversationStatus, tutorName: string) {
  const c = useLocale().t.conversation;
  switch (status) {
    case "listening":
      return c.listening;
    case "processing":
      return c.checking;
    case "tutor-thinking":
      return format(c.thinking, { name: tutorName });
    case "mic-denied":
      return c.micBlockedTitle;
    case "done":
      return c.doneTitle;
    default:
      return c.buddyIdle;
  }
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("inline-block size-6 animate-turn rounded-full border-[3px] border-current border-t-transparent", className)}
    />
  );
}

/** Level bars that move while we listen (decorative). */
export function Waveform({ bars = 5, className }: { bars?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cx("flex h-10 items-center gap-1", className)}>
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="h-full w-1.5 animate-level rounded-full bg-primary"
          style={{ animationDelay: `${(i % 3) * 0.18 + i * 0.07}s` }}
        />
      ))}
    </span>
  );
}

/** The big round mic. Idle: it breathes. Listening: stop square and live bars. Busy: a spinner. */
export function MicButton({ status, onClick }: { status: ConversationStatus; onClick: () => void }) {
  const c = useLocale().t.conversation;
  const listening = status === "listening";
  const busy = isBusy(status);
  const label = listening ? c.finishSpeaking : busy ? c.micBusy : c.startSpeaking;
  const name = listening ? c.micListening : busy ? c.micBusy : c.micIdle;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex items-center gap-3">
        <Waveform className={cx("transition-opacity duration-base", listening ? "opacity-100" : "opacity-0")} />
        <span className="relative grid place-items-center">
          {status === "idle" && (
            <span aria-hidden="true" className="absolute inset-[-10px] animate-breathe rounded-full bg-primary/20" />
          )}
          <button
            type="button"
            onClick={onClick}
            disabled={busy}
            aria-label={name}
            className={cx(
              "relative grid size-[76px] place-items-center rounded-full transition-[transform,background-color,box-shadow] duration-fast ease-standard active:scale-95 md:size-[88px]",
              busy ? "bg-surface-2 text-ink-muted" : "bg-primary text-on-primary shadow-glow hover:brightness-110",
            )}
          >
            {busy ? <Spinner /> : <Icon name={listening ? "stop" : "mic"} size={listening ? 30 : 34} />}
          </button>
        </span>
        <Waveform className={cx("transition-opacity duration-base", listening ? "opacity-100" : "opacity-0")} />
      </div>
      <span aria-hidden="true" className="font-display text-md font-bold text-ink">
        {label}
      </span>
    </div>
  );
}

const nextSpeed: Record<Speed, Speed> = { slow: "normal", normal: "fast", fast: "slow" };

/** Speed is always visible, and one tap changes it (slow → normal → fast). */
export function SpeedChip({ speed, onChange }: { speed: Speed; onChange: (s: Speed) => void }) {
  const { t } = useLocale();
  return (
    <button
      type="button"
      onClick={() => onChange(nextSpeed[speed])}
      className="inline-flex min-h-tap shrink-0 items-center gap-2 rounded-full bg-primary-soft py-2 pr-3 pl-3 text-md transition-colors duration-fast hover:brightness-95"
    >
      <Icon name="speed" size={20} className="text-accent-ink" />
      <span className="text-ink-muted">{t.conversation.speed}</span>
      <span className="font-extrabold">{speedLabel(t, speed)}</span>
      <Icon name="replay" size={16} className="text-accent-ink" />
    </button>
  );
}

export function InfoChip({ icon, label, value }: { icon: "level" | "chat"; label?: string; value: string }) {
  return (
    <span className="inline-flex min-h-tap shrink-0 items-center gap-2 rounded-full bg-surface py-2 pr-4 pl-3 text-md shadow-sm">
      <Icon name={icon} size={20} className="text-accent-ink" />
      {label && <span className="text-ink-muted">{label}</span>}
      <span className="font-extrabold">{value}</span>
    </span>
  );
}

export function MinutesPill({ left, limit }: { left: number; limit: number }) {
  const c = useLocale().t.conversation;
  return (
    <p className="inline-flex min-h-tap shrink-0 items-center gap-2 rounded-full bg-surface pr-4 pl-2.5 text-sm font-bold shadow-sm">
      <Ring value={left / limit} size={26} stroke={5} track="var(--color-accent-soft)" />
      {format(c.minutesLeft, { n: left })}
    </p>
  );
}
