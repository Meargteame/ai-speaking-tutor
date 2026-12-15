import type { Metadata } from "next";
import { FreeTalkScreen } from "@/components/learn/FreeTalkScreen";

export const metadata: Metadata = { title: "Free talk" };

export default function Page() {
  return <FreeTalkScreen />;
}
