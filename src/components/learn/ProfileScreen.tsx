"use client";

import Image from "next/image";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { useCourse } from "@/lib/progressStore";
import { Stage, StagePage, Tick } from "./ui";

/** The learner's page: who they are, what they have done, what they are working on. */
export function ProfileScreen() {
  const { units, progress, today, goal } = useCourse();
  const { meta: course } = useActiveCourse();
  const { name, signedIn } = useAccount();
  const premium = usePremium();
  // The latest two done and the next one. Progress lists them all.
  const done = units.filter((u) => u.status === "done").slice(-2);
  const next = units.filter((u) => u.status !== "done").slice(0, 1);
  const goalName = goal === "abroad" ? "Moving abroad" : goal === "exam" ? "An exam" : goal.charAt(0).toUpperCase() + goal.slice(1);
  const stats = [
    { n: progress.streak, l: "day streak" },
    { n: progress.minutesSpoken, l: "minutes practiced" },
    { n: progress.phrasesLearned, l: "phrases learned" },
    { n: progress.checkpointsPassed, l: progress.checkpointsPassed === 1 ? "checkpoint passed" : "checkpoints passed" },
  ];
  return (
    <StagePage current="profile" stage={
      <Stage art="maya-happy">
        <h1 className={cx("font-display leading-[0.95] tracking-[-0.03em] break-words", (name ?? "").length > 9 ? "text-3xl lg:text-5xl" : "text-5xl lg:text-8xl short:lg:text-7xl")}>{name ?? "Guest"}</h1>
        <p className="mt-2 lg:mt-4 lg:text-xl">Learning {course.language}, {course.level} beginner</p>
        <p className="lg:text-xl">Goal: {goalName}, {today.goal} minutes a day</p>
        <p className="hidden lg:block lg:text-xl">Speaks {course.forSpeakers}</p>
        {premium && <p className="font-bold lg:text-xl">★ Premium</p>}
        {!signedIn && <p className="mt-1 text-[15px]">Saved on this device only</p>}
        <Link href="/settings" className={cx(buttonClasses("secondary", "lg"), "mt-3 lg:mt-5")}><Icon name="settings" size={20} /> Edit profile</Link>
      </Stage>
    }>
      <div className="grid gap-9">
        <dl className="grid grid-cols-2 gap-x-5 gap-y-6">
          {stats.map((s) => (
            <div key={s.l} className="flex flex-col-reverse justify-end">
              <dt className="text-ink-muted sm:text-lg">{s.l}</dt>
              <dd className="font-display text-5xl leading-none lg:text-6xl">{s.n}</dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="cando">
          <h2 id="cando" className="font-display text-2xl lg:text-3xl">Things I can do in {course.language}</h2>
          <ul className="mt-1 divide-y-2 divide-line">
            {done.map((u) => <li key={u.id} className="flex items-center gap-3 py-3 font-bold"><Tick ok />{u.canDo}</li>)}
            {next.map((u) => <li key={u.id} className="flex items-center gap-3 py-3"><Tick /><span>Next: {u.canDo}</span></li>)}
          </ul>
          <Link href="/progress" className="mt-1 inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4">See all progress</Link>
          <Link href="/achievements" className="mt-1 ml-5 inline-flex min-h-11 items-center font-bold text-accent-ink underline underline-offset-4">My trophies</Link>
        </section>

        <section className="flex flex-wrap items-center gap-x-5 gap-y-3" aria-labelledby="mem">
          <Image src="/cast/momo-ready.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized loading="eager" className="h-auto w-24 shrink-0 select-none sm:w-28" />
          <div className="min-w-[10rem] flex-1">
            <h2 id="mem" className="font-display text-2xl lg:text-3xl">{today.dueReview ? `${today.dueReview} phrase${today.dueReview > 1 ? "s" : ""} due` : "Your review"}</h2>
            <p className="text-ink-muted">{today.dueReview ? "Say them out loud with Momo." : progress.phrasesLearned ? "Nothing due today." : "Finish a lesson and its phrases arrive here."}</p>
          </div>
          <Link href="/review" className={buttonClasses("primary", "xl")}>Open review</Link>
        </section>
      </div>
    </StagePage>
  );
}
