"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useState } from "react";
import type { Speed } from "@/components/home/moods";
import { pageClass } from "@/components/layout/AppNav";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { useMockConversation, type ConversationStatus } from "@/hooks/useMockConversation";
import { cx } from "@/lib/cx";
import { format } from "@/lib/i18n/format";
import { scenarios } from "@/lib/mock/data";
import { Dock, type InputMode } from "./Dock";
import { InfoChip, MinutesPill, SpeedChip } from "./parts";
import { SessionPanel, Stage } from "./SessionPanel";
import { Transcript } from "./Transcript";

const statuses: ConversationStatus[] = ["idle", "listening", "processing", "tutor-thinking", "mic-denied", "done"];
const isStatus = (v: string | null): v is ConversationStatus => !!v && (statuses as string[]).includes(v);

/**
 * The live conversation. Desktop: an app layout that fits the window, with
 * Maya and the session on the left and the transcript plus mic dock on the
 * right. Phone: the page scrolls between a sticky header (speed, level,
 * progress always visible) and a sticky mic dock near the thumb.
 *
 * Design review: add ?state=listening | processing | tutor-thinking |
 * mic-denied | done to the URL to jump to that state.
 */
export function ConversationScreen() {
  const convo = useMockConversation();
  const { t } = useLocale();
  const c = t.conversation;
  const [speed, setSpeed] = useState<Speed>("slow");
  const [mode, setMode] = useState<InputMode>("mic");
  const [hintFor, setHintFor] = useState<string | null>(null);
  const { preview, toggleMic, openQuestion } = convo;
  const hintOpen = !!openQuestion && hintFor === openQuestion.id;
  const toggleHint = () => openQuestion && setHintFor(hintOpen ? null : openQuestion.id);
  const scenario = scenarios.find((s) => s.id === "job-interview") ?? scenarios[0];

  useEffect(() => {
    const state = new URLSearchParams(window.location.search).get("state");
    if (isStatus(state)) preview(state);
  }, [preview]);

  // Space starts and stops speaking (not while typing or on another control).
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.code !== "Space" || e.repeat || mode === "type") return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, button, a, [contenteditable]")) return;
    e.preventDefault();
    toggleMic();
  });
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey(e);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const chips = (
    <>
      <SpeedChip speed={speed} onChange={setSpeed} />
      <InfoChip icon="level" label={c.level} value={convo.level} />
    </>
  );

  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <header className="sticky top-0 z-20 bg-bg/90 pt-safe backdrop-blur-md lg:static lg:bg-transparent lg:backdrop-blur-none">
        <div className={cx(pageClass, "flex items-center gap-3 py-3 lg:h-[88px] lg:py-0")}>
          <Link
            href="/home"
            aria-label={t.common.back}
            className="grid size-tap shrink-0 place-items-center rounded-full bg-surface text-accent-ink shadow-sm transition-colors duration-fast hover:bg-primary-soft"
          >
            <Icon name="back" size={22} />
          </Link>
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-display text-xl font-extrabold leading-tight lg:text-3xl">
              {t.scenarios[scenario.key].title}
            </h1>
            <p className="truncate text-sm font-semibold text-ink-muted lg:text-md">
              {format(c.withTutor, { name: convo.tutorName })}
            </p>
          </div>
          <div className="hidden items-center gap-2 lg:flex">{chips}</div>
          <MinutesPill left={convo.minutesLeft} limit={convo.minutesLimit} />
        </div>
        <div className={cx(pageClass, "flex gap-2 overflow-x-auto pb-3 lg:hidden")}>
          {chips}
        </div>
      </header>

      <div className={cx(pageClass, "grid flex-1 gap-6 lg:min-h-0 lg:grid-cols-12")}>
        <aside className="hidden lg:col-span-4 lg:flex lg:min-h-0 lg:flex-col lg:gap-5 lg:overflow-y-auto lg:pb-6">
          <Stage convo={convo} />
          <SessionPanel convo={convo} />
        </aside>
        <main className="flex min-w-0 flex-col lg:col-span-8 lg:min-h-0">
          <div className="flex-1 lg:min-h-0 lg:overflow-y-auto lg:pr-2">
            <Stage convo={convo} compact className="mt-2 mb-6 lg:hidden" />
            <Transcript convo={convo} hintOpen={hintOpen} className="pb-4 lg:pt-2" />
          </div>
          <Dock convo={convo} mode={mode} onMode={setMode} hintOpen={hintOpen} onHint={toggleHint} />
        </main>
      </div>
    </div>
  );
}
