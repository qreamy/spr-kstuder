import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { csn2027, kr, kurspris } from "@/data/priser";
import type { Faq } from "@/data/faq";

/** Gemensamma delar för guidesidorna (/plugga-i-spanien, /plugga-spanska): löptext, priskort och frågor. */

export function GuideBody({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="bg-kalk py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="guide space-y-14 lg:col-span-7">{children}</div>
        {aside && (
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">{aside}</div>
          </aside>
        )}
      </div>
    </section>
  );
}

export function GuideSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-rubrik`} id={id} className="scroll-mt-28">
      <h2 id={`${id}-rubrik`} className="display-m">{title}</h2>
      <div className="mt-5 space-y-4 text-[1.08rem] leading-relaxed text-natt/85">{children}</div>
    </section>
  );
}

/** Kurspriserna i kronor, med pris per vecka. */
export function PriceTable() {
  return (
    <div className="overflow-hidden rounded-[18px] ring-1 ring-natt/10">
      <table className="w-full text-left text-[1rem]">
        <caption className="sr-only">Kurspris 2027, intensivkurs med 20 lektioner i veckan, anmälningsavgift inräknad</caption>
        <thead className="bg-kalk-2 text-[0.88rem] text-natt/70">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Längd</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Kurspris</th>
            <th scope="col" className="px-4 py-3 text-right font-semibold">Per vecka</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-natt/10 bg-white">
          {kurspris.map((r) => (
            <tr key={r.veckor}>
              <th scope="row" className="px-4 py-3 font-normal">{r.veckor} veckor</th>
              <td className="px-4 py-3 text-right font-semibold tabular-nums">{kr(r.kr)}</td>
              <td className="px-4 py-3 text-right tabular-nums text-natt/70">{kr(Math.round(r.kr / r.veckor))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Priskortet i sidspalten. */
export function PriceAside({ heading }: { heading: string }) {
  const fran = kurspris[0];
  const leva = csn2027.bidrag + csn2027.lan + csn2027.merkostnadslan;
  return (
    <div className="rounded-[24px] bg-natt p-7 text-kalk md:p-8">
      <p className="text-[0.95rem] text-kalk/70">{heading}</p>
      <p className="mt-2 font-display text-[3rem] leading-none">
        <span className="mr-2 text-[0.45em] text-kalk/60">från</span>
        {kr(fran.kr)}
      </p>
      <p className="mt-2 text-[0.95rem] text-kalk/70">
        {fran.veckor} veckors kurs, 20 lektioner i veckan, anmälningsavgift inräknad.
      </p>
      <div className="mt-6 border-t border-kalk/15 pt-5">
        <p className="text-[0.95rem] text-kalk/75">CSN per vecka, från 20 år</p>
        <p className="mt-1 font-display text-[2rem] leading-none text-sol-2">{kr(leva)}</p>
        <p className="mt-2 text-[0.85rem] text-kalk/60">
          {kr(csn2027.bidrag)} i bidrag och resten i lån att leva på. Du kan också låna till kursavgiften.
        </p>
      </div>
      <div className="mt-7 flex flex-col gap-3">
        <A href="/csn-och-priser#raknare" className="btn btn-sol justify-center">
          Räkna ut ditt pris <Arrow />
        </A>
        <A href="/intresseanmalan" className="btn justify-center bg-kalk/10 text-kalk hover:bg-kalk/20">
          Gör en intresseanmälan
        </A>
      </div>
    </div>
  );
}

export function GuideFaq({ items, title = "Vanliga frågor" }: { items: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="guide-faq-rubrik" className="bg-kalk-2 py-20 md:py-28">
      <div className="wrap max-w-[52rem]">
        <h2 id="guide-faq-rubrik" className="display-m">{title}</h2>
        <div className="mt-8 border-t border-linje">
          {items.map((f) => (
            <details key={f.q} className="group border-b border-linje">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="font-sans text-[1.1rem] font-semibold leading-snug tracking-normal">{f.q}</h3>
                <span aria-hidden="true" className="text-[1.4rem] leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 text-[1.05rem] leading-relaxed text-natt/80">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8">
          <A href="/vanliga-fragor" className="lank">Fler frågor och svar</A>
        </p>
      </div>
    </section>
  );
}

export const faqJsonLd = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
