import type { Metadata } from "next";
import { CoursePage } from "@/components/site/CoursePage";

export const metadata: Metadata = {
  title: "Spanish course",
  description: "Learn the Spanish of Spain by speaking, from your first Hola to the level of the DELE A2 exam.",
};

export default function Page() {
  return <CoursePage />;
}
