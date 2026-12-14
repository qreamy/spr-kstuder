import { ChapterHead } from "@/components/ChapterHead";
import { Photo } from "@/components/Photo";
import { photos } from "@/data/media";

const about = [
  {
    title: "Campus",
    text: "Skolan har ett eget område på 10 000 kvadratmeter med lektionssalar, residens, restaurang, trädgård och pool. Stranden i Pedregalejo ligger tio minuters promenad nedanför.",
  },
  {
    title: "Ackreditering",
    text: "Malaca Instituto är ackrediterat av Instituto Cervantes och officiellt examenscenter för DELE och SIELE. Skolan är också medlem i Eaquals och IALC.",
  },
  {
    title: "Eleverna",
    text: "Varje år kommer elever från fler än 40 länder. Spanskan blir det gemensamma språket, både i klassrummet och på terrassen.",
  },
];

/** Om skolan: kort fakta i löptext. */
export function Why() {
  return (
    <section id="varfor" aria-labelledby="varfor-rubrik" className="bg-kalk py-20 md:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <ChapterHead className="lg:col-span-7" name="Varför Malaca" id="varfor-rubrik" title="Om Malaca Instituto" />
        <p className="reveal max-w-[34rem] text-[1.1rem] text-natt/80 lg:col-span-5 lg:pb-2">
          Malaca Instituto grundades 1971 och har undervisat i spanska i Málaga sedan dess. Skolan skriver sina egna
          läromedel, och många av lärarna har arbetat där i över femton år.
        </p>
      </div>

      <div className="wrap mt-12 grid gap-5 md:mt-16 md:grid-cols-12 md:gap-6">
        <Photo
          className="md:col-span-7"
          photo={photos.elevKlassrum}
          parallax
          frame="aspect-[4/3] md:aspect-auto md:h-[min(68svh,600px)]"
          sizes="(min-width: 768px) 58vw, 100vw"
        />
        <Photo
          className="md:col-span-5"
          photo={photos.campusTradgard}
          parallax
          frame="aspect-[4/3] md:aspect-auto md:h-[min(68svh,600px)]"
          sizes="(min-width: 768px) 42vw, 100vw"
        />
      </div>

      <div className="wrap mt-16 grid gap-10 border-t border-natt/15 pt-10 md:mt-20 md:grid-cols-3 md:gap-12">
        {about.map((a) => (
          <div key={a.title} className="reveal">
            <h3 className="font-display text-[1.6rem] leading-tight">{a.title}</h3>
            <p className="mt-3 max-w-[34ch] text-natt/80">{a.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
