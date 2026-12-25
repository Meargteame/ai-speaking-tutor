import type { Metadata } from "next";
import { RemindersSection } from "@/components/learn/settings/RemindersSection";

export const metadata: Metadata = { title: "Reminders · Settings" };

export default function Page() {
  return <RemindersSection />;
}
