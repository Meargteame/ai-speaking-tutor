import type { Metadata } from "next";
import { KanaScreen } from "@/components/learn/KanaScreen";

export const metadata: Metadata = { title: "Kana" };

export default function Page() {
  return <KanaScreen />;
}
