import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { ChapterHead } from "@/components/ChapterHead";
import { photos } from "@/data/media";
import { Gallery } from "./Gallery";

const places = [
  { photo: photos.lariosJul, title: "Calle Larios", text: "Huvudgatan i gamla stan. I december hänger julbelysning över hela gatan." },
  { photo: photos.alcazaba, title: "Alcazaba", text: "Borgen från 1000-talet, med utsikt över hamnen." },
  { photo: photos.pompidou, title: "Centre Pompidou", text: "Modern konst i den färgade glaskuben vid hamnen." },
  { photo: photos.atarazanas, title: "Mercado de Atarazanas", text: "Saluhall med frukt, fisk och små tapasbarer." },
  { photo: photos.malagueta, title: "Stränderna", text: "Stränder längs hela staden, från Malagueta till Pedregalejo." },
];

/** Staden. Stillbilder ur Malacas film. */
export function Malaga({ head = true }: { head?: boolean }) {
  return (
    <section aria-labelledby="malaga-rubrik" className="overflow-hidden bg-natt py-24 text-kalk md:py-36">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        {head && (
          <ChapterHead
            className="lg:col-span-7"
            n={5}
            name="Málaga"
            es="Una ciudad que inhala pasado, exhala presente."
            sv="En stad som andas in det förflutna och andas ut nuet."
            tone="ljus"
            id="malaga-rubrik"
            title="Málaga"
          />
        )}
        <p className="max-w-[36rem] text-[1.1rem] text-kalk/80 lg:col-span-5 lg:self-end">
          Málaga grundades av fenicierna för nästan 3 000 år sedan och är en av Västeuropas äldsta städer. Picasso föddes
          här, och Museo Picasso ligger i gamla stan. Från skolan tar bussen ungefär en kvart in till centrum.
        </p>
      </div>

      <div className="mt-16">
        <Gallery items={places} />
      </div>

      {head && (
        <div className="wrap mt-12">
          <A href="/malaga" className="btn btn-ljus">
            Mer om Málaga <Arrow />
          </A>
        </div>
      )}
    </section>
  );
}
