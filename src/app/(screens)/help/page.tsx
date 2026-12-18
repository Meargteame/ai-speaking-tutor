import type { Metadata } from "next";
import { HelpPage } from "@/components/site/HelpPage";

export const metadata: Metadata = {
  title: "Help",
  description: "Answers to common questions about lessons, speaking, plans and your account.",
};

export default function Page() {
  return <HelpPage />;
}
