import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Plans & pricing" };

export default function PaywallPage() {
  return <ScreenShell screen="paywall" />;
}
