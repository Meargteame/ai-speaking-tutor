import type { Metadata } from "next";
import { CourseScreen } from "@/components/learn/CourseScreen";

export const metadata: Metadata = { title: "Course" };

export default function Page() {
  return <CourseScreen />;
}
