import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return <ScreenShell screen="home" />;
}
