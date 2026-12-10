import type { Metadata } from "next";
import { SettingsScreen } from "@/components/learn/SettingsScreen";

export const metadata: Metadata = { title: "Settings" };

export default function Page() {
  return <SettingsScreen />;
}
