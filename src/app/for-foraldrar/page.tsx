import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Finale } from "@/components/home/Finale";
import { Trust } from "@/components/home/Trust";
import { photos } from "@/data/media";

export const metadata: Metadata = pageMeta({
  title: "Språkresa för ungdomar – information för föräldrar",
  description: "Boende, tillsyn och trygghet när ditt barn pluggar spanska på Malaca Instituto i Málaga: reception dygnet runt, fast schema för 15–20 år och kontakt på svenska.",
  path: "/for-foraldrar",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "För föräldrar", path: "/for-foraldrar" }])} />
      <PageHero
        photo={photos.campusTradgard}
        chapter="Kapitel 7 · För föräldrar"
        es="Tranquilos, de verdad."
        sv="Lugn, på riktigt."
        title="Information för föräldrar"
        lead="Så fungerar boende, tillsyn och kontakt när ditt barn pluggar spanska i Málaga."
      />
      <Trust head={false} />
      <Finale />
    </>
  );
}
