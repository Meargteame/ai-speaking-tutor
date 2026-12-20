"use client";

import { useState } from "react";
import { AppHeader, TabBar, pageClass } from "@/components/layout/AppNav";
import { cx } from "@/lib/cx";
import { CheckIn } from "./CheckIn";
import { HomeHero } from "./HomeHero";
import type { Mood } from "./moods";
import { PremiumCard } from "./PremiumCard";
import { ScenarioGrid } from "./ScenarioGrid";
import { TopFixCard } from "./TopFixCard";
import { WeekCard } from "./WeekCard";

/**
 * Home, in reading order: greeting and today's session → how you feel (sets
 * the speed) → your week and minutes → scenarios → last top fix → premium.
 */
export function HomeScreen() {
  const [mood, setMood] = useState<Mood>("okay");

  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader current="learn" />
      <main className={cx(pageClass, "pb-8 lg:pb-20")}>
        <HomeHero mood={mood} />
        <div className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          <CheckIn mood={mood} onMood={(m) => m && setMood(m)} className="lg:col-span-7" />
          <WeekCard className="lg:col-span-5" />
        </div>
        <ScenarioGrid />
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <TopFixCard className="lg:col-span-7" />
          <PremiumCard className="lg:col-span-5" />
        </div>
      </main>
      <TabBar current="learn" />
    </div>
  );
}
