import type { Metadata } from "next";
import { AboutPage } from "@/components/site/AboutPage";

export const metadata: Metadata = {
  title: "About Voquilo",
  description: "A calm place to practice a new language out loud, made for people who are nervous to speak.",
};

export default function Page() {
  return <AboutPage />;
}
