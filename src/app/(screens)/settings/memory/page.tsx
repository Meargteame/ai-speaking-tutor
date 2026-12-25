import type { Metadata } from "next";
import { MemorySection } from "@/components/learn/settings/MemorySection";

export const metadata: Metadata = { title: "What Maya remembers · Settings" };

export default function Page() {
  return <MemorySection />;
}
