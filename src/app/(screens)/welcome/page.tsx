import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Welcome" };

export default function WelcomePage() {
  return <ScreenShell screen="welcome" />;
}
