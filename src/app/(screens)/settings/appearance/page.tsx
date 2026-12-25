import type { Metadata } from "next";
import { AppearanceSection } from "@/components/learn/settings/AppearanceSection";

export const metadata: Metadata = { title: "Appearance · Settings" };

export default function Page() {
  return <AppearanceSection />;
}
