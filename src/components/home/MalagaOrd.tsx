import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { photos } from "@/data/media";

/** Málaga i stora bokstäver med havet i bokstäverna, kort text och länk till Málagasidan. */
export function MalagaOrd() {
  return (
    <section aria-labelledby="malaga-rubrik" className="overflow-clip bg-kalk pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="wrap">
        <h2 id="malaga-rubrik" className="sr-only">Málaga</h2>
        <div className="[container-type:inline-size]">
          <p
            aria-hidden="true"
            className="bildtext font-display -ml-[0.03em] mt-4 select-none whitespace-nowrap pb-[0.16em] text-[34cqw] leading-[0.9] tracking-[-0.045em]"
            style={{ backgroundImage: `url(${photos.malagueta.src.src})` }}
          >
            Málaga
          </p>
        </div>
        <div className="mt-2 grid gap-6 md:grid-cols-12 md:items-end">
          <p className="max-w-[34rem] text-[1.12rem] text-natt/80 md:col-span-6">
            Gamla stan, hamnen och stranden ligger på promenadavstånd från varandra. Från skolan tar bussen in till centrum på ungefär en kvart.
          </p>
          <div className="md:col-span-6 md:justify-self-end">
            <A href="/malaga" className="btn btn-natt">
              Mer om Málaga <Arrow />
            </A>
          </div>
        </div>
      </div>
    </section>
  );
}
