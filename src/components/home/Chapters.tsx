import Image from "next/image";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { ChapterHead } from "@/components/ChapterHead";
import { photos, type Photo } from "@/data/media";

type Ch = { n: number; href: string; title: string; es: string; text: string; photo: Photo };

const chapters: Ch[] = [
  { n: 4, href: "/boende", title: "Campus och boende", es: "Bienvenido a casa.", text: "Residens, delad lägenhet eller värdfamilj.", photo: photos.campusBalkonger },
  { n: 5, href: "/malaga", title: "Málaga", es: "Una ciudad que lo tiene todo.", text: "Gamla stan, stränderna och hur du tar dig in till centrum.", photo: photos.lariosJul },
  { n: 6, href: "/csn-och-priser", title: "CSN och priser", es: "¿Y el dinero?", text: "Se när du kan få studiemedel och vad kursen kostar.", photo: photos.campusPool },
  { n: 7, href: "/for-foraldrar", title: "För föräldrar", es: "Tranquilos, de verdad.", text: "Boende, tillsyn och vanliga frågor.", photo: photos.rum },
];

/** Kapitelval, som menyn på en film: fyra stora ingångar till undersidorna. */
export function Chapters() {
  return (
    <section aria-labelledby="kapitel-rubrik" className="bg-kalk py-24 md:py-32">
      <div className="wrap">
        <ChapterHead
          n="4–7"
          name="Läs vidare"
          es="Elige tu capítulo."
          sv="Välj ditt kapitel."
          id="kapitel-rubrik"
          title="Läs mer"
        />
      </div>
      <ul className="wrap mt-14 grid gap-5 sm:grid-cols-2">
        {chapters.map((c, i) => (
          <li key={c.href} className="reveal" style={{ ["--d" as string]: `${i * 80}ms` }}>
            <A href={c.href} className="group relative block overflow-hidden rounded-[22px] bg-natt text-kalk">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] lg:aspect-[16/10]">
                <Image quality={85}
                  src={c.photo.src}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,19,15,.1)_0%,rgba(21,19,15,.35)_35%,rgba(21,19,15,.92)_100%)]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h3 className=" text-[clamp(2rem,3.6vw,3rem)] leading-none">{c.title}</h3>
                <p className="mt-3 flex items-end justify-between gap-6 text-[0.98rem] text-kalk/85">
                  <span className="max-w-[30ch]">{c.text}</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-kalk text-natt transition group-hover:bg-sol">
                    <Arrow className="" />
                  </span>
                </p>
              </div>
            </A>
          </li>
        ))}
      </ul>
    </section>
  );
}
