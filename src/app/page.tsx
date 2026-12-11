import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";

export const metadata: Metadata = { title: "Speak out loud, stress-free" };

/** The main address shows the landing page; "Start" goes to /welcome. */
export default function IndexPage() {
  return <LandingPage />;
}
