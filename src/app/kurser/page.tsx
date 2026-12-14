import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { course, intensivOffers } from "@/lib/schema";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { LoopVideo } from "@/components/LoopVideo";
import { PageHero } from "@/components/PageHero";
import { Finale } from "@/components/home/Finale";
import { photos, video, type Clip } from "@/data/media";

export const metadata: Metadata = pageMeta({
  title: "Spanskkurser i Málaga 2027",
  description: "Spanskkurser på Malaca Instituto i Málaga: Intensiv från 5 590 kr för två veckor, Young Adults 15–20 år, sabbatsår med Hispanic Studies, dans, matlagning och DELE.",
  path: "/kurser",
});

type Course = {
  id: string;
  when: string;
  title: string;
  es: string;
  sv: string;
  text: string;
  facts: [string, string][];
  forWho: string;
  clip: Clip;
};

/** Kursfakta ur projektets research om Malacas kursutbud. Datum, priser och CSN-hantering bekräftas av skolan. */
const courses: Course[] = [
  {
    id: "young-adults",
    when: "15–20 år, vår och sommar",
    title: "Young Adults",
    es: "Mis primeras vacaciones en español.",
    sv: "Mitt första lov på spanska.",
    text: "Lektioner på förmiddagen och ett fast program med aktiviteter och utflykter resten av dagen, tillsammans med andra unga från hela världen. I Young Adults PLUS ingår också privatlektioner.",
    facts: [["Lektioner", "15 i veckan à 50 minuter. PLUS har 4 privatlektioner till"], ["Start", "Fasta datum på våren och sommaren"], ["Program", "Aktiviteter och utflykter ingår"], ["CSN", "Nej, oftast inte. CSN gäller från 1 juli det år du fyller 20"]],
    forWho: "Dig som går på gymnasiet och vill ha ett lov med spanska, nya vänner och ordnade dagar.",
    clip: video.terrass,
  },
  {
    id: "intensiv",
    when: "Start varje måndag",
    title: "Intensiv",
    es: "Cada día un poco más.",
    sv: "Lite mer för varje dag.",
    text: "Skolans kärnkurs, för alla nivåer från A1 till C2. Du väljer 20, 24, 26 eller 30 lektioner i veckan och stannar så länge du vill. De muntliga extrapassen sker i grupper om högst sex.",
    facts: [["Lektioner", "20, 24, 26 eller 30 i veckan, à 50 minuter"], ["Grupp", "Högst 12 elever"], ["Pris", "9 990 kr för 4 veckor med 20 lektioner i veckan"], ["CSN", "Möjligt från 20 år om kursen är minst 3 veckor"]],
    forWho: "Dig som vill komma långt på kort tid, från en sommar till en hel termin.",
    clip: video.klassrum,
  },
  {
    id: "sabbatsar",
    when: "Augusti till juni, 36 veckor",
    title: "Spanska + Hispanic Studies",
    es: "Un año que lo cambia todo.",
    sv: "Ett år som förändrar allt.",
    text: "Ett läsår i Málaga. Första terminen (16 veckor från augusti) läser du intensiv spanska. Andra terminen (20 veckor från januari) blandar du spanska med kultur, eller förbereder dig för DELE B2. Målet är nivå C1.",
    facts: [["Termin 1", "16 veckor, 20 lektioner i veckan"], ["Termin 2", "20 veckor, spanska och kultur eller DELE B2"], ["Mål", "C1"], ["CSN", "Möjligt från 20 år"]],
    forWho: "Dig som tar ett sabbatsår efter gymnasiet och vill komma hem med en spanska som håller på riktigt.",
    clip: video.gata,
  },
  {
    id: "dans-och-mat",
    when: "Spanska + kultur",
    title: "Spanska med dans eller matlagning",
    es: "Otra vez, desde el principio.",
    sv: "En gång till, från början.",
    text: "Spanska på förmiddagen och flamenco, salsa, sevillanas eller matlagning på eftermiddagen. Skolan har egen dansstudio och övningskök.",
    facts: [["Lektioner", "20 i veckan"], ["Plus", "Dans- eller matlagningspass"], ["Lokaler", "Dansstudio och kök på campus"], ["CSN", "Möjligt från 20 år, beroende på upplägg"]],
    forWho: "Dig som vill lära dig spanska genom dans, mat och musik.",
    clip: video.matlagning,
  },
  {
    id: "dele",
    when: "Officiellt examenscenter",
    title: "DELE-förberedelse",
    es: "Aprobado.",
    sv: "Godkänd.",
    text: "Förberedande kurs för DELE, de officiella diplomen i spanska som utfärdas av Instituto Cervantes. DELE 20 har 20 lektioner i veckan och är för dig på nivå B1 eller B2. I DELE 30 ingår också tio privatlektioner i veckan, och den passar alla nivåer. Skolan är officiellt examenscenter för DELE och SIELE, så du kan skriva provet på plats.",
    facts: [["Nivåer", "B1 eller B2, med DELE 30 alla nivåer"], ["Start 2027", "April, maj, oktober och november"], ["Prov", "På skolan, preliminärt 22 maj och 13 november 2027"], ["CSN", "Möjligt från 20 år om kursen är minst 3 veckor"]],
    forWho: "Dig som vill ha ett intyg på din spanska, för studier eller jobb.",
    clip: video.lasning,
  },
];

/** Jämförelsen överst. Bara uppgifter som också står i kursbeskrivningarna nedan. */
const compare: { id: string; name: string; who: string; lessons: string; start: string; csn: string }[] = [
  { id: "young-adults", name: "Young Adults", who: "15–20 år", lessons: "15 + aktiviteter", start: "Fasta datum vår och sommar", csn: "Oftast inte" },
  { id: "intensiv", name: "Intensiv", who: "Alla nivåer, A1–C2", lessons: "20, 24, 26 eller 30", start: "Varje måndag", csn: "Från 20 år" },
  { id: "sabbatsar", name: "Spanska + Hispanic Studies", who: "Sabbatsår, mål C1", lessons: "20", start: "Augusti, 36 veckor", csn: "Från 20 år" },
  { id: "dans-och-mat", name: "Spanska + dans eller mat", who: "Spanska och kultur", lessons: "20 + dans eller mat", start: "Fasta datum under året", csn: "Beror på upplägg" },
  { id: "dele", name: "DELE-förberedelse", who: "B1–B2, inför provet", lessons: "20, eller 20 + 10 privat", start: "April, maj, okt, nov", csn: "Från 20 år" },
];

export default function Page() {
  return (
    <>
      <JsonLd data={[breadcrumbs([{ name: "Kurser", path: "/kurser" }]), { "@context": "https://schema.org", "@type": "ItemList", itemListElement: courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: course({ id: c.id, name: c.title, description: c.text, offers: c.id === "intensiv" ? intensivOffers : undefined }) })) }]} />
      <PageHero
        photo={photos.elevKlassrum}
        position="50% 22%"
        chapter="Kapitel 2 · Kurser"
        es="¿Cuál es tu camino?"
        sv="Vilken är din väg?"
        title="Spanskkurser i Málaga"
        lead="Fem kurser på Malaca Instituto som passar de flesta. Alla har små grupper och undervisning helt på spanska."
      />

      <div className="relative bg-kalk">
        <section aria-labelledby="jamfor-rubrik" className="wrap pt-20 md:pt-28">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
                            <h2 id="jamfor-rubrik" className="display-l max-w-[16ch]">Jämför kurserna</h2>
            </div>
            <p className="max-w-[30rem] text-natt/75 lg:col-span-5 lg:pb-2">Lektionerna är 50 minuter långa. Datum och priser bekräftas av skolan.</p>
          </div>

          <div className="mt-10 overflow-hidden rounded-[20px] ring-1 ring-natt/10">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Jämförelse av kurserna</caption>
              <thead className="hidden bg-natt text-kalk md:table-header-group">
                <tr className="text-[0.85rem]">
                  <th scope="col" className="px-6 py-4 font-semibold">Kurs</th>
                  <th scope="col" className="px-4 py-4 font-semibold">För vem</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Lektioner i veckan</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Start</th>
                  <th scope="col" className="px-4 py-4 font-semibold">CSN</th>
                  <th scope="col" className="px-6 py-4"><span className="sr-only">Läs mer</span></th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.id} className="group grid grid-cols-2 gap-x-4 gap-y-2 border-t border-linje bg-white/60 p-5 first:border-t-0 transition-colors hover:bg-white md:table-row md:p-0">
                    <th scope="row" className="col-span-2 font-display text-[1.45rem] font-medium leading-tight md:px-6 md:py-5 md:text-[1.35rem]">
                      <a href={`#${c.id}`} className="hover:text-sol-mork">{c.name}</a>
                    </th>
                    <Cell k="För vem" v={c.who} />
                    <Cell k="Lektioner" v={c.lessons} />
                    <Cell k="Start" v={c.start} />
                    <Cell k="CSN" v={c.csn} />
                    <td className="hidden px-6 py-5 text-right md:table-cell">
                      <a href={`#${c.id}`} aria-label={`Läs om ${c.name}`} className="inline-grid size-10 place-items-center rounded-full bg-natt text-kalk transition-transform group-hover:translate-x-1">
                        <Arrow />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-20 md:mt-28">
          {courses.map((c, i) => (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={`${c.id}-rubrik`}
              className={`scroll-mt-24 py-20 md:py-28 ${i % 2 ? "bg-kalk" : "bg-kalk-2"}`}
            >
              <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                <div className={`lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <div className="korn-top relative aspect-[4/3] overflow-hidden rounded-[24px] bg-natt shadow-[0_40px_80px_-40px_rgba(21,19,15,.5)]">
                    <LoopVideo src={c.clip.src} poster={c.clip.poster} className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <h2 id={`${c.id}-rubrik`} className="display-l">{c.title}</h2>
                  <p className="mt-6 max-w-[36rem] text-[1.08rem] text-natt/80">{c.text}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 border-t border-natt/15">
                    {c.facts.map(([k, v]) => (
                      <div key={k} className="border-b border-natt/10 py-4">
                        <dt className="label text-grafit">{k}</dt>
                        <dd className="mt-1 text-[0.98rem]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 max-w-[36rem] text-natt/80">{c.forWho.replace(/^Dig som /, "Kursen passar dig som ")}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <A href={`/intresseanmalan?kurs=${c.id}`} className="btn btn-sol">
                      Gör en intresseanmälan <Arrow />
                    </A>
                    <A href="/csn-och-priser" className="lank font-semibold">Vad kostar det?</A>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
      <Finale />
    </>
  );
}

function Cell({ k, v }: { k: string; v: string }) {
  return (
    <td className="text-[0.95rem] text-natt/80 md:px-4 md:py-5">
      <span className="label block text-grafit md:hidden">{k}</span>
      {v}
    </td>
  );
}
