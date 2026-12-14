"use client";

import { useId, useMemo, useState } from "react";
import { ChapterHead } from "@/components/ChapterHead";

import { csn2027, kr } from "@/data/priser";

function eligibility(birthYear: number, today = new Date()) {
  const from = new Date(birthYear + 20, 6, 1); // 1 juli det år du fyller 20
  return { already: today >= from, year: birthYear + 20 };
}

/** Kapitel 6: när kan jag få CSN? En fråga, ett svar. */
export function Csn({ head = true }: { head?: boolean }) {
  const id = useId();
  const [value, setValue] = useState("");
  const thisYear = new Date().getFullYear();
  const year = Number(value);
  const valid = value.length === 4 && year >= thisYear - 80 && year <= thisYear - 12;
  const result = useMemo(() => (valid ? eligibility(year) : null), [valid, year]);

  return (
    <section id="csn" aria-labelledby="csn-rubrik" className="bg-kalk-2 py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          {head && (
            <ChapterHead
              n={6}
              name="CSN"
              es="¿Y el dinero?"
              sv="Och pengarna?"
              id="csn-rubrik"
              title="CSN för språkkurs i Spanien"
            />
          )}
          {!head && <h2 id="csn-rubrik" className="display-l">Kan du få CSN?</h2>}
          <p className="reveal mt-8 max-w-[34rem] text-[1.12rem] text-natt/80">
            Är du 20 år eller äldre kan du få studiemedel för en språkkurs i Spanien, precis som för studier hemma. Det
            gäller från den 1 juli det år du fyller 20, om kursen hålls på plats och uppfyller tre villkor:
          </p>
          <ol className="mt-8 space-y-4">
            {[
              "Minst tre veckor lång.",
              "Minst halvfart. 20 lektioner i veckan räknas som heltid.",
              "Avslutas med ett prov där du blir godkänd eller underkänd.",
            ].map((t, i) => (
              <li key={t} className="reveal flex gap-4" style={{ ["--d" as string]: `${i * 80}ms` }}>
                <span className="font-display text-[1.6rem] leading-none text-gron">{i + 1}</span>
                <span className="pt-1">{t}</span>
              </li>
            ))}
          </ol>
          <p className="reveal mt-8 text-[0.95rem] text-grafit">
            CSN vill ha blanketten Intyg om språkkurs (5509W) ifylld av skolan. Den ordnar vi åt dig.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="reveal rounded-[22px] bg-natt p-7 text-kalk md:p-10">
            <label htmlFor={id} className="font-display block text-[1.9rem] leading-tight">
              Vilket år är du född?
            </label>
            <p className="mt-1 text-[0.95rem] text-kalk/70">Så räknar vi ut när du kan få studiemedel.</p>
            <input
              id={id}
              inputMode="numeric"
              autoComplete="bday-year"
              maxLength={4}
              placeholder="t.ex. 2007"
              value={value}
              onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 4))}
              className="mt-6 h-14 w-full rounded-[12px] bg-kalk px-4 text-[1.25rem] text-natt outline-none placeholder:text-grafit focus-visible:ring-2 focus-visible:ring-sol"
            />

            <div aria-live="polite" className="mt-8 min-h-[7.5rem] border-t border-kalk/15 pt-6">
              {!result && value.length === 4 && <p className="text-kalk/80">Skriv ett födelseår med fyra siffror, till exempel 2007.</p>}
              {!result && value.length < 4 && (
                <p className="text-kalk/60">Svaret visas här.</p>
              )}
              {result?.already && (
                <>
                  <p className="font-display text-[2.4rem] leading-none text-sol-2">Redan nu</p>
                  <p className="mt-3 text-kalk/85">Du kan få studiemedel för en språkkurs som uppfyller villkoren.</p>
                </>
              )}
              {result && !result.already && (
                <>
                  <p className="font-display text-[2.4rem] leading-none text-sol-2">Från 1 juli {result.year}</p>
                  <p className="mt-3 text-kalk/85">
                    Innan dess kan du åka på Young Adults eller en kortare kurs som du betalar själv.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 rounded-[14px] bg-natt-2 p-5 text-[0.92rem] leading-relaxed text-kalk/75">
              <p>
                På heltid 2027 kan du få <span className="text-kalk">{kr(csn2027.bidrag)}</span> i bidrag och{" "}
                <span className="text-kalk">{kr(csn2027.lan + csn2027.merkostnadslan)}</span> i lån att leva på varje vecka.
                Till kursavgiften kan du låna upp till <span className="text-kalk">{kr(csn2027.kursavgiftMax)}</span> i veckan.
              </p>
              <p className="mt-3 text-[0.82rem] text-kalk/55">
                Enligt <a className="lank" href="https://www.csn.se" rel="noopener">csn.se</a>. Bidraget behöver inte betalas tillbaka.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
