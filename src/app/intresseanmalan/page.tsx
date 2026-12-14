import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/site.config";
import { LeadForm } from "./LeadForm";

export const metadata: Metadata = pageMeta({
  title: "Intresseanmälan",
  description: "Berätta när du vill plugga spanska i Málaga, så skickar vi ett förslag på kurs, boende och pris. Anmälan är inte bindande.",
  path: "/intresseanmalan",
});

const steps = [
  ["Du skickar anmälan", "Det tar två minuter och är inte bindande."],
  ["Vi hör av oss", "Vi ställer några frågor och svarar på dina, på svenska."],
  ["Du får ett prisförslag", "Kurs, boende och transfer, och vad CSN kan täcka."],
  ["Du bestämmer dig", "Först när allt känns rätt bokar vi platsen hos skolan."],
];

export default function Page() {
  return (
    <>
    <JsonLd data={breadcrumbs([{ name: "Intresseanmälan", path: "/intresseanmalan" }])} />
    <section className="bg-kalk pb-24 pt-32 md:pb-32 md:pt-40">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="display-l max-w-[12ch]">Intresseanmälan</h1>
          <p className="mt-6 max-w-[30rem] text-[1.08rem] text-natt/80">
            Fyll i formuläret så hör vi av oss. Vill du hellre mejla når du oss på{" "}
            <a className="lank" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
          </p>
          <ol className="mt-12 space-y-6 border-t border-linje pt-8">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-5">
                <span className="font-display text-[2rem] leading-none text-gron">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="text-natt/75">{d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-[28px] bg-white p-6 shadow-[0_30px_80px_-40px_rgb(21_19_15/0.3)] ring-1 ring-natt/8 sm:p-8 md:p-10">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
