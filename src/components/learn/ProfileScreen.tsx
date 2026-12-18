"use client";

import Link from "next/link";
import { Buddy } from "@/components/buddy/Buddy";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { useCourse } from "@/lib/progressStore";
import { AppPage, Avatar, Chip, panel } from "./ui";

/** The learner's page: who they are, what they have done, what they are working on. */
export function ProfileScreen() {
  const { units, progress, today, goal } = useCourse();
  const { meta: course } = useActiveCourse();
  const { name, signedIn } = useAccount();
  const premium = usePremium();
  const done = units.filter((u) => u.status === "done");
  const stats = [
    { icon: "flame" as const, n: `${progress.streak}`, l: "day streak" },
    { icon: "mic" as const, n: `${progress.minutesSpoken}`, l: "minutes practised" },
    { icon: "book" as const, n: `${progress.phrasesLearned}`, l: "phrases learned" },
    { icon: "target" as const, n: `${progress.checkpointsPassed}`, l: "checkpoints passed" },
  ];
  return (
    <AppPage current="profile" wide>
      <section className={cx(panel, "relative overflow-hidden")} aria-labelledby="who">
        <span aria-hidden="true" className="halftone-corner" />
        <div className="relative flex flex-wrap items-center gap-6">
          <Avatar size={104} />
          <div className="min-w-[15rem] flex-1">
            <h1 id="who" className="font-display text-4xl tracking-[-0.02em]">{name ?? "Guest"}</h1>
            {premium && <p className="mt-1"><span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-sm font-bold text-warning">★ Premium</span></p>}
            <p className="mt-1 text-ink-muted">Learning {course.language} · {course.level} beginner{signedIn ? "" : " · progress saved on this device only"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip tone="blue">Goal: {goal === "abroad" ? "Moving abroad" : goal === "exam" ? "An exam" : goal.charAt(0).toUpperCase() + goal.slice(1)}</Chip>
              <Chip>{today.goal} minutes a day</Chip>
              <Chip>Speaks {course.forSpeakers}</Chip>
            </div>
          </div>
          <Link href="/settings" className={buttonClasses("secondary", "xl")}><Icon name="settings" size={20} /> Edit profile</Link>
        </div>
      </section>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <section key={s.l} className={cx(panel, "flex items-center gap-4 p-5")}>
            <ClayIcon name={s.icon} size={52} />
            <div><p className="font-display text-3xl leading-none">{s.n}</p><p className="mt-1 text-ink-muted">{s.l}</p></div>
          </section>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <section className={cx(panel, "lg:col-span-7")} aria-labelledby="cando">
          <h2 id="cando" className="font-display text-2xl">Things I can do in {course.language}</h2>
          <ul className="mt-4 grid gap-2">
            {done.map((u) => (
              <li key={u.id} className="flex items-center gap-3 rounded-xl bg-success-soft px-4 py-3 text-success"><Icon name="check" size={18} strokeWidth={2.75} />“{u.canDo}”</li>
            ))}
            {units.filter((u) => u.status !== "done").slice(0, 2).map((u) => (
              <li key={u.id} className="flex items-center gap-3 rounded-xl bg-surface-2 px-4 py-3 text-ink-muted"><Icon name="lock" size={16} />Next: “{u.canDo}”</li>
            ))}
          </ul>
          <Link href="/progress" className={cx(buttonClasses("secondary", "lg"), "mt-5")}>See all progress</Link>
        </section>

        <section className={cx(panel, "relative overflow-hidden lg:col-span-5")} aria-labelledby="mem" style={{ background: "var(--color-primary-soft)" }}>
          <h2 id="mem" className="font-display text-2xl">Your review</h2>
          <p className="mt-1 max-w-[70%] text-ink">{today.dueReview ? `${today.dueReview} phrase${today.dueReview > 1 ? "s are" : " is"} due today.` : progress.phrasesLearned ? "Nothing due today. Phrases come back just before you’d forget them." : "Finish a lesson and its phrases arrive here."}</p>
          <Link href="/review" className={cx(buttonClasses("primary", "lg"), "mt-4")}>Open review</Link>
          <div style={{ position: "absolute", right: 8, bottom: 0, width: 96 }}><Buddy kind="maya" mood="smile" pose="wave" /></div>
        </section>
      </div>
    </AppPage>
  );
}
