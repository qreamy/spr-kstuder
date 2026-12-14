/** Roterande rund stämpel, som ett sigill på ett vykort. Står still vid reducerad rörelse. */
export function Stamp({ className = "", text = "Malaca Instituto · Málaga · desde 1971 · " }: { className?: string; text?: string }) {
  return (
    <div aria-hidden="true" className={`stamp pointer-events-none [&:not(.absolute)]:relative select-none ${className}`}>
      <svg viewBox="0 0 200 200" className="stamp-ring h-full w-full">
        <defs>
          <path id="stamp-cirkel" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeOpacity=".35" />
        <text fontSize="15" letterSpacing="1" fill="currentColor" style={{ textTransform: "uppercase", fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          <textPath href="#stamp-cirkel" textLength="462" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        {/* Åttauddig stjärna, som i andalusiskt kakel */}
        <svg viewBox="0 0 40 40" className="w-[26%] text-sol">
          <path d="M20 2l4.6 7.4 8.5-1.5-1.5 8.5L38 20l-7.4 4.6 1.5 8.5-8.5-1.5L20 38l-4.6-7.4-8.5 1.5 1.5-8.5L2 20l7.4-4.6-1.5-8.5 8.5 1.5z" fill="currentColor" />
          <circle cx="20" cy="20" r="5.5" fill="var(--color-kalk)" />
        </svg>
      </span>
    </div>
  );
}
