import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { csn2027, kr, kurspris } from "@/data/priser";

const fran = kurspris[0];
const langst = kurspris[kurspris.length - 1];
const leva = csn2027.lan + csn2027.merkostnadslan;

/** Priset på startsidan: kursen från, och vad CSN ger per vecka. Totalbelopp visas på prissidan. */
export function PriceTeaser() {
  const rader = [
    { namn: `Kurs, ${fran.veckor} veckor`, v: kr(fran.kr) },
    { namn: "Kurs per vecka, vid längre kurser", v: `från ${kr(Math.round(langst.kr / langst.veckor))}` },
    { namn: "CSN per vecka, bidrag och lån att leva på", v: kr(csn2027.bidrag + leva), csn: true },
  ];
  return (
    <section aria-labelledby="pris-rubrik" className="bg-kalk-2 py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <h2 id="pris-rubrik" className="display-l max-w-[14ch]">Vad det kostar</h2>
          <p className="mt-6 max-w-[34rem] text-[1.1rem] text-natt/80">
            Kursen kostar från {kr(fran.kr)} för {fran.veckor} veckor, med 20 lektioner i veckan och anmälningsavgiften
            inräknad. Ju längre du stannar, desto lägre blir priset per vecka.
          </p>
          <p className="mt-4 max-w-[34rem] text-natt/80">
            Är du 20 år eller äldre kan CSN ge {kr(csn2027.bidrag)} i bidrag och upp till {kr(leva)} i lån att leva på varje
            vecka, och du kan låna till kursavgiften. Med CSN betalar du resten när kursen börjar.
          </p>
          <div className="mt-8">
            <div className="flex flex-wrap gap-3">
              <A href="/csn-och-priser#raknare" className="btn btn-natt">
                Räkna ut ditt pris <Arrow />
              </A>
              <a href="/sprakstudier-priser-2027.pdf" target="_blank" rel="noopener" className="btn btn-kontur">
                Prislista (PDF)
              </a>
            </div>
            <p className="mt-5 text-natt/80">
              Läs mer om att <A href="/plugga-spanska" className="lank">plugga spanska till ett bra pris</A> och om att{" "}
              <A href="/plugga-i-spanien" className="lank">plugga i Spanien</A>.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[22px] bg-kalk p-6 ring-1 ring-natt/10 md:p-8">
            <p className="text-[0.95rem] font-semibold">Priser 2027</p>
            <ul className="mt-4 divide-y divide-natt/10">
              {rader.map((r) => (
                <li key={r.namn} className="flex items-baseline justify-between gap-4 py-4">
                  <span className={r.csn ? "text-sol-mork" : "text-natt/75"}>{r.namn}</span>
                  <span className={`whitespace-nowrap font-display text-[1.6rem] leading-none ${r.csn ? "text-sol-mork" : ""}`}>{r.v}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.82rem] text-grafit">Bidraget behöver du inte betala tillbaka. Lånen betalas tillbaka till CSN.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
