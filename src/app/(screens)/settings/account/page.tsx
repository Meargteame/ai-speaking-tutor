import type { Metadata } from "next";
import { AccountSection } from "@/components/learn/settings/AccountSection";

export const metadata: Metadata = { title: "Account · Settings" };

export default function Page() {
  return <AccountSection />;
}
