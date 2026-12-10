import type { Metadata } from "next";
import { OpenInBrowserScreen } from "@/components/onboarding/OpenInBrowserScreen";

export const metadata: Metadata = { title: "Open in your browser" };

export default function Page() {
  return <OpenInBrowserScreen />;
}
