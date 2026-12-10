"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { DiffText } from "@/components/home/TopFixCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import type { MockConversationState } from "@/hooks/useMockConversation";
import { diffWords } from "@/lib/diff";
import { format } from "@/lib/i18n/format";
import type { LearnerTurn, TutorTurn } from "@/lib/mock/types";
import { Spinner, Waveform, mayaLook } from "./parts";

/** Highlight the reusable phrase of a question (the learner can echo it). */
function withFocusPhrase(text: string, phrase?: string) {
  const at = phrase ? text.toLowerCase().indexOf(phrase.toLowerCase()) : -1;
  if (!phrase || at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-md bg-pastel-butter px-1 text-ink">{text.slice(at, at + phrase.length)}</mark>
      {text.slice(at + phrase.length)}
    </>
  );
}

function InlineAction({ icon, onClick, children, expanded }: { icon: IconName; onClick: () => void; children: ReactNode; expanded?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className="inline-flex min-h-tap items-center gap-1.5 rounded-full px-3 font-display text-md font-bold text-accent-ink transition-colors duration-fast hover:bg-primary-soft"
    >
      <Icon name={icon} size={18} />
      {children}
    </button>
  );
}

function TutorAvatar({ convo, live }: { convo: MockConversationState; live?: boolean }) {
  const look = live ? mayaLook(convo.status, convo.speaking) : null;
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[linear-gradient(160deg,var(--color-hero-from),var(--color-hero-to))] shadow-sm">
      <Buddy kind="maya" mood={look?.mood ?? "smile"} blink={!!live} className="w-9" />
    </span>
  );
}

function TutorBubble({ turn, convo }: { turn: TutorTurn; convo: MockConversationState }) {
  return (
    <li className="flex items-end gap-3">
      <TutorAvatar convo={convo} />
      <p lang="en" className="max-w-[85%] rounded-bubble rounded-bl-md bg-surface px-4 py-3 text-lg shadow-sm">
        {turn.text}
      </p>
    </li>
  );
}

/** The open question: the biggest text on screen, with replay and a hint. */
function CurrentQuestion({
  turn,
  convo,
  hintOpen,
}: {
  turn: TutorTurn;
  convo: MockConversationState;
  hintOpen: boolean;
}) {
  const c = useLocale().t.conversation;
  return (
    <li className="flex items-start gap-3">
      <TutorAvatar convo={convo} live />
      <div className="min-w-0 flex-1">
        <p className="font-display text-md font-bold text-accent-ink">{format(c.tutorAsks, { name: convo.tutorName })}</p>
        <div className="mt-1.5 rounded-bubble rounded-tl-md bg-surface px-5 py-4 shadow-md md:px-6 md:py-5">
          <p lang="en" className="font-display text-2xl font-bold leading-snug md:text-3xl md:leading-snug">
            {withFocusPhrase(turn.text, turn.focusPhrase)}
          </p>
        </div>
        <div className="mt-1 flex flex-wrap gap-1">
          <InlineAction icon="replay" onClick={convo.replay}>
            {c.replay}
          </InlineAction>
        </div>
        {hintOpen && turn.hint && (
          <p className="mt-2 rounded-2xl border-2 border-dashed border-pastel-butter-2 bg-pastel-butter px-4 py-3">
            <span className="block text-sm font-bold text-ink-muted">{c.hintIntro}</span>
            <span lang="en" className="font-display text-xl font-bold">
              {turn.hint}
            </span>
          </p>
        )}
      </div>
    </li>
  );
}

/** What we heard first (so it can be checked), then the better way. */
function LearnerTurnView({ turn, convo, isLast }: { turn: LearnerTurn; convo: MockConversationState; isLast: boolean }) {
  const c = useLocale().t.conversation;
  const typed = convo.typed[turn.id];
  const heard = typed ?? turn.heard;
  const correction = typed ? null : turn.correction;
  const diff = correction ? diffWords(heard, correction.corrected) : null;

  return (
    <li className="flex flex-col items-end gap-2">
      <div className="flex max-w-[90%] flex-col items-end md:max-w-[80%]">
        <p className="font-display text-md font-bold text-ink-muted">{typed ? c.youWrote : c.weHeard}</p>
        <p lang="en" className="mt-1.5 rounded-bubble rounded-br-md bg-bubble-learner px-4 py-3 text-lg">
          {diff ? <DiffText parts={diff.heard} /> : heard}
        </p>
        {isLast && convo.canSayAgain && !typed && (
          <InlineAction icon="mic" onClick={convo.sayAgain}>
            {c.sayAgain}
          </InlineAction>
        )}
      </div>

      {correction && diff ? (
        <div className="w-full max-w-[90%] rounded-card bg-correction-soft p-4 md:max-w-[80%] md:p-5">
          <p className="flex items-center gap-2 font-display text-md font-bold text-correction">
            <Icon name="sparkle" size={18} />
            {c.naturalWay}
          </p>
          <p lang="en" className="mt-1.5 font-display text-xl font-bold leading-snug md:text-2xl">
            <DiffText parts={diff.better} />
          </p>
          <p lang="en" className="mt-2 text-ink">
            {correction.tip}
          </p>
          <div className="-ml-3 mt-1">
            <InlineAction icon="play" onClick={convo.replay}>
              {c.hearIt}
            </InlineAction>
          </div>
        </div>
      ) : (
        !typed && (
          <p className="inline-flex items-center gap-2 rounded-full bg-success-soft py-2 pr-4 pl-3 font-bold text-success">
            <Icon name="check" size={18} strokeWidth={2.5} />
            {c.soundsNatural}
          </p>
        )
      )}
    </li>
  );
}

export function Transcript({
  convo,
  hintOpen,
  className,
}: {
  convo: MockConversationState;
  hintOpen: boolean;
  className?: string;
}) {
  const c = useLocale().t.conversation;
  const endRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const { turns, status, openQuestion } = convo;

  // Keep the newest line in view (skip the first render).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    endRef.current?.scrollIntoView({ block: "end", behavior: reduce ? "auto" : "smooth" });
  }, [turns.length, status]);

  const lastLearnerIndex = turns.findLastIndex((turn) => turn.speaker === "learner");

  return (
    <div className={className}>
      <ol className="flex flex-col gap-6">
        {turns.map((turn, i) =>
          turn.speaker === "tutor" ? (
            turn === openQuestion ? (
              <CurrentQuestion key={turn.id} turn={turn} convo={convo} hintOpen={hintOpen} />
            ) : (
              <TutorBubble key={turn.id} turn={turn} convo={convo} />
            )
          ) : (
            <LearnerTurnView key={turn.id} turn={turn} convo={convo} isLast={i === lastLearnerIndex} />
          ),
        )}

        {(status === "listening" || status === "processing") && (
          <li className="flex flex-col items-end">
            <p className="inline-flex items-center gap-3 rounded-bubble rounded-br-md bg-bubble-learner px-5 py-3 font-display text-lg font-bold">
              {status === "listening" ? <Waveform bars={7} className="h-6" /> : <Spinner className="size-5 text-accent-ink" />}
              {status === "listening" ? c.noRush : c.checking}
            </p>
          </li>
        )}
        {status === "tutor-thinking" && (
          <li className="flex items-end gap-3">
            <TutorAvatar convo={convo} live />
            <p className="flex items-center gap-1.5 rounded-bubble rounded-bl-md bg-surface px-5 py-4 shadow-sm">
              <span className="sr-only">{format(c.thinking, { name: convo.tutorName })}</span>
              {[0, 1, 2].map((d) => (
                <span key={d} aria-hidden="true" className="size-2.5 animate-dot rounded-full bg-accent-ink" style={{ animationDelay: `${d * 0.18}s` }} />
              ))}
            </p>
          </li>
        )}
      </ol>
      <div ref={endRef} className="h-px scroll-mb-56 lg:scroll-mb-6" />
    </div>
  );
}
