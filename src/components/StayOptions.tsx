/** Alla boendealternativ i korthet, med vad som gäller för rum och mat. Uppgifterna kommer från Malacas prislista 2027. */
const kolumner = [
  {
    titel: "Campus",
    tagg: "Vi rekommenderar",
    rader: [
      ["Rum", "Enkelrum, dubbelrum eller trebäddsrum. Det finns också rymligare rum, konstnärsrum och studios."],
      ["Mat", "Välj frukost, halvpension (frukost och lunch eller middag) eller helpension."],
      ["Bra att veta", "Restaurangen har buffé måndag till fredag. Lördagar och söndagar före kl. 19 är den stängd. Alla rum har eget badrum."],
    ],
  },
  {
    titel: "Delad lägenhet",
    rader: [
      ["Rum", "Eget rum eller dubbelrum i en lägenhet som delas av upp till sex elever."],
      ["Mat", "Du lagar själv i lägenhetens kök."],
      ["Bra att veta", "Lägenheten städas varannan vecka. 100 € i deposition betalas kontant vid ankomst."],
    ],
  },
  {
    titel: "Värdfamilj",
    rader: [
      ["Rum", "Eget rum. Dubbelrum går bara om ni är två som reser tillsammans."],
      ["Mat", "Halvpension med frukost och middag. Helpension för dig som är under 18."],
      ["Bra att veta", "Familjerna bor nära skolan."],
    ],
  },
];

export function StayOptions({ pdf }: { pdf: string }) {
  return (
    <section aria-labelledby="alternativ-rubrik" className="border-t border-linje bg-kalk py-20 md:py-28">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="alternativ-rubrik" className="display-l lg:col-span-7">Boende och mat</h2>
          <p className="max-w-[32rem] text-natt/80 lg:col-span-5 lg:pb-2">
            Du kommer på söndagen och åker hem på lördagen, så fyra veckor är 27 nätter. Alla priser per rumstyp och måltid
            finns i prislistan.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {kolumner.map((k) => (
            <article key={k.titel} className={`rounded-[22px] p-7 ${k.tagg ? "bg-natt text-kalk" : "bg-kalk-2"}`}>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-[2rem] leading-none">{k.titel}</h3>
                {k.tagg && <span className="rounded-full bg-sol px-3 py-1 text-[0.78rem] font-semibold text-natt">{k.tagg}</span>}
              </div>
              <dl className="mt-6">
                {k.rader.map(([r, t]) => (
                  <div key={r} className={`border-t py-4 ${k.tagg ? "border-kalk/15" : "border-natt/10"}`}>
                    <dt className={`label ${k.tagg ? "text-kalk/60" : "text-grafit"}`}>{r}</dt>
                    <dd className="mt-1 text-[0.97rem]">{t}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={pdf} target="_blank" rel="noopener" className="btn btn-natt">
            Ladda ner prislistan (PDF)
          </a>
          <p className="text-[0.9rem] text-grafit">Högsäsong 30 maj till 11 september: 8 € per natt tillkommer. Transfer från flygplatsen: 80 € enkel resa, 160 € tur och retur.</p>
        </div>
      </div>
    </section>
  );
}
