import Image from "next/image";
import type { Photo } from "@/data/media";

/** Undersidans öppningsbild: rubrik och ingress över en stillbild. `position` styr bildens utsnitt. */
export function PageHero({
  photo,
  chapter,
  es,
  sv,
  title,
  lead,
  position = "50% 50%",
}: {
  photo: Photo;
  chapter?: string;
  es?: string;
  sv?: string;
  title: string;
  lead: string;
  position?: string;
}) {
  return (
    <section className="frame-wrap">
     <div className="film-frame korn relative isolate flex min-h-[calc(78svh-4rem)] flex-col overflow-hidden bg-natt text-kalk">
      <Image quality={85} src={photo.src} alt="" fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: position }} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,19,15,.7)_0%,rgba(21,19,15,.15)_30%,rgba(21,19,15,.25)_50%,rgba(21,19,15,.9)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(21,19,15,.6)_0%,rgba(21,19,15,.3)_40%,rgba(21,19,15,0)_70%)]" />
      <div className="wrap relative mt-auto pb-[max(2.5rem,6vh)]">
        <h1 className="fade-in display-l max-w-[16ch]" style={{ ["--d" as string]: "100ms" }}>{title}</h1>
        <p className="fade-in mt-5 max-w-[36rem] text-[1.08rem] text-kalk/85" style={{ ["--d" as string]: "200ms" }}>{lead}</p>
      </div>
     </div>
    </section>
  );
}
