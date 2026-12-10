import type { Metadata } from "next";
import { InstallScreen } from "@/components/onboarding/InstallScreen";

export const metadata: Metadata = { title: "Add to Home Screen" };

export default function Page() {
  return <InstallScreen />;
}
