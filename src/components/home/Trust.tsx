import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { ChapterHead } from "@/components/ChapterHead";
import { Photo } from "@/components/Photo";
import { photos } from "@/data/media";

const parents = [
  { t: "Någon är alltid där", d: "Receptionen på campus är bemannad dygnet runt, alla dagar." },
  { t: "Allt på ett ställe", d: "Lektioner, boende, mat och pool ligger på samma campus." },
  { t: "Fasta dagar för de yngsta", d: "Young Adults (15–20) har schema för både lektioner och aktiviteter." },
  { t: "Vi svarar på svenska", d: "Före, under och efter resan har du och ditt barn en kontakt i Sverige." },
];

const faq = [
  {
    q: "Måste jag kunna spanska innan?",
    a: "Nej. Nybörjare börjar på fasta datum. Alla andra gör ett nivåtest när kursen börjar och hamnar i en grupp på rätt nivå.",
  },
  {
    q: "Vad kostar fyra veckor?",
    a: "Kursen kostar 9 990 kr för fyra veckor med 20 lektioner i veckan. Är du 20 år eller äldre kan CSN ge 1 037 kr i bidrag och upp till 3 129 kr i lån att leva på per vecka, plus lån till kursavgiften. Priser med boende finns på sidan om priser och CSN.",
  },
  {
    q: "Hur långt är det till stranden och stan?",
    a: "Cirka tio minuters promenad till stranden i Pedregalejo, och ungefär en kvart med buss in till centrum.",
  },
  {
    q: "Är en intresseanmälan bindande?",
    a: "Nej. Vi hör av oss, svarar på dina frågor och skickar ett prisförslag. Du bokar först när du har bestämt dig.",
  },
];

/** Kapitel 7: trygghet för föräldrar och svar på det alla undrar. */
export function Trust({ head = true }: { head?: boolean }) {
  return (
    <section aria-labelledby={head ? "trygg-rubrik" : "trygg-faq"} className="bg-kalk py-20 md:py-28">
      <div className="wrap">
        {head && (
          <ChapterHead
            n={7}
            name="För föräldrar"
            es="Tranquilos, de verdad."
            sv="Lugn, på riktigt."
            id="trygg-rubrik"
            title="Trygghet och vanliga frågor"
          />
        )}
      </div>

      <div className="wrap mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <Photo photo={photos.campusBalkonger} frame="aspect-[4/5]" sizes="(min-width: 1024px) 26vw, 100vw" />
            <ul className="flex flex-col justify-center gap-7">
              {parents.map((p, i) => (
                <li key={p.t} className="reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
                  <p className="font-display text-[1.55rem] leading-tight">{p.t}</p>
                  <p className="mt-1 text-[0.98rem] text-natt/75">{p.d}</p>
                </li>
              ))}
              {head && (
                <li>
                  <A href="/for-foraldrar" className="btn btn-natt">
                    Läs mer för föräldrar <Arrow />
                  </A>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          {head ? <h3 className="display-s">Vanliga frågor</h3> : <h2 id="trygg-faq" className="display-s">Vanliga frågor</h2>}
          <div className="mt-6 border-t border-linje">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-linje">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="pb-6 pr-8 text-natt/80">{f.a}</p>
              </details>
            ))}
          </div>
          <A href="/vanliga-fragor" className="lank mt-6 inline-block font-semibold">Fler frågor och svar</A>

        </div>
      </div>
    </section>
  );
}
