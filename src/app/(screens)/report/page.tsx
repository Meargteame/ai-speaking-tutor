import type { Metadata } from "next";
import { ScreenShell } from "@/components/layout/ScreenShell";

export const metadata: Metadata = { title: "Session report" };

export default function ReportPage() {
  return <ScreenShell screen="report" />;
}
