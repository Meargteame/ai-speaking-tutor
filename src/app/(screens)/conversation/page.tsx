import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Live conversation" };

export default function ConversationPage() {
  return <ScreenShell screen="conversation" />;
}
