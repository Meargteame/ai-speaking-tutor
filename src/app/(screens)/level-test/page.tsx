import type { Metadata } from "next";
import { LevelTestScreen } from "@/components/onboarding/LevelTestScreen";

export const metadata: Metadata = { title: "Voice level test" };

export default function Page() {
  return <LevelTestScreen />;
}
