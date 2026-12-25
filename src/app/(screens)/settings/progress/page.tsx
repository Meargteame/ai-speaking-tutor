import type { Metadata } from "next";
import { ProgressSection } from "@/components/learn/settings/ProgressSection";

export const metadata: Metadata = { title: "Start the course again · Settings" };

export default function Page() {
  return <ProgressSection />;
}
