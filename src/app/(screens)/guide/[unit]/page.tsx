import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { GuideLoading, GuideScreen } from "@/components/learn/GuideScreen";
import { AppPage } from "@/components/learn/ui";
import { COURSES } from "@/lib/course";

type Props = PageProps<"/guide/[unit]">;

// Units with a guide in any course. Which course's guide to show is the learner's choice, known in the browser.
const guided = [...new Set(COURSES.flatMap((c) => c.units.filter((u) => c.guideFor(u.id)).map((u) => u.id)))].sort((a, b) => a - b);
const unitOf = (param: string) => guided.find((id) => String(id) === param);

export function generateStaticParams() {
  return guided.map((id) => ({ unit: String(id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const unit = unitOf((await params).unit);
  return { title: unit ? `Unit ${unit} guidebook` : "Guidebook" };
}

// The unit comes from the URL, so it is read inside Suspense: the page frame
// stays one shared, instant shell for every unit's link.
export default function Page({ params }: Props) {
  return (
    <AppPage current="learn">
      <Suspense fallback={<GuideLoading />}>
        <Guide params={params} />
      </Suspense>
    </AppPage>
  );
}

async function Guide({ params }: Pick<Props, "params">) {
  const unit = unitOf((await params).unit);
  if (!unit) notFound();
  return <GuideScreen unitId={unit} />;
}
