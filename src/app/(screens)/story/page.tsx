import type { Metadata } from "next";
import { StoryScreen } from "@/components/learn/StoryScreen";

export const metadata: Metadata = { title: "Stories" };

export default function Page() {
  return <StoryScreen />;
}
