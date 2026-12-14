import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { ChapterHead } from "@/components/ChapterHead";
import { LoopVideo } from "@/components/LoopVideo";
import { video, type Clip } from "@/data/media";

type Path = { href: string; age: string; title: string; text: string; facts: string[]; clip: Clip };

const paths: Path[] = [
  {
    href: "/kurser#young-adults",
    age: "15–20 år",
    title: "Young Adults",
    text: "Spanska på förmiddagen och ett fast program med aktiviteter resten av dagen.",
    facts: ["15 lektioner i veckan", "Aktiviteter och utflykter", "Vår och sommar, fasta datum"],
    clip: video.terrass,
  },
  {
    href: "/kurser#intensiv",
    age: "Start varje måndag",
    title: "Intensiv",
    text: "Så många veckor du vill. Nybörjare startar på fasta datum, övriga vilken måndag som helst.",
    facts: ["20–30 lektioner i veckan", "2 veckor från 5 590 kr", "Alla nivåer, A1–C2"],
    clip: video.klassrum,
  },
  {
    href: "/kurser#sabbatsar",
    age: "Augusti–juni",
    title: "Spanska + Hispanic Studies",
    text: "Ett läsår i Málaga, från augusti till juni, med målet att nå C1.",
    facts: ["36 veckor, två terminer", "Spanska och kultur", "CSN möjligt från 20 år"],
    clip: video.gata,
  },
  {
    href: "/kurser#dans-och-mat",
    age: "Spanska + kultur",
    title: "Spanska + dans eller mat",
    text: "Spanska på förmiddagen. Flamenco, salsa eller matlagning efter lunch.",
    facts: ["20 lektioner i veckan", "Plus dans eller matlagning", "Dansstudio och kök på campus"],
    clip: video.matlagning,
  },
];

/** Kapitel 2: fyra vägar in, var och en med ett klipp ur filmen. */
export function Paths({ head = true }: { head?: boolean }) {
  return (
    <section id="vagar" aria-labelledby="vagar-rubrik" className="bg-gron py-20 text-kalk md:py-28">
      <div className="wrap flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        {head && (
          <ChapterHead
            n={2}
            name="Kurser"
            es="¿Cuál es tu camino?"
            sv="Vilken är din väg?"
            tone="ljus"
            id="vagar-rubrik"
            title="Kurserna"
          />
        )}
        <p className="reveal max-w-[24rem] text-kalk/80">
          Osäker på vilken kurs som passar? <A href="/kurser" className="lank text-kalk">Jämför kurserna</A> eller berätta vad du vill i en
          intresseanmälan, så föreslår vi en kurs.
        </p>
      </div>

      <ul className="wrap mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin] md:grid md:grid-cols-2 md:gap-6 md:overflow-visible xl:grid-cols-4">
        {paths.map((p, i) => (
          <li
            key={p.href}
            className="reveal w-[82%] shrink-0 snap-start sm:w-[60%] md:w-auto"
            style={{ ["--d" as string]: `${i * 90}ms` }}
          >
            <A href={p.href} className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-gron-2 ring-1 ring-kalk/10 transition hover:ring-kalk/40">
              <div className="korn-top relative aspect-[4/5] overflow-hidden">
                <LoopVideo
                  src={p.clip.src}
                  poster={p.clip.poster}
                  className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(21,19,15,0)_55%,rgba(21,19,15,.6)_100%)]" />
                <span className="label absolute left-4 top-4 rounded-full bg-natt/70 px-3 py-1 text-kalk backdrop-blur">
                  {p.age}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[1.9rem] leading-[1.04]">{p.title}</h3>
                <p className="mt-3 text-[0.98rem] text-kalk/80">{p.text}</p>
                <ul className="mt-5 divide-y divide-kalk/12 border-y border-kalk/12 text-[0.9rem] text-kalk/75">
                  {p.facts.map((f) => (
                    <li key={f} className="py-2">{f}</li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center justify-between pt-6 font-semibold">
                  Läs om kursen
                  <span className="grid size-10 place-items-center rounded-full bg-kalk text-natt transition-transform duration-300 group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </span>
              </div>
            </A>
          </li>
        ))}
      </ul>
    </section>
  );
}
