import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { LoopVideo } from "@/components/LoopVideo";
import { video } from "@/data/media";
import { site } from "@/site.config";

/** Sista scenen: havet, och en fråga. */
export function Finale() {
  return (
    <section aria-labelledby="slut-rubrik" className="frame-wrap frame-wrap-end bg-kalk">
     <div className="film-frame film-frame-static korn relative isolate overflow-hidden bg-natt text-kalk">
      <LoopVideo src={video.havet.src} poster={video.havet.poster} className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-natt/55" />
      <div className="wrap flex min-h-[82svh] flex-col items-start justify-center py-24">
        <h2 id="slut-rubrik" className="reveal display-l max-w-[14ch]">
          Berätta när du vill åka
        </h2>
        <p className="reveal mt-6 max-w-[32rem] text-[1.12rem] text-kalk/85" style={{ ["--d" as string]: "200ms" }}>
          Skicka en intresseanmälan, så hör vi av oss med förslag på kurs, boende och pris. Det är inte bindande.
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "280ms" }}>
          <A href={site.cta.href} className="btn btn-sol">
            Gör en intresseanmälan <Arrow />
          </A>
          <a href={`mailto:${site.contact.email}`} className="btn btn-kontur text-kalk">
            Mejla oss först
          </a>
        </div>
      </div>
     </div>
    </section>
  );
}
