import type { Metadata } from "next";
import { ProgressScreen } from "@/components/learn/ProgressScreen";

export const metadata: Metadata = { title: "Progress" };

export default function Page() {
  return <ProgressScreen />;
}
