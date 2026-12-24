"use client";

import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { ClayIcon, type ClayIconName } from "@/components/ui/ClayIcon";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { useCourse } from "@/lib/progressStore";
import { AppPage, Avatar, panel, Tick } from "./ui";

const tag = "rounded-sm bg-primary-soft px-3 py-0.5 text-[15px] font-bold text-accent-ink";

/** The learner's page: who they are, what they have done, what they are working on. */
export function ProfileScreen() {
  const { units, progress, today, goal } = useCourse();
  const { meta: course } = useActiveCourse();
  const { name, signedIn } = useAccount();
  const premium = usePremium();
  // The latest two done and the next two. Progress lists them all.
  const done = units.filter((u) => u.status === "done").slice(-2);
  const next = units.filter((u) => u.status !== "done").slice(0, 2);
  const stats: { icon: ClayIconName; n: number; l: string }[] = [
    { icon: "flame", n: progress.streak, l: "day streak" },
    { icon: "mic", n: progress.minutesSpoken, l: "minutes practiced" },
    { icon: "book", n: progress.phrasesLearned, l: "phrases learned" },
    { icon: "target", n: progress.checkpointsPassed, l: progress.checkpointsPassed === 1 ? "checkpoint passed" : "checkpoints passed" },
  ];
  return (
    <AppPage current="profile" wide fit>
      <div className="grid gap-5 lg:gap-6">
        <section className={cx(panel, "flex flex-wrap items-center gap-5 sm:gap-6")} aria-labelledby="who">
          <Avatar size={104} />
          <div className="min-w-[14rem] flex-1">
            <h1 id="who" className="font-display text-4xl">{name ?? "Guest"}</h1>
            <p className="text-lg text-ink-muted">Learning {course.language} · {course.level} beginner{signedIn ? "" : " · saved on this device only"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {premium && <span className={tag}>★ Premium</span>}
              <span className={tag}>Goal: {goal === "abroad" ? "Moving abroad" : goal === "exam" ? "An exam" : goal.charAt(0).toUpperCase() + goal.slice(1)}</span>
              <span className={tag}>{today.goal} minutes a day</span>
              <span className={tag}>Speaks {course.forSpeakers}</span>
            </div>
          </div>
          <Link href="/settings" className={buttonClasses("secondary", "lg")}><Icon name="settings" size={20} /> Edit profile</Link>
        </section>

        <ul className="grid grid-cols-2 gap-4 px-1 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.l} className="flex items-center gap-3">
              <ClayIcon name={s.icon} size={48} />
              <span><span className="block font-display text-3xl leading-none">{s.n}</span><span className="block leading-tight text-ink-muted">{s.l}</span></span>
            </li>
          ))}
        </ul>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
          <section className={panel} aria-labelledby="cando">
            <h2 id="cando" className="font-display text-2xl">Things I can do in {course.language}</h2>
            <ul className="mt-2 divide-y-2 divide-rule">
              {done.map((u) => (
                <li key={u.id} className="flex items-center gap-3 py-3"><Tick ok /><span><span className="block font-bold">{u.canDo}</span><span className="block text-sm text-ink-muted">Unit {u.id}</span></span></li>
              ))}
              {next.map((u) => (
                <li key={u.id} className="flex items-center gap-3 py-3 text-ink-muted"><Tick /><span><span className="block">{u.canDo}</span><span className="block text-sm">Coming up, Unit {u.id}</span></span></li>
              ))}
            </ul>
            <Link href="/progress" className={cx(buttonClasses("secondary", "lg"), "mt-4")}>See all progress</Link>
          </section>

          <section className={cx(panel, "text-center")} aria-labelledby="mem">
            <Image src="/cast/momo-ready.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" className="mx-auto h-36 w-auto select-none" />
            <h2 id="mem" className="mt-2 font-display text-2xl">{today.dueReview ? `${today.dueReview} phrase${today.dueReview > 1 ? "s" : ""} due` : "Your review"}</h2>
            <p className="mt-1 text-ink-muted">{today.dueReview ? "Say them out loud with Momo." : progress.phrasesLearned ? "Nothing due today." : "Finish a lesson and its phrases arrive here."}</p>
            <Link href="/review" className={cx(buttonClasses("primary", "lg", true), "mt-4")}>Open review</Link>
          </section>
        </div>
      </div>
    </AppPage>
  );
}
