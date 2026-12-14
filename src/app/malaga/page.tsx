import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Finale } from "@/components/home/Finale";
import { Malaga } from "@/components/home/Malaga";
import { photos } from "@/data/media";

export const metadata: Metadata = pageMeta({
  title: "Málaga – staden runt skolan",
  description: "Att plugga spanska i Málaga: gamla stan, stränderna, Alcazaba, Picasso och bussen från Malaca Instituto in till centrum.",
  path: "/malaga",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Málaga", path: "/malaga" }])} />
      <PageHero
        photo={photos.larios}
        chapter="Kapitel 5 · Málaga"
        es="Una ciudad que inhala pasado, exhala presente."
        sv="En stad som andas in det förflutna och andas ut nuet."
        title="Málaga"
        lead="Gamla stan, stränderna och hur du tar dig in till centrum från skolan."
      />
      <Malaga head={false} />
      <Finale />
    </>
  );
}
