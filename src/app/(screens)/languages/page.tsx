import type { Metadata } from "next";
import { LanguagesIndex } from "@/components/site/LanguagePage";

export const metadata: Metadata = {
  title: "Languages",
  description: "Learn to speak Spanish, French, Italian and more, from your first hello to everyday conversations.",
};

export default function Page() {
  return <LanguagesIndex />;
}
