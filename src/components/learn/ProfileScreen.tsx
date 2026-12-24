"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { useActiveCourse } from "@/lib/courseStore";
import { useAccount } from "@/lib/account";
import { usePremium } from "@/lib/premium";
import { useCourse } from "@/lib/progressStore";
import { AppPage, Avatar, greenFill, yellowFill } from "./ui";

/** A white tag on the purple header. */
const tag = "rounded-md bg-[#ffffff] px-3 py-1 text-[14px] font-bold text-[#4a24a6]";
/** The header’s solid purple; its button stands on a deeper purple chin. Inline, to win over data-theme’s own tokens. */
const purpleFill = { background: "#6a3fd8", color: "#ffffff", "--color-line": "#3f2196" } as CSSProperties;

/** The learner's page: who they are, what they have done, what they are working on. */
export function ProfileScreen() {
  const { units, progress, today, goal } = useCourse();
  const { meta: course } = useActiveCourse();
  const { name, signedIn } = useAccount();
  const premium = usePremium();
  // The latest two done and the next two, so the page stays one window tall. Progress lists them all.
  const done = units.filter((u) => u.status === "done").slice(-2);
  const next = units.filter((u) => u.status !== "done").slice(0, 2);
  const stats = [
    { n: progress.streak, l: "day streak", color: "bg-[#f5b301] text-[#23193f]" },
    { n: progress.minutesSpoken, l: "minutes practiced", color: "bg-[#c2481b] text-[#ffffff]" },
    { n: progress.phrasesLearned, l: "phrases learned", color: "bg-[#12805a] text-[#ffffff]" },
    { n: progress.checkpointsPassed, l: "checkpoints passed", color: "bg-[#6a3fd8] text-[#ffffff]" },
  ];
  return (
    <AppPage current="profile" wide fit>
      {/* One window tall on a computer. Flat, solid-color boxes; only the buttons stand on a chin. */}
      <div className="flex h-full flex-col justify-center gap-4 [&_.border-line]:border-transparent short:gap-3">
        <section data-theme="light" className="relative overflow-hidden rounded-md p-6 sm:pr-44 short:p-4 short:sm:pr-44" style={purpleFill} aria-labelledby="who">
          <div className="flex flex-wrap items-center gap-5">
            <Avatar size={88} />
            <div className="min-w-[14rem] flex-1">
              <h1 id="who" className="font-display text-4xl leading-tight font-bold">{name ?? "Guest"}</h1>
              <p>Learning {course.language} · {course.level} beginner{signedIn ? "" : " · saved on this device only"}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {premium && <span className={tag}>★ Premium</span>}
                <span className={tag}>Goal: {goal === "abroad" ? "Moving abroad" : goal === "exam" ? "An exam" : goal.charAt(0).toUpperCase() + goal.slice(1)}</span>
                <span className={tag}>{today.goal} minutes a day</span>
                <span className={tag}>Speaks {course.forSpeakers}</span>
              </div>
            </div>
            <Link href="/settings" className={buttonClasses("secondary", "lg")}><Icon name="settings" size={20} /> Edit profile</Link>
          </div>
          <Image src="/cast/maya-happy.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized className="pointer-events-none absolute right-3 bottom-2 hidden h-36 w-36 object-contain object-bottom select-none sm:block" />
        </section>

        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 short:gap-3">
          {stats.map((s) => (
            <li key={s.l} className={cx("rounded-md p-5 short:p-3", s.color)}>
              <p className="font-display text-4xl leading-none font-bold short:text-3xl">{s.n}</p>
              <p className="mt-1 font-bold">{s.l}</p>
            </li>
          ))}
        </ul>

        <div className="grid items-start gap-4 lg:grid-cols-12">
          <section data-theme="light" className="rounded-md p-5 lg:col-span-7 short:p-4" style={greenFill} aria-labelledby="cando">
            <h2 id="cando" className="font-display text-2xl font-bold">Things I can do in {course.language}</h2>
            <ul className="mt-3 grid gap-2">
              {done.map((u) => (
                <li key={u.id} className="flex items-center gap-3 rounded-md bg-surface px-4 py-2.5 font-bold text-success"><Icon name="check" size={18} strokeWidth={2.75} />{u.canDo}</li>
              ))}
              {next.map((u) => (
                <li key={u.id} className="flex items-center gap-3 rounded-md bg-surface px-4 py-2.5 text-ink-muted"><Icon name="lock" size={16} />Next: {u.canDo}</li>
              ))}
            </ul>
            <Link href="/progress" className={cx(buttonClasses("secondary", "lg"), "mt-4 short:mt-3")}>See all progress</Link>
          </section>

          <section data-theme="light" className="rounded-md p-5 text-center lg:col-span-5 short:p-4" style={yellowFill} aria-labelledby="mem">
            <h2 id="mem" className="font-display text-2xl font-bold">Your review</h2>
            <p className="mt-1">{today.dueReview ? `${today.dueReview} phrase${today.dueReview > 1 ? "s are" : " is"} due today.` : progress.phrasesLearned ? "Nothing due today." : "Finish a lesson and its phrases arrive here."}</p>
            <Image src="/cast/momo-ready.webp" alt="" aria-hidden="true" width={512} height={512} unoptimized className="mx-auto mt-2 h-32 w-auto select-none short:h-20" />
            <Link href="/review" className={cx(buttonClasses("primary", "lg"), "mt-3")}>Open review</Link>
          </section>
        </div>
      </div>
    </AppPage>
  );
}
