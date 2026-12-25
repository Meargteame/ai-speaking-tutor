import type { Metadata } from "next";
import { Suspense } from "react";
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

// The language comes from the URL, so it is read inside Suspense (as the guide page does).
async function Language({ params }: { params: Props["params"] }) {
  const { id } = await params;
  if (!isOpenCourse(id)) notFound();
  return <LanguagePage id={id} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={null}>
      <Language params={params} />
    </Suspense>
  );
}
