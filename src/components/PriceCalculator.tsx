"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import {
  boendeOchMatEur,
  boendeVal,
  csnFor,
  eurSekReserv,
  kr,
  kursKr,
  kursutbud,
  tillKr,
  type BoendeTyp,
} from "@/data/priser";

const typer: BoendeTyp[] = ["campus", "lagenhet", "familj", "inget"];

/** Räknar mjukt mot nytt värde. Hoppar direkt om användaren valt minskad rörelse. */
function useTween(target: number) {
  const [val, setVal] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = from.current;
    if (reduce || start === target) {
      from.current = target;
      setVal(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 380);
      const e = 1 - Math.pow(1 - p, 3);
      const v = start + (target - start) * e;
      from.current = v;
      setVal(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return Math.round(val / 10) * 10;
}

function Segment<T extends string>({
  label,
  value,
  options,
  onChange,
  hint,
}: {
  label: string;
  value: T;
  options: { id: T; namn: string }[];
  onChange: (v: T) => void;
  hint?: string;
}) {
  return (
    <fieldset className="mt-8">
      <legend className="text-[0.95rem] font-semibold">{label}</legend>
      {hint && <p className="mt-0.5 text-[0.85rem] text-grafit">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={`min-h-11 rounded-full px-4 text-[0.92rem] font-semibold ring-1 transition-[background-color,color,box-shadow] duration-200 ${
                on ? "bg-natt text-kalk ring-natt" : "bg-white text-natt ring-natt/12 hover:ring-natt/35"
              }`}
            >
              {o.namn}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Ikon({ typ }: { typ: BoendeTyp }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0">
      {typ === "campus" && (
        <>
          <path {...p} d="M4 20V8l8-4 8 4v12" />
          <path {...p} d="M9 20v-5h6v5M8 10.5h.01M12 10.5h.01M16 10.5h.01" />
        </>
      )}
      {typ === "lagenhet" && (
        <>
          <rect {...p} x="5" y="3.5" width="14" height="16.5" rx="1" />
          <path {...p} d="M9 7.5h.01M15 7.5h.01M9 11.5h.01M15 11.5h.01M10.5 20v-4h3v4" />
        </>
      )}
      {typ === "familj" && (
        <>
          <path {...p} d="M3.5 11 12 4l8.5 7M6 9.5V20h12V9.5" />
          <path {...p} d="M12 17.5s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6Z" />
        </>
      )}
      {typ === "inget" && (
        <>
          <path {...p} d="M5 6.5h9a3 3 0 0 1 3 3V19H8a3 3 0 0 1-3-3Z" />
          <path {...p} d="M17 9.5h2V19M9 10.5h4M9 13.5h4" />
        </>
      )}
    </svg>
  );
}

/** Priskalkylator: kurs, längd, boende, rum, mat och CSN. Euro räknas om med dagens kurs från ECB. */
export function PriceCalculator() {
  const uid = useId();
  const [kursId, setKursId] = useState("intensiv20");
  const [veckor, setVeckor] = useState(4);
  const [typ, setTyp] = useState<BoendeTyp>("campus");
  const [rum, setRum] = useState("enkel");
  const [mat, setMat] = useState("halv");
  const [csn, setCsn] = useState<"ja" | "nej">("ja");
  const [kurs, setKurs] = useState(eurSekReserv);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=SEK", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        const rate = d?.rates?.SEK;
        if (typeof rate === "number" && rate > 5 && rate < 20) setKurs({ rate, datum: d.date });
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const k = kursutbud.find((x) => x.id === kursId)!;
  const vIdx = Math.max(0, k.veckor.indexOf(veckor));

  const valjKurs = (id: string) => {
    const nk = kursutbud.find((x) => x.id === id)!;
    setKursId(id);
    if (!nk.veckor.includes(veckor)) setVeckor(nk.veckor.reduce((a, b) => (Math.abs(b - veckor) < Math.abs(a - veckor) ? b : a)));
    setCsn(nk.ungdom ? "nej" : "ja");
  };
  const valjTyp = (t: BoendeTyp) => {
    setTyp(t);
    setRum("enkel");
    setMat(t === "campus" || t === "familj" ? "halv" : "ingen");
  };
  const stegVecka = (d: number) => {
    const i = Math.min(k.veckor.length - 1, Math.max(0, vIdx + d));
    setVeckor(k.veckor[i]);
  };

  const r = useMemo(() => {
    const kp = kursKr(k, veckor, kurs.rate);
    const bm = boendeOchMatEur(typ, rum, mat, veckor);
    const boendeKr = bm === "ej" ? null : tillKr(bm.boende, kurs.rate);
    const matKr = bm === "ej" || bm.mat === null ? null : tillKr(bm.mat, kurs.rate);
    const delsumma = (kp?.kr ?? 0) + (boendeKr ?? 0) + (matKr ?? 0);
    const komplett = !!kp && boendeKr !== null && matKr !== null;
    const stod = kp && veckor >= 3 && !k.ungdom ? csnFor(veckor, kp.kr) : null;
    return { kp, bm, boendeKr, matKr, delsumma, komplett, stod };
  }, [k, veckor, typ, rum, mat, kurs.rate]);

  const b = boendeVal[typ];
  const medCsn = csn === "ja" && !!r.stod;
  const andel = medCsn && r.delsumma > 0 ? Math.min(1, r.stod!.totalt / r.delsumma) : 0;
  // Positivt = det som blir över av CSN, negativt = det du betalar själv. Avrundat till hundratal.
  const saldo = medCsn ? Math.round((r.stod!.totalt - r.delsumma) / 100) * 100 : -r.delsumma;

  const totalVisad = useTween(r.delsumma);
  const saldoVisad = useTween(saldo);

  const ungefar = !(r.kp?.fast && typ === "inget");
  const datum = new Date(kurs.datum).toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" });
  const veckaOrd = (v: number) => (v === 1 ? "vecka" : "veckor");
  const rumNamn = b.rum.find((x) => x.id === rum)?.namn;
  const matNamn = typ === "campus" ? b.mat.find((x) => x.id === mat)?.namn : undefined;
  const matSaknas = !!matNamn && mat !== "ingen" && r.matKr === null;

  // Valen följer med till intresseanmälan, så att vi ser vad kunden räknade på.
  const formKurs: Record<string, string> = { intensiv20: "intensiv", intensiv24: "intensiv", intensiv26: "intensiv", super30: "intensiv", "young-adults": "young-adults", dele: "dele", matlagning: "dans-och-mat", dans: "dans-och-mat", hispanic: "sabbatsar" };
  const valMat = b.mat.length > 1 ? b.mat.find((x) => x.id === mat)?.namn : undefined;
  const valText = [`${k.namn}, ${veckor} ${veckaOrd(veckor)}`, typ === "inget" ? "eget boende" : `${b.namn.toLowerCase()}${rumNamn ? ` (${rumNamn.toLowerCase()}${valMat ? `, ${valMat.toLowerCase()}` : ""})` : ""}`].join(", ");
  const anmalan = `/intresseanmalan?kurs=${formKurs[k.id] ?? "vet-inte"}&veckor=${veckor}&val=${encodeURIComponent(valText)}`;

  const csnSkal = k.ungdom
    ? "Young Adults är för dig under 20 år, så CSN räknas inte in."
    : veckor < 3
      ? "CSN kräver att kursen är minst tre veckor lång."
      : null;

  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-30px_rgb(21_19_15/0.35)] ring-1 ring-natt/8 lg:grid lg:grid-cols-[1.2fr_1fr]">
      {/* Val */}
      <div className="p-6 sm:p-8 md:p-10">
        <label htmlFor={`${uid}-kurs`} className="text-[0.95rem] font-semibold">Kurs</label>
        <div className="relative mt-3">
          <select
            id={`${uid}-kurs`}
            value={kursId}
            onChange={(e) => valjKurs(e.target.value)}
            className="w-full appearance-none rounded-[14px] bg-kalk px-4 py-3.5 pr-11 text-[1.02rem] font-semibold ring-1 ring-natt/10 transition-shadow hover:ring-natt/30 focus:outline-none focus:ring-2 focus:ring-natt"
          >
            {kursutbud.map((x) => (
              <option key={x.id} value={x.id}>{x.namn}</option>
            ))}
          </select>
          <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
            <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
        <p className="mt-2 text-[0.88rem] text-grafit">{k.text}</p>

        <div className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <label htmlFor={`${uid}-veckor`} className="text-[0.95rem] font-semibold">Hur länge</label>
            <p className="font-display text-[2rem] leading-none tabular-nums" aria-hidden="true">
              {veckor} <span className="text-[1.1rem] text-grafit">{veckaOrd(veckor)}</span>
            </p>
          </div>
          {k.veckor.length > 1 ? (
            <div className="mt-4 flex items-center gap-3">
              <button type="button" onClick={() => stegVecka(-1)} disabled={vIdx === 0} aria-label="Kortare" className="grid size-10 shrink-0 place-items-center rounded-full bg-kalk ring-1 ring-natt/10 transition hover:ring-natt/35 disabled:opacity-35">
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3"><path d="M2 6h8" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
              <input
                id={`${uid}-veckor`}
                type="range"
                min={0}
                max={k.veckor.length - 1}
                step={1}
                value={vIdx}
                onChange={(e) => setVeckor(k.veckor[Number(e.target.value)])}
                aria-valuetext={`${veckor} ${veckaOrd(veckor)}`}
                className="kalk-range w-full"
                style={{ ["--fyll" as string]: `${(vIdx / (k.veckor.length - 1)) * 100}%` }}
              />
              <button type="button" onClick={() => stegVecka(1)} disabled={vIdx === k.veckor.length - 1} aria-label="Längre" className="grid size-10 shrink-0 place-items-center rounded-full bg-kalk ring-1 ring-natt/10 transition hover:ring-natt/35 disabled:opacity-35">
                <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3"><path d="M2 6h8M6 2v8" stroke="currentColor" strokeWidth="1.8" /></svg>
              </button>
            </div>
          ) : (
            <p className="mt-2 text-[0.88rem] text-grafit">Kursen är alltid {veckor} veckor.</p>
          )}
        </div>

        <fieldset className="mt-9">
          <legend className="text-[0.95rem] font-semibold">Boende</legend>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            {typer.map((t) => {
              const on = typ === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  onClick={() => valjTyp(t)}
                  className={`flex flex-col items-start gap-2 rounded-[16px] p-4 text-left transition-[background-color,box-shadow] duration-200 ${
                    on ? "bg-kalk ring-2 ring-natt" : "bg-white ring-1 ring-natt/12 hover:ring-natt/35"
                  }`}
                >
                  <span className={`flex w-full items-center justify-between ${on ? "text-sol" : "text-grafit"}`}>
                    <Ikon typ={t} />
                    <span className={`grid size-5 place-items-center rounded-full ring-1 transition ${on ? "bg-natt ring-natt" : "ring-natt/20"}`}>
                      {on && <svg aria-hidden="true" viewBox="0 0 12 12" className="size-2.5 text-kalk"><path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>}
                    </span>
                  </span>
                  <span className="font-semibold leading-tight">{boendeVal[t].namn}</span>
                  <span className="text-[0.84rem] leading-snug text-grafit">{boendeVal[t].text}</span>
                  {t === "campus" && (
                    <span className="whitespace-nowrap rounded-full bg-sol px-2.5 py-0.5 text-[0.72rem] font-semibold text-natt">Vi rekommenderar</span>
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        {b.rum.length > 0 && <Segment label="Rum" value={rum} options={b.rum.map((x) => ({ id: x.id, namn: x.namn }))} onChange={setRum} />}
        {b.mat.length > 1 && <Segment label="Mat" value={mat} options={b.mat.map((x) => ({ id: x.id, namn: x.namn }))} onChange={setMat} />}

        <Segment
          label="CSN"
          hint="Studiemedel kan du få från andra halvåret det år du fyller 20."
          value={csn}
          options={[
            { id: "ja", namn: "Räkna med CSN" },
            { id: "nej", namn: "Utan CSN" },
          ]}
          onChange={setCsn}
        />
      </div>

      {/* Resultat */}
      <div className="bg-natt text-kalk">
        <div className="flex flex-col p-6 sm:p-8 md:p-10 lg:sticky lg:top-20" aria-live="polite">
          <p className="text-[0.92rem] text-kalk/65">
            {k.namn}, {veckor} {veckaOrd(veckor)}
          </p>
          <p className="mt-3 whitespace-nowrap font-display text-[clamp(2.6rem,5.2vw,3.8rem)] leading-none tabular-nums">
            {ungefar && <span className="mr-2 text-[0.5em] text-kalk/60">ca</span>}
            {kr(totalVisad)}
          </p>
          {matSaknas && <p className="mt-2 text-[0.86rem] text-sol-2">Plus mat, som vi räknar fram i prisförslaget.</p>}

          <dl className="mt-7 space-y-3 text-[0.95rem]">
            <div className="flex items-baseline gap-3">
              <dt className="text-kalk/80">Kurs</dt>
              <span aria-hidden="true" className="flex-1 border-b border-dotted border-kalk/20" />
              <dd className="whitespace-nowrap tabular-nums">{r.kp ? `${r.kp.fast ? "" : "ca "}${kr(r.kp.kr)}` : "–"}</dd>
            </div>
            {typ !== "inget" && (
              <div className="flex items-baseline gap-3">
                <dt className="text-kalk/80">{b.namn}{rumNamn ? `, ${rumNamn.toLowerCase()}` : ""}</dt>
                <span aria-hidden="true" className="flex-1 border-b border-dotted border-kalk/20" />
                <dd className="whitespace-nowrap tabular-nums">{r.boendeKr === null ? "–" : `ca ${kr(r.boendeKr)}`}</dd>
              </div>
            )}
            {matNamn && mat !== "ingen" && (
              <div className="flex items-baseline gap-3">
                <dt className="text-kalk/80">{matNamn}</dt>
                <span aria-hidden="true" className="flex-1 border-b border-dotted border-kalk/20" />
                <dd className="whitespace-nowrap tabular-nums">{r.matKr === null ? "i prisförslaget" : `ca ${kr(r.matKr)}`}</dd>
              </div>
            )}
          </dl>

          {r.bm === "ej" && <p className="mt-4 text-[0.88rem] text-sol-2">Delad lägenhet bokas för minst två veckor.</p>}

          <div className="mt-8 rounded-[20px] bg-kalk/[0.06] p-5 ring-1 ring-kalk/10">
            {csn === "ja" && csnSkal && <p className="mb-4 text-[0.9rem] text-kalk/75">{csnSkal}</p>}
            {medCsn ? (
              <>
                <div className="flex items-baseline justify-between gap-3 text-[0.92rem]">
                  <span className="text-kalk/75">CSN kan ge</span>
                  <span className="font-semibold tabular-nums text-sol-2">{kr(r.stod!.totalt)}</span>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-kalk/15" role="img" aria-label={`CSN täcker ${Math.round(andel * 100)} procent av priset`}>
                  <div className="h-full rounded-full bg-sol transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${andel * 100}%` }} />
                </div>
                <p className="mt-3 text-[0.82rem] leading-relaxed text-kalk/60">
                  {kr(r.stod!.bidrag)} i bidrag, {kr(r.stod!.leva)} i lån att leva på och {kr(r.stod!.kursOchForsakring)} i lån till kurs och försäkring.
                </p>
                <div className="mt-5 border-t border-kalk/12 pt-5">
                  {saldo >= 0 ? (
                    <>
                      <p className="text-[0.92rem] text-kalk/75">{matSaknas ? "CSN räcker till kurs och boende, och över blir" : "CSN räcker till allt, och över blir"}</p>
                      <p className="mt-1 whitespace-nowrap font-display text-[2.6rem] leading-none tabular-nums text-sol-2">
                        <span className="mr-2 text-[0.5em] text-kalk/60">ca</span>{kr(Math.max(0, saldoVisad))}
                      </p>
                      <p className="mt-2 text-[0.85rem] text-kalk/65">
                        {matSaknas
                          ? "Maten på campus räknar vi fram i prisförslaget, och den dras från det här."
                          : typ === "inget"
                          ? "Pengar till ditt eget boende, mat och flyg."
                          : mat === "ingen" || typ === "lagenhet"
                            ? "Pengar till mat, flyg och det du behöver på plats."
                            : "Pengar till flyg och det du behöver på plats."}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-[0.92rem] text-kalk/75">{matSaknas ? "Kvar att betala själv, utöver mat" : "Kvar att betala själv"}</p>
                      <p className="mt-1 whitespace-nowrap font-display text-[2.6rem] leading-none tabular-nums">
                        {saldo >= 0 ? "0 kr" : <><span className="mr-2 text-[0.5em] text-kalk/60">ca</span>{kr(Math.max(0, -saldoVisad))}</>}
                      </p>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <p className="text-[0.92rem] text-kalk/75">Att betala</p>
                <p className="mt-1 whitespace-nowrap font-display text-[2.6rem] leading-none tabular-nums">
                  {ungefar && <span className="mr-2 text-[0.5em] text-kalk/60">ca</span>}
                  {kr(Math.max(0, -saldoVisad))}
                </p>
                {csn === "nej" && r.stod && (
                  <button type="button" onClick={() => setCsn("ja")} className="mt-3 text-[0.88rem] font-semibold text-sol-2 underline decoration-sol-2/40 underline-offset-4 hover:decoration-sol-2">
                    Se vad CSN kan täcka
                  </button>
                )}
              </>
            )}
          </div>

          <div className="mt-8">
            <A href={anmalan} className="btn btn-sol w-full justify-center sm:w-auto">
              Få ett exakt prisförslag <Arrow />
            </A>
            <p className="mt-3 text-[0.86rem] text-kalk/60">Flyg och transfer ingår inte.</p>
          </div>

          <details className="group mt-6 border-t border-kalk/12 pt-4 text-[0.8rem] leading-relaxed text-kalk/55">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-kalk/70 hover:text-kalk [&::-webkit-details-marker]:hidden">
              Så räknar vi
              <span aria-hidden="true" className="text-[1rem] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2">
              Intensivkurs med 20 lektioner i 2, 4, 8, 12 eller 24 veckor har fast pris i kronor. Övriga kurser, boende och mat är
              Malaca Institutos priser i euro, omräknade med ECB:s kurs den {datum} (1 € = {kurs.rate.toFixed(2).replace(".", ",")} kr).
              Anmälningsavgiften ingår. Under högsäsong, 30 maj till 11 september, tillkommer 8 € per natt för boendet. Lånen från CSN
              betalas tillbaka, bidraget gör det inte, och det är CSN som beslutar vad du får.
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
