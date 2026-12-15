import { JsonLd } from "@/components/JsonLd";
import { organization, school, website } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import type { Metadata } from "next";
import { Chapters } from "@/components/home/Chapters";
import { DayStory } from "@/components/home/DayStory";
import { Finale } from "@/components/home/Finale";
import { Hero } from "@/components/home/Hero";
import { MalagaOrd } from "@/components/home/MalagaOrd";
import { PriceTeaser } from "@/components/home/PriceTeaser";
import { Paths } from "@/components/home/Paths";
import { Why } from "@/components/home/Why";


/** Startsidan är filmens trailer: hero, bevis, kurser, en dag på skolan och kapitelval till undersidorna. */
export const metadata: Metadata = pageMeta({
  title: "Plugga spanska i Spanien – språkresa till Málaga med CSN | Språkstudier",
  description: "Plugga spanska i Spanien på Malaca Instituto i Málaga. Kurs från 5 590 kr med anmälningsavgift, boende på campus och CSN från 20 år.",
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organization, website, { "@context": "https://schema.org", ...school }]} />
      <Hero />
      <Why />
      <Paths />
      <PriceTeaser />
      <MalagaOrd />
      <DayStory />
      <Chapters />
      <Finale />
    </>
  );
}
