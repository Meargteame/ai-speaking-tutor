import type { Metadata } from "next";
import { LearningSection } from "@/components/learn/settings/LearningSection";

export const metadata: Metadata = { title: "Learning · Settings" };

export default function Page() {
  return <LearningSection />;
}
