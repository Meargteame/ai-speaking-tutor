import type { Metadata } from "next";
import { SoundClinicScreen } from "@/components/learn/SoundClinicScreen";

export const metadata: Metadata = { title: "Sound clinic" };

export default function Page() {
  return <SoundClinicScreen />;
}
