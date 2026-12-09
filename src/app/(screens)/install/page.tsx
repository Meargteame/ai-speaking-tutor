import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Add to Home Screen" };

export default function InstallPage() {
  return <ScreenShell screen="install" />;
}
