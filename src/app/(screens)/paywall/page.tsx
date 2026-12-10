import type { Metadata } from "next";
import { PaywallScreen } from "@/components/paywall/PaywallScreen";

export const metadata: Metadata = { title: "Plans & pricing" };

export default function PaywallPage() {
  return <PaywallScreen />;
}
