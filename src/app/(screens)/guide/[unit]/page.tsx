import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { GuideLoading, GuideScreen } from "@/components/learn/GuideScreen";
import { AppPage } from "@/components/learn/ui";
import { units } from "@/lib/mock/course";
import { guideFor } from "@/lib/mock/guidebook";

type Props = PageProps<"/guide/[unit]">;

const unitOf = (param: string) => units.find((u) => String(u.id) === param && guideFor(u.id));

export function generateStaticParams() {
  return units.filter((u) => guideFor(u.id)).map((u) => ({ unit: String(u.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const unit = unitOf((await params).unit);
  return { title: unit ? `Unit ${unit.id} guidebook` : "Guidebook" };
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
  return <GuideScreen unitId={unit.id} />;
}
