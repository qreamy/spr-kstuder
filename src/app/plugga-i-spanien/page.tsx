import type { Metadata } from "next";
import { A } from "@/components/A";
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
  title: "Plugga i Spanien 2027 – spanska i Málaga med CSN",
  description:
    "Plugga i Spanien på Malaca Instituto i Málaga. Spanskkurs från 5 590 kr för två veckor, boende på campus och CSN från 20 år. Så går det till och vad det kostar.",
  path: "/plugga-i-spanien",
});

const k = (v: number) => kurspris.find((r) => r.veckor === v)!.kr;
const csn4 = csnFor(4, k(4));
const csn12 = csnFor(12, k(12));
const campus4 = tillKr(boendeEur.campus(4)!, eurSekReserv.rate);

const fragor: Faq[] = [
  {
    q: "Kan man plugga i Spanien med CSN?",
    a: `Ja. Från den 1 juli det år du fyller 20 kan du få studiemedel för en språkkurs i Spanien som är minst tre veckor lång och läses på plats. Med 20 lektioner i veckan räknas kursen som heltid. För fyra veckor kan CSN ge ${kr(csn4.totalt)}, varav ${kr(csn4.bidrag)} är bidrag.`,
  },
  {
    q: "Vad kostar det att plugga en termin i Spanien?",
    a: `Tolv veckors spanskkurs kostar ${kr(k(12))} och 24 veckor kostar ${kr(k(24))}, med 20 lektioner i veckan och anmälningsavgiften inräknad. För tolv veckor kan CSN ge ${kr(csn12.totalt)}, som ska räcka till kurs, boende och mat. Räkna ut ditt eget pris i priskalkylatorn.`,
  },
  {
    q: "Hur länge kan man plugga spanska i Spanien?",
    a: "Från två veckor upp till ett helt läsår. Du som inte är nybörjare kan börja vilken måndag som helst och stanna så många veckor du vill. Vill du ha CSN ska kursen vara minst tre veckor.",
  },
  {
    q: "Måste jag kunna spanska för att plugga i Spanien?",
    a: "Nej. Nybörjare börjar på fasta datum. Alla andra gör ett nivåtest första dagen och hamnar i en grupp på rätt nivå, från A1 till C2.",
  },
  {
    q: "Varför plugga i Málaga?",
    a: "Málaga ligger vid Medelhavet med sol större delen av året. Gamla stan, hamnen och stranden ligger nära varandra, och Malaca Instituto har lektioner, boende, restaurang och pool på samma campus, tio minuters promenad från stranden.",
  },
  {
    q: "Kan jag plugga i Spanien om jag är under 20?",
    a: "Ja. Young Adults är för dig som är 15 till 20 år, med 15 lektioner i veckan och ett fast program med aktiviteter. Kursen betalar du själv, eftersom CSN gäller från det år du fyller 20.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Plugga i Spanien", path: "/plugga-i-spanien" }]),
          faqJsonLd(fragor),
          course({
            id: "plugga-i-spanien",
            name: "Intensivkurs i spanska i Málaga, 20 lektioner i veckan",
            description: "Spanskkurs på Malaca Instituto i Málaga för alla nivåer, med start varje måndag och möjlighet till CSN från 20 år.",
            offers: intensivOffers,
          }),
        ]}
      />
      <PageHero
        photo={photos.terrass}
        title="Plugga i Spanien"
        lead="Så pluggar du spanska i Spanien 2027: skolan i Málaga, vad det kostar, hur du får CSN och hur du bor."
      />

      <GuideBody aside={<PriceAside heading="Plugga spanska i Málaga" />}>
        <GuideSection id="malaga" title="Spanska i Málaga på Malaca Instituto">
          <p>
            Vi skickar svenska elever till Malaca Instituto i Málaga, en språkskola som har undervisat i spanska sedan 1971.
            Skolan är ackrediterad av Instituto Cervantes och är officiellt examenscenter för DELE och SIELE.
          </p>
          <p>
            Lektionerna, residenset, restaurangen och poolen ligger på samma campus i stadsdelen Cerrado de Calderón. Till stranden
            i Pedregalejo är det tio minuters promenad, och in till centrum tar bussen ungefär en kvart.
          </p>
          <p>
            Grupperna har högst tolv elever, och du hamnar på din nivå efter ett test första dagen. Läs mer om{" "}
            <A href="/kurser" className="lank">kurserna</A> och om <A href="/malaga" className="lank">Málaga</A>.
          </p>
        </GuideSection>

        <GuideSection id="sa-gar-det-till" title="Så går det till">
          <ol className="list-decimal space-y-3 pl-6 marker:font-semibold">
            <li>Räkna ut priset i <A href="/csn-och-priser#raknare" className="lank">priskalkylatorn</A> och gör en intresseanmälan.</li>
            <li>Vi hör av oss, svarar på dina frågor och skickar ett exakt prisförslag.</li>
            <li>Du bokar kurs och boende. Vill du ha CSN skickar vi intyget som CSN behöver.</li>
            <li>Du söker studiemedel på Mina sidor hos CSN och betalar resten när kursen börjar.</li>
            <li>Du flyger till Málaga, och första måndagen gör du nivåtestet och börjar plugga.</li>
          </ol>
        </GuideSection>

        <GuideSection id="pris" title="Vad det kostar att plugga i Spanien">
          <p>
            Kursen har 20 lektioner i veckan, och anmälningsavgiften ingår i priset. Ju längre du stannar, desto lägre blir priset
            per vecka.
          </p>
          <PriceTable />
          <p>
            Eget rum på campus med frukost och middag kostar ungefär {kr(campus4)} för fyra veckor. Flyg, transfer och försäkring
            tillkommer. Alla priser och boendealternativ finns på <A href="/csn-och-priser" className="lank">CSN och priser</A>.
          </p>
        </GuideSection>

        <GuideSection id="csn" title="CSN när du pluggar i Spanien">
          <p>
            Du kan få studiemedel från den 1 juli det år du fyller 20. Kursen ska vara minst tre veckor, läsas på plats och avslutas
            med ett prov. Med 20 lektioner i veckan räknas den som heltid.
          </p>
          <p>
            För fyra veckor kan CSN ge {kr(csn4.totalt)}. Av det är {kr(csn4.bidrag)} bidrag som du inte betalar tillbaka, och
            resten är lån till att leva på, kursavgift och försäkring. För tolv veckor blir det {kr(csn12.totalt)}.
          </p>
        </GuideSection>

        <GuideSection id="boende" title="Bo på campus">
          <p>
            Vi rekommenderar residenset på skolans campus. Alla rum har eget badrum, och du kan välja frukost, frukost
            och middag eller alla måltider. Vill du hellre bo i en delad lägenhet eller hos en spansk värdfamilj går det också.{" "}
            <A href="/boende" className="lank">Mer om boendet</A>.
          </p>
        </GuideSection>
      </GuideBody>

      <GuideFaq items={fragor} title="Frågor om att plugga i Spanien" />
      <Finale />
    </>
  );
}
