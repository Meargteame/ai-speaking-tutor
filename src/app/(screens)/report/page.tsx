import type { Metadata } from "next";
import { ReportScreen } from "@/components/report/ReportScreen";

export const metadata: Metadata = { title: "Session report" };

export default function ReportPage() {
  return <ReportScreen />;
}
