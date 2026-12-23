import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguagePage } from "@/components/site/LanguagePage";
import { COURSES, isOpenCourse } from "@/lib/course";

type Props = PageProps<"/languages/[id]">;

export function generateStaticParams() {
  return COURSES.map((c) => ({ id: c.meta.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = COURSES.find((c) => c.meta.id === id);
  if (!course) return { title: "Languages" };
  const { language, variety } = course.meta;
  return { title: `${language} course`, description: `Learn the ${language} of ${variety} by speaking, from your first hello to everyday conversations.` };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!isOpenCourse(id)) notFound();
  return <LanguagePage id={id} />;
}
