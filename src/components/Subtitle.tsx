/** Sajtens signatur: en spansk replik med svensk översättning under, som en undertext. */
export function Subtitle({
  es,
  sv,
  className = "",
  tone = "ljus",
}: {
  es: string;
  sv: string;
  className?: string;
  tone?: "ljus" | "mork";
}) {
  return (
    <p className={`flex flex-col gap-1 ${className}`}>
      <span lang="es" className="font-display text-[1.45rem] leading-tight md:text-[1.7rem]">
        {es}
      </span>
      <span className={`label ${tone === "ljus" ? "text-kalk/75" : "text-grafit"}`}>{sv}</span>
    </p>
  );
}
