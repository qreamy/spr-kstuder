import type { Metadata } from "next";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { Finale } from "@/components/home/Finale";
import { allFaq, faqGroups } from "@/data/faq";

export const metadata: Metadata = pageMeta({
  title: "Vanliga frågor om språkresa till Málaga och CSN",
  description:
    "Svar på vanliga frågor om språkresor till Málaga: vad det kostar, hur mycket CSN du kan få, vilken kurs som passar, boende och trygghet för ungdomar.",
  path: "/vanliga-fragor",
});

const slug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([{ name: "Vanliga frågor", path: "/vanliga-fragor" }]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: allFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <section className="bg-kalk pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h1 className="display-l">Vanliga frågor</h1>
              <p className="mt-6 max-w-[26rem] text-[1.08rem] text-natt/80">
                Om priser, CSN, kurserna och boendet. Hittar du inte svaret kan du mejla oss eller göra en intresseanmälan.
              </p>
              <nav aria-label="Ämnen" className="mt-8">
                <ul className="space-y-2">
                  {faqGroups.map((g) => (
                    <li key={g.title}>
                      <a href={`#${slug(g.title)}`} className="lank">{g.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="space-y-16 lg:col-span-8">
            {faqGroups.map((g) => (
              <section key={g.title} id={slug(g.title)} aria-labelledby={`${slug(g.title)}-rubrik`} className="scroll-mt-32">
                <h2 id={`${slug(g.title)}-rubrik`} className="display-m">{g.title}</h2>
                <div className="mt-6 border-t border-linje">
                  {g.items.map((f) => (
                    <details key={f.q} className="group border-b border-linje">
                      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                        <h3 className="font-sans text-[1.1rem] font-semibold leading-snug tracking-normal">{f.q}</h3>
                        <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                          <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                          <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                        </span>
                      </summary>
                      <p className="max-w-[44rem] pb-6 pr-8 text-natt/80">{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <A href="/intresseanmalan" className="btn btn-sol">
              Gör en intresseanmälan <Arrow />
            </A>
          </div>
        </div>
      </section>
      <Finale />
    </>
  );
}
