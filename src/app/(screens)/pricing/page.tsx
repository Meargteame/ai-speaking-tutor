import type { Metadata } from "next";
import { PricingPage } from "@/components/site/PricingPage";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free with the whole Spanish course, or go Premium for free talk with Lucía and much more AI practice each day.",
};

export default function Page() {
  return <PricingPage />;
}
