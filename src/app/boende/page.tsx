import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Campus } from "@/components/home/Campus";
import { Finale } from "@/components/home/Finale";
import { photos } from "@/data/media";

export const metadata: Metadata = pageMeta({
  title: "Boende under språkkursen i Málaga",
  description: "Bo i residenset på Malaca Institutos campus, i delad lägenhet eller hos en värdfamilj. Räkna ut priset för kurs, boende och mat i vår priskalkylator.",
  path: "/boende",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Boende", path: "/boende" }])} />
      <PageHero
        photo={photos.campusPool}
        chapter="Kapitel 4 · Campus och boende"
        es="Bienvenido a casa."
        sv="Välkommen hem."
        title="Boende under kursen"
        lead="Lektionssalar, residens, pool och trädgård på samma campus, tio minuter från stranden."
      />
      <Campus head={false} />
      <Finale />
    </>
  );
}
