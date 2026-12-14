import Image from "next/image";
import { azulejo } from "@/components/Azulejo";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { ChapterHead } from "@/components/ChapterHead";
import { Photo } from "@/components/Photo";
import { photos } from "@/data/media";

const facts = [
  "25 lektionssalar och studiecenter",
  "Residens med ett nittiotal rum, alla med eget badrum",
  "Pool, tre terrasser och trädgård",
  "Dansstudio, övningskök och ett litet gym",
  "Restaurang och bar på campus",
  "Reception bemannad dygnet runt",
];

const stays = [
  {
    es: "La residencia",
    title: "Residenset på campus",
    tone: "bg-gron",
    rows: [
      ["Var", "På campus, några steg från lektionerna"],
      ["Rum", "Enkel-, dubbel- eller trebäddsrum, alla med eget badrum"],
      ["Mat", "Frukost och middag ingår"],
      ["På området", "Lektioner, restaurang, pool, trädgård och reception dygnet runt"],
    ],
    fit: "Dig som vill ha nära till allt.",
  },
  {
    es: "El piso",
    title: "Delad lägenhet",
    tone: "bg-azulejo",
    rows: [
      ["Var", "På campus eller inom tio minuters promenad"],
      ["Rum", "Eget rum i en lägenhet som du delar med andra elever"],
      ["Mat", "Du lagar själv i det gemensamma köket"],
    ],
    fit: "Dig som vill klara dig själv.",
  },
  {
    es: "La familia",
    title: "Värdfamilj",
    tone: "bg-sol",
    rows: [
      ["Var", "Hos en spansk familj nära skolan"],
      ["Rum", "Eget rum i familjens hem"],
      ["Mat", "Halvpension, frukost och middag"],
    ],
    fit: "Dig som vill prata spanska även hemma.",
  },
];

/** Kapitel 4: campus och boende, med Malacas egna foton. */
export function Campus({ head = true }: { head?: boolean }) {
  return (
    <section aria-labelledby="campus-rubrik" className="bg-kalk py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Photo
              photo={photos.campusBalkonger}
              frame="aspect-[3/4] lg:aspect-[2/3]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          {head && (
            <ChapterHead
              n={4}
              name="Campus och boende"
              es="Bienvenido a casa."
              sv="Välkommen hem."
              id="campus-rubrik"
              title="Campus och boende"
            />
          )}
          {!head && <h2 id="campus-rubrik" className="display-l max-w-[14ch]">Campus</h2>}
          <p className="reveal mt-8 max-w-[36rem] text-[1.12rem] text-natt/80">
            Skolan ligger i ett lugnt villaområde på kullen ovanför Pedregalejo. Lektioner, boende, mat och pool finns på
            samma område, och bussen in till centrum tar ungefär en kvart.
          </p>

          <ul className="mt-10 grid gap-x-8 border-t border-linje sm:grid-cols-2">
            {facts.map((f, i) => (
              <li key={f} className="reveal flex gap-3 border-b border-linje py-4" style={{ ["--d" as string]: `${i * 60}ms` }}>
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-gron" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-6 sm:grid-cols-[1.35fr_1fr]">
            <Photo photo={photos.campusPool} frame="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
            <Photo photo={photos.campusTradgard} frame="aspect-[4/3] sm:aspect-[3/4]" sizes="(min-width: 1024px) 22vw, 100vw" />
          </div>

        </div>
      </div>

      <div className="wrap mt-24 md:mt-32">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display-l">Bo på campus</h2>
          </div>
          <p className="max-w-[30rem] text-natt/75 lg:col-span-5 lg:pb-2">
            Vi rekommenderar residenset på skolans campus. Du har nära till lektionerna, maten ingår och receptionen är
            bemannad dygnet runt. Är du 20 år eller äldre kan CSN:s lån att leva på täcka boendet.
          </p>
        </div>

        {(() => {
          const [first, ...rest] = stays;
          return (
            <>
              <article className="mt-10 grid overflow-hidden rounded-[24px] bg-natt text-kalk lg:grid-cols-2">
                <div className="relative min-h-[18rem]">
                  <Image quality={85} src={photos.rum.src} alt={photos.rum.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" placeholder="blur" className="object-cover object-[60%_50%]" />
                </div>
                <div className="flex flex-col p-7 md:p-10">
                  <p className="w-max rounded-full bg-sol px-3 py-1 text-[0.8rem] font-semibold text-natt">Vi rekommenderar</p>
                  <h3 className="mt-5 font-display text-[2.4rem] leading-none md:text-[2.8rem]">{first.title}</h3>
                  <dl className="mt-6">
                    {first.rows.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-kalk/15 py-4 last:border-b-0">
                        <dt className="label pt-0.5 text-kalk/60">{k}</dt>
                        <dd className="text-[1rem]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto pt-8">
                    <A href="/intresseanmalan" className="btn btn-sol">Få ett prisförslag <Arrow /></A>
                  </div>
                </div>
              </article>

              <h3 className="mt-16 font-sans text-[1.05rem] font-semibold tracking-normal">Andra sätt att bo</h3>
              <ul className="mt-5 grid gap-6 md:grid-cols-2">
                {rest.map((s) => (
                  <li key={s.title} className="flex flex-col overflow-hidden rounded-[22px] bg-white/70 ring-1 ring-natt/10">
                    <div className={`relative overflow-hidden px-7 pb-6 pt-12 text-kalk ${s.tone}`}>
                      <span aria-hidden="true" className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: azulejo, backgroundSize: "56px" }} />
                      <h4 className="relative font-display text-[2rem] leading-none">{s.title}</h4>
                    </div>
                    <dl className="flex-1 px-7 pt-3">
                      {s.rows.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-natt/10 py-4 last:border-b-0">
                          <dt className="label pt-0.5 text-grafit">{k}</dt>
                          <dd className="text-[0.98rem]">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
            </>
          );
        })()}
        <div className="mt-10">
          <A href="/csn-och-priser#raknare" className="btn btn-kontur">Räkna ut ditt pris</A>
        </div>
      </div>
    </section>
  );
}
