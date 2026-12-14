"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { Button, buttonClasses } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { useInstall } from "@/lib/install";
import { GUEST_LESSON_LIMIT } from "@/lib/progressStore";
import { panel } from "./ui";

/** Shown to a guest who has used up the free lessons. */
export function SignUpWall({ next = "/lesson" }: { next?: string }) {
  const q = `?next=${encodeURIComponent(next)}`;
  return (
    <section className={cx(panel, "text-center")}>
      <Buddy kind="maya" mood="grin" pose="wave" className="mx-auto w-32" />
      <h1 className="mt-4 font-display text-4xl text-balance">You’ve finished your {GUEST_LESSON_LIMIT} free lessons</h1>
      <p className="mx-auto mt-2 max-w-[32rem] text-lg text-ink-muted">Create a free account to keep going. Your streak, your phrases and your place in the course come with you.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={`/sign-up${q}`} className={buttonClasses("primary", "xl")}>Create a free account</Link>
        <Link href={`/sign-in${q}`} className={buttonClasses("secondary", "xl")}>I have an account</Link>
      </div>
    </section>
  );
}

/** A small card offering to install the app. Hidden once installed, dismissed, or when the browser can't install. */
export function InstallCard({ className }: { className?: string }) {
  const { state, dismissed, install, dismiss } = useInstall();
  if (dismissed || state === "installed" || state === "unavailable") return null;
  return (
    <section className={cx(panel, "flex flex-wrap items-center gap-4 p-5 text-left", className)}>
      <Buddy kind="maya" mood="smile" className="w-14 shrink-0" />
      <div className="min-w-[12rem] flex-1">
        <h2 className="font-display text-xl">Put Talkly on your home screen</h2>
        <p className="text-ink-muted">One tap to your daily lesson, full screen, like any other app.</p>
      </div>
      <div className="flex gap-2">
        {state === "ready"
          ? <Button size="lg" onClick={() => { void install(); }}>Install</Button>
          : <Link href="/install" className={buttonClasses("primary", "lg")}>Show me how</Link>}
        <Button variant="ghost" size="lg" onClick={dismiss}>Not now</Button>
      </div>
    </section>
  );
}
