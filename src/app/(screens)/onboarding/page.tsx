import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/learn/OnboardingFlow";

export const metadata: Metadata = { title: "Get started" };

export default function Page() {
  return <OnboardingFlow />;
}
