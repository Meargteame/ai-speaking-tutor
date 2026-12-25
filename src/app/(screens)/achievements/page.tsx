import type { Metadata } from "next";
import { AchievementsScreen } from "@/components/learn/AchievementsScreen";

export const metadata: Metadata = { title: "Trophies" };

export default function Page() {
  return <AchievementsScreen />;
}
