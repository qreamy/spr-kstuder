import type { Metadata } from "next";
import { A } from "@/components/A";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { site } from "@/site.config";

export const metadata: Metadata = pageMeta({
  title: "Integritetspolicy",
  description: "Så behandlar Språkstudier dina personuppgifter när du gör en intresseanmälan eller bokar en språkresa, och vilka rättigheter du har.",
  path: "/integritetspolicy",
});

const ansvarig = site.contact.company || site.name;

function Del({ rubrik, children }: { rubrik: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-linje pt-8">
      <h2 className="display-s">{rubrik}</h2>
      <div className="mt-4 space-y-4 text-[1.05rem] leading-relaxed text-natt/85">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Integritetspolicy", path: "/integritetspolicy" }])} />
      <article className="bg-kalk pb-24 pt-36 md:pb-32 md:pt-44">
        <div className="wrap max-w-[46rem]">
          <h1 className="display-l">Integritetspolicy</h1>
          <p className="mt-6 text-[1.12rem] text-natt/80">
            Här beskriver vi vilka personuppgifter vi sparar när du kontaktar oss eller bokar en språkresa, varför vi gör det och
            vad du kan begära av oss. Senast uppdaterad 14 december 2026.
          </p>

          <div className="mt-12 space-y-10">
            <Del rubrik="Vem som ansvarar">
              <p>
                {ansvarig}
                {site.contact.orgNr ? ` (org.nr ${site.contact.orgNr})` : ""} är personuppgiftsansvarig. Du når oss på{" "}
                <a className="lank" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                {site.contact.phone ? ` eller ${site.contact.phone}` : ""}.
              </p>
            </Del>

            <Del rubrik="Vilka uppgifter vi sparar">
              <p>
                När du gör en intresseanmälan sparar vi det du fyller i: namn, e-post, telefon om du anger det, födelseår, vilken kurs
                och tid du är intresserad av och ditt meddelande. Är du under 18 kan du också lämna namn och kontaktuppgift till en
                förälder. Kommer du från priskalkylatorn följer dina val där med i meddelandet.
              </p>
              <p>
                Bokar du en resa behöver vi fler uppgifter, till exempel födelsedatum, adress och önskemål om boende och mat, för att
                kunna boka kurs och boende hos skolan och hjälpa dig med CSN.
              </p>
            </Del>

            <Del rubrik="Varför vi sparar dem">
              <p>
                Vi använder uppgifterna för att svara på din anmälan, ge dig ett prisförslag och, om du vill, boka din resa. Födelseåret
                behöver vi för att veta vilka kurser som passar och om du kan få CSN.
              </p>
              <p>
                Den rättsliga grunden är ditt samtycke när du skickar intresseanmälan. När du bokar behandlar vi uppgifterna för att
                kunna fullgöra avtalet med dig.
              </p>
            </Del>

            <Del rubrik="Vem som får ta del av dem">
              <p>
                Anmälan sparas i vårt kundregister. Registret och webbplatsen drivs av tjänsteleverantörer (Vercel och Neon) som
                behandlar uppgifterna för vår räkning och inte får använda dem till något annat. Om uppgifter behandlas utanför EU och
                EES skyddas de med EU-kommissionens standardavtalsklausuler.
              </p>
              <p>
                När du bokar skickar vi de uppgifter som behövs för bokningen till Malaca Instituto i Málaga, som ordnar kurs och
                boende. Vi säljer aldrig dina uppgifter och lämnar inte ut dem för reklam.
              </p>
            </Del>

            <Del rubrik="Hur länge vi sparar dem">
              <p>
                Uppgifter från en intresseanmälan som inte leder till en bokning tar vi bort senast 24 månader efter vår senaste
                kontakt. Uppgifter om en bokning sparar vi så länge bokföringslagen kräver.
              </p>
            </Del>

            <Del rubrik="Dina rättigheter">
              <p>
                Du kan när som helst be oss om en kopia av de uppgifter vi har om dig, be oss rätta eller radera dem, begränsa hur vi
                använder dem eller invända mot behandlingen. Du kan också ta tillbaka ditt samtycke. Mejla oss, så hjälper vi dig.
              </p>
              <p>
                Tycker du att vi behandlar dina uppgifter fel kan du klaga hos Integritetsskyddsmyndigheten,{" "}
                <a className="lank" href="https://www.imy.se" rel="noopener">imy.se</a>.
              </p>
            </Del>

            <Del rubrik="Kakor">
              <p>
                Webbplatsen använder inga kakor och ingen spårning för statistik eller reklam. Priskalkylatorn hämtar dagens eurokurs
                från en öppen tjänst för valutakurser (Frankfurter, med Europeiska centralbankens kurser). Då ser tjänsten din
                IP-adress, men inga andra uppgifter skickas. Webbhotellet sparar tekniska loggar, till exempel IP-adresser, under kort
                tid för drift och säkerhet.
              </p>
            </Del>
          </div>

          <p className="mt-12">
            <A href="/intresseanmalan" className="lank">Till intresseanmälan</A>
          </p>
        </div>
      </article>
    </>
  );
}
