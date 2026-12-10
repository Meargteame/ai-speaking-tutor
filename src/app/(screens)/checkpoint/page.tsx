import type { Metadata } from "next";
import { CheckpointScreen } from "@/components/learn/CheckpointScreen";

export const metadata: Metadata = { title: "Checkpoint" };

export default function Page() {
  return <CheckpointScreen />;
}
