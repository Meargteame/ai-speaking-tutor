"use client";

import Link from "next/link";
import { useState } from "react";
import { Buddy } from "@/components/buddy/Buddy";
import { Sparkle, SPARKLE_GOLD, SPARKLE_VIOLET } from "@/components/buddy/Sparkle";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import type { MockConversationState } from "@/hooks/useMockConversation";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { MicButton, isBusy, useStatusLine } from "./parts";

export type InputMode = "mic" | "type";

/** Phone: pinned to the bottom (sticky, never covers the last line). Desktop: the foot of the column. */
const dockFrame = "sticky bottom-0 z-10 pt-3 pb-[calc(var(--safe-bottom)+0.75rem)] lg:pb-6";

export function Dock({
  convo,
  mode,
  onMode,
  hintOpen,
  onHint,
}: {
  convo: MockConversationState;
  mode: InputMode;
  onMode: (m: InputMode) => void;
  hintOpen: boolean;
  onHint: () => void;
}) {
  const c = useLocale().t.conversation;
  const line = useStatusLine(convo.status, convo.tutorName);
  const busy = isBusy(convo.status);

  if (convo.status === "done") return <DonePanel convo={convo} />;
  if (convo.status === "mic-denied" && mode === "mic") return <MicBlockedPanel convo={convo} onType={() => onMode("type")} />;

  return (
    <div className={dockFrame}>
      <div className="mx-auto max-w-2xl rounded-2xl bg-dock p-4 shadow-float md:p-5">
        <p aria-live="polite" className="text-center font-display text-lg font-bold text-on-dock lg:sr-only">
          {line}
          {convo.status === "listening" && <span className="block text-md font-semibold text-ink-muted">{c.noRush}</span>}
        </p>
        {mode === "mic" ? (
          <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 lg:mt-0">
            <button
              type="button"
              onClick={() => onMode("type")}
              disabled={busy || convo.status === "listening"}
              className={cx(buttonClasses("soft", "md"), "justify-self-start")}
            >
              <Icon name="keyboard" size={20} />
              <span className="max-sm:sr-only">{c.type}</span>
            </button>
            <MicButton status={convo.status} onClick={convo.toggleMic} />
            <button
              type="button"
              onClick={onHint}
              aria-expanded={hintOpen}
              disabled={!convo.openQuestion?.hint || convo.status !== "idle"}
              className={cx(buttonClasses("soft", "md"), "justify-self-end")}
            >
              <Icon name="hint" size={20} />
              <span className="max-sm:sr-only">{c.hint}</span>
            </button>
          </div>
        ) : (
          <TypeBar disabled={busy} onSend={convo.submitText} onMic={() => onMode("mic")} />
        )}
      </div>
    </div>
  );
}

function TypeBar({ disabled, onSend, onMic }: { disabled: boolean; onSend: (text: string) => void; onMic: () => void }) {
  const c = useLocale().t.conversation;
  const [text, setText] = useState("");
  return (
    <form
      className="mt-3 flex items-center gap-2 lg:mt-0"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim() || disabled) return;
        onSend(text);
        setText("");
      }}
    >
      <button type="button" onClick={onMic} aria-label={c.useMic} className="inline-grid size-14 shrink-0 place-items-center rounded-full bg-primary-soft text-accent-ink transition-[filter] duration-fast hover:brightness-95">
        <Icon name="mic" size={22} />
      </button>
      <label htmlFor="typed-answer" className="sr-only">
        {c.typePlaceholder}
      </label>
      <input
        id="typed-answer"
        ref={(el) => el?.focus()}
        lang="en"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={c.typePlaceholder}
        autoComplete="off"
        className="min-h-14 min-w-0 flex-1 rounded-full border-2 border-line bg-surface px-5 text-lg text-ink outline-none placeholder:text-ink-muted focus:border-primary"
      />
      <button type="submit" disabled={!text.trim() || disabled} className={cx(buttonClasses("primary", "lg"), "shrink-0")}>
        <Icon name="send" size={20} />
        <span className="max-sm:sr-only">{c.send}</span>
      </button>
    </form>
  );
}

function MicBlockedPanel({ convo, onType }: { convo: MockConversationState; onType: () => void }) {
  const c = useLocale().t.conversation;
  return (
    <div className={dockFrame}>
      <section
        aria-labelledby="mic-blocked-title"
        className="mx-auto flex max-w-2xl flex-col gap-4 rounded-2xl bg-dock p-5 shadow-float sm:flex-row sm:items-start md:p-6"
      >
        <Buddy kind="maya" mood="worried" className="w-20 shrink-0 self-center sm:w-24 sm:self-start" />
        <div className="min-w-0">
          <h2 id="mic-blocked-title" aria-live="polite" className="font-display text-2xl font-extrabold">
            {c.micBlockedTitle}
          </h2>
          <p className="mt-1 text-ink">{c.micBlockedBody}</p>
          <ul className="mt-3 flex flex-col gap-2 text-md text-ink-muted">
            <li className="rounded-2xl bg-surface-2 px-4 py-2.5 lg:hidden">{c.micStepSafari}</li>
            <li className="rounded-2xl bg-surface-2 px-4 py-2.5 lg:hidden">{c.micStepChrome}</li>
            <li className="hidden rounded-2xl bg-surface-2 px-4 py-2.5 lg:block">{c.micStepChromeDesktop}</li>
            <li className="hidden rounded-2xl bg-surface-2 px-4 py-2.5 lg:block">{c.micStepSafariDesktop}</li>
          </ul>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={convo.toggleMic} className={buttonClasses("primary", "lg")}>
              <Icon name="mic" size={22} />
              {c.tryAgain}
            </button>
            <button type="button" onClick={onType} className={buttonClasses("soft", "lg")}>
              <Icon name="keyboard" size={22} />
              {c.typeInstead}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function DonePanel({ convo }: { convo: MockConversationState }) {
  const c = useLocale().t.conversation;
  return (
    <div className={dockFrame}>
      <section
        aria-labelledby="done-title"
        className="relative isolate mx-auto flex max-w-2xl flex-col items-center gap-4 overflow-clip rounded-2xl bg-[linear-gradient(160deg,var(--color-hero-from),var(--color-hero-to))] p-6 text-center shadow-float sm:flex-row sm:text-left md:p-7"
      >
        <Sparkle color={SPARKLE_GOLD} className="absolute top-4 left-5 w-5 animate-twinkle" />
        <Sparkle color={SPARKLE_VIOLET} className="absolute right-6 bottom-5 w-4 animate-twinkle [animation-delay:0.8s]" />
        <Buddy kind="maya" mood="grin" pose="cheer" prop="medal" fx="sparkle" className="w-28 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 id="done-title" aria-live="polite" className="font-display text-3xl font-extrabold leading-tight">
            {c.doneTitle}
          </h2>
          <p className="mt-1 text-lg text-ink-muted">{format(c.doneBody, { n: convo.sessionMinutes })}</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Link href="/report" className={buttonClasses("primary", "lg")}>
              {c.seeReport}
              <Icon name="arrowRight" size={20} />
            </Link>
            <button type="button" onClick={convo.reset} className={buttonClasses("secondary", "lg")}>
              <Icon name="replay" size={20} />
              {c.startOver}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
