import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { course, intensivOffers } from "@/lib/schema";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { PageHero } from "@/components/PageHero";
import { Csn } from "@/components/home/Csn";
import { Finale } from "@/components/home/Finale";
import { photos } from "@/data/media";
import { PriceCalculator } from "@/components/PriceCalculator";
import { StayOptions } from "@/components/StayOptions";

export const metadata: Metadata = pageMeta({
  title: "Priser och CSN för språkkurs i Spanien 2027",
  description: "Vad kostar en språkresa till Málaga 2027? Kurs från 5 590 kr. Räkna ut priset för kurs, boende och mat och se hur mycket CSN du kan få.",
  path: "/csn-och-priser",
});

const skal = [
  { t: "Bara Málaga", d: "Vi säljer en skola och känner den väl." },
  { t: "Hjälp med CSN", d: "Vi visar vad du kan få och ordnar intyget från skolan." },
  { t: "Betala när CSN kommer", d: "Med CSN betalar du resten när kursen börjar." },
  { t: "Inga extra avgifter", d: "Du kan ändra bokningen eller dela upp betalningen utan kostnad." },
];

const PDF = "/sprakstudier-priser-2027.pdf";

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Priser och CSN", path: "/csn-och-priser" }]), { "@context": "https://schema.org", ...course({ id: "intensiv", name: "Intensiv spanska, 20 lektioner i veckan", description: "Spanskkurs på Malaca Instituto i Málaga med 20 lektioner à 50 minuter i veckan, för alla nivåer från A1 till C2.", offers: intensivOffers }) }]} />
      <PageHero
        photo={photos.patio}
        chapter="CSN och priser"
        title="Priser och CSN"
        lead="Vad en språkresa till Málaga kostar 2027 och vad CSN kan stå för. Alla priser är i svenska kronor. Senast uppdaterad 9 december 2026."
      />

      <section id="raknare" aria-labelledby="raknare-rubrik" className="scroll-mt-24 bg-kalk-2 py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="raknare-rubrik" className="display-l lg:col-span-7">Räkna ut ditt pris</h2>
            <div className="lg:col-span-5 lg:pb-2">
              <p className="max-w-[32rem] text-natt/80">
                Välj kurs, antal veckor, boende och mat, så ser du priset och hur mycket CSN kan täcka. Vi har valt fyra veckor
                på campus med frukost och middag, som är det vi rekommenderar.
              </p>
              <a href={PDF} className="lank mt-4 inline-flex items-center gap-2 font-semibold" target="_blank" rel="noopener">
                Ladda ner hela prislistan (PDF)
              </a>
            </div>
          </div>
          <div className="mt-10">
            <PriceCalculator />
          </div>
        </div>
      </section>

      <StayOptions pdf={PDF} />

      <Csn head={false} />

      <section aria-labelledby="skal-rubrik" className="bg-kalk py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="skal-rubrik" className="display-l lg:col-span-5">Därför bokar du hos oss</h2>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-7">
            {skal.map((s) => (
              <li key={s.t} className="border-t border-natt/15 pt-5">
                <p className="font-display text-[1.5rem] leading-tight">{s.t}</p>
                <p className="mt-2 text-natt/80">{s.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="wrap mt-16 text-[0.88rem] text-grafit">Priserna gäller 2027, med reservation för ändringar.</p>
      </section>

      <Finale />
    </>
  );
}
