import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Open in Safari or Chrome" };

export default function OpenInBrowserPage() {
  return <ScreenShell screen="openInBrowser" />;
}
