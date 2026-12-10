"use client";

import { Buddy } from "@/components/buddy/Buddy";
import { Sparkle, SPARKLE_GOLD, SPARKLE_VIOLET } from "@/components/buddy/Sparkle";
import { SpeechBubble } from "@/components/buddy/SpeechBubble";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import type { MockConversationState } from "@/hooks/useMockConversation";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { mayaLook, useStatusLine } from "./parts";

/** How many questions have been asked so far (the open one included). */
export function questionNumber(convo: MockConversationState) {
  return convo.turns.filter((turn) => turn.speaker === "tutor" && turn.focusPhrase).length;
}

/**
 * Maya on her hill, reacting to the conversation: she talks when she asks,
 * listens with you, thinks while we check, and cheers at the end. Her bubble
 * repeats the status line (the dock announces it, so this copy is hidden
 * from screen readers).
 */
export function Stage({ convo, compact, className }: { convo: MockConversationState; compact?: boolean; className?: string }) {
  const look = mayaLook(convo.status, convo.speaking);
  const line = useStatusLine(convo.status, convo.tutorName);

  return (
    <section
      aria-hidden="true"
      className={cx(
        "relative isolate overflow-clip rounded-3xl bg-[linear-gradient(160deg,var(--color-hero-from),var(--color-hero-to))] shadow-lg",
        compact ? "flex items-center gap-3 p-4" : "px-6 pt-6 pb-4",
        className,
      )}
    >
      <div className="absolute top-[60%] left-1/2 -z-10 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-glow)_55%,transparent),transparent)]" />
      {!compact && (
        <>
          <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 -z-10 h-[34%] w-full">
            <path d="M0 120C60 70 140 46 220 48C300 50 350 40 400 46V120Z" fill="var(--color-surface)" fillOpacity="0.7" />
          </svg>
          <Sparkle color={SPARKLE_GOLD} className="absolute top-[30%] left-[10%] w-6 animate-twinkle" />
          <Sparkle color={SPARKLE_VIOLET} className="absolute top-[16%] right-[12%] w-4 animate-twinkle [animation-delay:1s]" />
        </>
      )}

      {compact ? (
        <>
          <Buddy kind="maya" {...look} className="w-20 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-lg font-bold leading-snug">{line}</p>
            <Progress convo={convo} />
          </div>
        </>
      ) : (
        <>
          <SpeechBubble tail="bottom" className="relative mx-auto w-fit max-w-full px-5 py-3 text-center shadow-md">
            <p className="font-display text-xl font-bold leading-snug">{line}</p>
          </SpeechBubble>
          <Buddy
            kind="maya"
            {...look}
            className={cx("relative mx-auto mt-4 block w-[64%] max-w-[230px]", convo.status === "idle" && "animate-float")}
          />
        </>
      )}
    </section>
  );
}

function Progress({ convo, track = "bg-surface" }: { convo: MockConversationState; track?: string }) {
  const c = useLocale().t.conversation;
  const asked = questionNumber(convo);
  return (
    <div className="mt-2">
      <p className="font-display text-md font-bold">{format(c.questionOf, { n: Math.max(asked, 1), total: convo.questionTotal })}</p>
      <ol aria-hidden="true" className="mt-1.5 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${convo.questionTotal}, 1fr)` }}>
        {Array.from({ length: convo.questionTotal }, (_, i) => (
          <li key={i} className={cx("h-2.5 rounded-full", i < asked ? "bg-primary" : track)} />
        ))}
      </ol>
    </div>
  );
}

/** Desktop side panel: the goal, progress, phrases to reuse and fixes so far. */
export function SessionPanel({ convo, className }: { convo: MockConversationState; className?: string }) {
  const c = useLocale().t.conversation;
  const phrases = convo.turns.flatMap((turn) => (turn.speaker === "tutor" && turn.focusPhrase ? [turn.focusPhrase] : []));
  const fixes = convo.turns.flatMap((turn) =>
    turn.speaker === "learner" && turn.correction && !convo.typed[turn.id] ? turn.correction.changes : [],
  );
  const [before, after] = c.spaceHint.split("{key}");

  return (
    <section aria-labelledby="session-title" className={cx(cardClasses(), className)}>
      <h2 id="session-title" className="font-display text-2xl font-extrabold">
        {c.sessionPanel}
      </h2>

      <h3 className="mt-4 font-display text-md font-bold text-ink-muted">{c.goalTitle}</h3>
      <p className="mt-1 text-ink">{c.goal}</p>

      <div className="mt-4">
        <Progress convo={convo} track="bg-surface-2" />
      </div>

      <h3 className="mt-5 font-display text-md font-bold">{c.phrasesTitle}</h3>
      <p className="text-sm text-ink-muted">{c.phrasesNote}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {phrases.map((p) => (
          <li key={p} lang="en" className="rounded-full bg-pastel-butter px-3 py-1.5 text-md font-bold">
            {p}
          </li>
        ))}
      </ul>

      <h3 className="mt-5 font-display text-md font-bold">{c.fixesTitle}</h3>
      {fixes.length ? (
        <ul className="mt-2 flex flex-col gap-2">
          {fixes.map((f) => (
            <li key={f.from} lang="en" className="flex flex-wrap items-center gap-2 rounded-2xl bg-correction-soft px-3 py-2">
              <del className="text-ink-muted decoration-2">{f.from}</del>
              <Icon name="arrowRight" size={16} className="text-correction" />
              <span className="font-extrabold text-correction">{f.to}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-1 text-ink-muted">{c.fixesEmpty}</p>
      )}

      <p className="mt-5 hidden border-t-2 border-line pt-4 text-sm text-ink-muted lg:block">
        {before}
        <kbd className="rounded-md border-2 border-b-4 border-line bg-surface px-1.5 font-sans font-bold text-ink">{c.spaceKey}</kbd>
        {after}
      </p>
    </section>
  );
}
