import type { Metadata } from "next";
import { LanguagePage } from "@/components/site/LanguagePage";

export const metadata: Metadata = {
  title: "Spanish course",
  description: "Learn the Spanish of Spain by speaking, from your first Hola to holding real conversations.",
};

// The first course keeps its own address; every language also lives at /languages/<id>.
export default function Page() {
  return <LanguagePage id="es" />;
}
