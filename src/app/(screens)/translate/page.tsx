import type { Metadata } from "next";
import { TranslateScreen } from "@/components/learn/TranslateScreen";

export const metadata: Metadata = { title: "Translate" };

export default function Page() {
  return <TranslateScreen />;
}
