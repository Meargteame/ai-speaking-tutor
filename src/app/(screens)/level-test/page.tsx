import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Voice level test" };

export default function LevelTestPage() {
  return <ScreenShell screen="levelTest" />;
}
