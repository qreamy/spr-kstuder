import type { Metadata } from "next";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Finale } from "@/components/home/Finale";
import { GuideBody, GuideFaq, GuideSection, PriceAside, PriceTable, faqJsonLd } from "@/components/Guide";
import { photos } from "@/data/media";
import { boendeEur, csnFor, eurSekReserv, kr, kurspris, tillKr } from "@/data/priser";
import type { Faq } from "@/data/faq";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { course, intensivOffers } from "@/lib/schema";

export const metadata: Metadata = pageMeta({
  title: "Plugga spanska utomlands till ett bra pris – från 5 590 kr",
  description:
    "Plugga spanska i Spanien till ett bra pris. Kurs i Málaga från 5 590 kr med anmälningsavgift, inga avgifter för ändringar och CSN som kan täcka det mesta från 20 år.",
  path: "/plugga-spanska",
});

const k = (v: number) => kurspris.find((r) => r.veckor === v)!.kr;
const csn4 = csnFor(4, k(4));
const campus4 = tillKr(boendeEur.campus(4)!, eurSekReserv.rate);
const totalt4 = k(4) + campus4;
const kvar4 = Math.max(0, Math.round((totalt4 - csn4.totalt) / 100) * 100);
const veckaKort = Math.round(k(2) / 2);
const veckaLang = Math.round(k(24) / 24);

const fragor: Faq[] = [
  {
    q: "Vad kostar det att plugga spanska utomlands?",
    a: `Hos oss kostar en spanskkurs i Málaga från ${kr(k(2))} för två veckor och ${kr(k(4))} för fyra veckor, med 20 lektioner i veckan och anmälningsavgiften inräknad. Eget rum på campus med frukost och middag kostar ungefär ${kr(campus4)} för fyra veckor. Flyg, transfer och försäkring tillkommer.`,
  },
  {
    q: "Hur pluggar jag spanska utomlands till ett så bra pris som möjligt?",
    a: `Stanna längre, eftersom priset per vecka sjunker från ${kr(veckaKort)} vid två veckor till ${kr(veckaLang)} vid 24 veckor. Är du 20 år eller äldre och kursen är minst tre veckor kan CSN ge bidrag och lån som täcker det mesta. Du kan också välja dubbelrum eller delad lägenhet, som kostar mindre än eget rum.`,
  },
  {
    q: "Tillkommer det några avgifter?",
    a: "Anmälningsavgiften ingår redan i kurspriset, och det kostar inget att ändra bokningen eller dela upp betalningen. Det som tillkommer är boende, flyg, transfer och försäkring, och avgiften om du vill skriva DELE- eller SIELE-provet.",
  },
  {
    q: "Hur mycket av kostnaden kan CSN täcka?",
    a: `För fyra veckors kurs och eget rum på campus med frukost och middag, ungefär ${kr(totalt4)}, kan CSN ge ${kr(csn4.totalt)}. Då återstår ungefär ${kr(kvar4)} att betala själv, plus flyg. Av CSN-beloppet är ${kr(csn4.bidrag)} bidrag som du inte betalar tillbaka.`,
  },
  {
    q: "När betalar jag?",
    a: "Om du har CSN betalar du resten när kursen börjar, så att du hinner få dina studiemedel först. En intresseanmälan är inte bindande.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Plugga spanska", path: "/plugga-spanska" }]),
          faqJsonLd(fragor),
          course({
            id: "plugga-spanska",
            name: "Spanskkurs i Málaga, 20 lektioner i veckan",
            description: "Plugga spanska utomlands på Malaca Instituto i Málaga, från två veckor, med anmälningsavgift inräknad och möjlighet till CSN.",
            offers: intensivOffers,
          }),
        ]}
      />
      <PageHero
        photo={photos.larare}
        title="Plugga spanska till ett bra pris"
        lead={`Spanskkurs i Málaga från ${kr(k(2))}, med anmälningsavgiften inräknad och CSN som kan täcka det mesta.`}
      />

      <GuideBody aside={<PriceAside heading="Spanskkurs i Málaga" />}>
        <GuideSection id="priser" title="Vad det kostar att plugga spanska utomlands">
          <p>
            Kursen har 20 lektioner i veckan på Malaca Instituto i Málaga. Anmälningsavgiften ingår, och priset per vecka sjunker
            ju längre du stannar.
          </p>
          <PriceTable />
        </GuideSection>

        <GuideSection id="sa-haller-vi-priset" title="Så håller du kostnaden nere">
          <ul className="list-disc space-y-3 pl-6">
            <li>Anmälningsavgiften ingår redan i kurspriset.</li>
            <li>Det kostar inget att ändra bokningen eller dela upp betalningen.</li>
            <li>Med CSN betalar du resten när kursen börjar, när studiemedlen har kommit.</li>
            <li>Priset per vecka går från {kr(veckaKort)} vid två veckor till {kr(veckaLang)} vid 24 veckor.</li>
            <li>Dubbelrum och delad lägenhet kostar mindre än eget rum.</li>
          </ul>
        </GuideSection>

        <GuideSection id="rakneexempel" title="Räkneexempel: fyra veckor med CSN">
          <p>
            Fyra veckors kurs kostar {kr(k(4))}. Eget rum på campus med frukost och middag kostar ungefär {kr(campus4)}, så kurs,
            boende och mat blir ungefär {kr(totalt4)}.
          </p>
          <p>
            Är du 20 år eller äldre kan CSN ge {kr(csn4.totalt)} för samma fyra veckor, varav {kr(csn4.bidrag)} är bidrag. Då
            återstår ungefär {kr(kvar4)} att betala själv, plus flyg.
          </p>
          <p>
            <A href="/csn-och-priser#raknare" className="btn btn-natt">
              Räkna på ditt eget upplägg <Arrow />
            </A>
          </p>
        </GuideSection>

        <GuideSection id="vad-ingar" title="Det här ingår">
          <p>
            I kurspriset ingår 20 lektioner i veckan à 50 minuter, kursböcker, två kulturaktiviteter i veckan, wifi och kursintyg.
            Grupperna har högst tolv elever, och skolan har undervisat i spanska sedan 1971. Läs mer om{" "}
            <A href="/kurser" className="lank">kurserna</A>, <A href="/boende" className="lank">boendet</A> och om att{" "}
            <A href="/plugga-i-spanien" className="lank">plugga i Spanien</A>.
          </p>
        </GuideSection>
      </GuideBody>

      <GuideFaq items={fragor} title="Frågor om pris" />
      <Finale />
    </>
  );
}
