import { Cenefa } from "./Azulejo";

const frases: [string, string][] = [
  ["¡Hola!", "Hej!"],
  ["¿Qué tal?", "Hur är läget?"],
  ["Vamos a la playa.", "Vi går till stranden."],
  ["Un café con leche, por favor.", "En kaffe med mjölk, tack."],
  ["Estudio español en Málaga.", "Jag pluggar spanska i Málaga."],
  ["¿Nos vemos esta noche?", "Ses vi i kväll?"],
  ["La cuenta, por favor.", "Notan, tack."],
  ["Me encanta esta ciudad.", "Jag älskar den här staden."],
  ["Hasta mañana.", "Vi ses i morgon."],
];

/** Ett rullande band med vardagsspanska, inramat av kakelbårder. Står still vid "minska rörelse". */
export function Frases() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-baseline gap-12 pr-12">
      {frases.map(([es, sv]) => (
        <li key={es} className="flex items-baseline gap-3 whitespace-nowrap">
          <span lang="es" className="font-display text-[1.6rem] text-azulejo md:text-[2rem]">{es}</span>
          <span className="label text-grafit">{sv}</span>
          <span aria-hidden="true" className="ml-9 inline-block h-2 w-2 rotate-45 bg-albero" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Lite vardagsspanska" className="bg-kalk py-[clamp(0.625rem,1.4vw,1.5rem)]">
      <Cenefa />
      <div className="frases overflow-hidden py-6 md:py-8">
        <div className="frases-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <Cenefa />
    </section>
  );
}
