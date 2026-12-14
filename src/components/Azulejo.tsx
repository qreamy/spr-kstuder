/**
 * Spansk känsla: eget andalusiskt kakelmönster (azulejo) i kobolt, ockra och grönt.
 * Mönstret är ritat från grunden (se tools/azulejo.py), ingen förlaga.
 */
export const azulejo = `url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%220%22 cy=%220%22 r=%2217%22 fill=%22%231d4f91%22/%3E%3Ccircle cx=%220%22 cy=%220%22 r=%2211%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%220%22 cy=%220%22 r=%226%22 fill=%22%23d9a441%22/%3E%3Ccircle cx=%2264%22 cy=%220%22 r=%2217%22 fill=%22%231d4f91%22/%3E%3Ccircle cx=%2264%22 cy=%220%22 r=%2211%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%2264%22 cy=%220%22 r=%226%22 fill=%22%23d9a441%22/%3E%3Ccircle cx=%220%22 cy=%2264%22 r=%2217%22 fill=%22%231d4f91%22/%3E%3Ccircle cx=%220%22 cy=%2264%22 r=%2211%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%220%22 cy=%2264%22 r=%226%22 fill=%22%23d9a441%22/%3E%3Ccircle cx=%2264%22 cy=%2264%22 r=%2217%22 fill=%22%231d4f91%22/%3E%3Ccircle cx=%2264%22 cy=%2264%22 r=%2211%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%2264%22 cy=%2264%22 r=%226%22 fill=%22%23d9a441%22/%3E%3Cpath d=%22M32 3 L61 32 L32 61 L3 32 Z%22 fill=%22none%22 stroke=%22%231d4f91%22 stroke-width=%222.2%22/%3E%3Cpath d=%22M32 9 L55 32 L32 55 L9 32 Z%22 fill=%22none%22 stroke=%22%23d9a441%22 stroke-width=%221.2%22/%3E%3Cellipse cx=%2232%22 cy=%220%22 rx=%227%22 ry=%223.2%22 transform=%22rotate%280 32 0%29%22 fill=%22%232f4a2c%22/%3E%3Cellipse cx=%2232%22 cy=%2264%22 rx=%227%22 ry=%223.2%22 transform=%22rotate%280 32 64%29%22 fill=%22%232f4a2c%22/%3E%3Cellipse cx=%220%22 cy=%2232%22 rx=%227%22 ry=%223.2%22 transform=%22rotate%2890 0 32%29%22 fill=%22%232f4a2c%22/%3E%3Cellipse cx=%2264%22 cy=%2232%22 rx=%227%22 ry=%223.2%22 transform=%22rotate%2890 64 32%29%22 fill=%22%232f4a2c%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2215%22 fill=%22%231d4f91%22/%3E%3Cpolygon points=%2232.00,18.00 34.95,24.89 41.90,22.10 39.11,29.05 46.00,32.00 39.11,34.95 41.90,41.90 34.95,39.11 32.00,46.00 29.05,39.11 22.10,41.90 24.89,34.95 18.00,32.00 24.89,29.05 22.10,22.10 29.05,24.89%22 fill=%22%23f7f3ea%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%225%22 fill=%22%23d9a441%22/%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%221.8%22 fill=%22%231d4f91%22/%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2263%22 height=%2263%22 fill=%22none%22 stroke=%22%231d4f91%22 stroke-opacity=%22.18%22/%3E%3C/svg%3E")`;

/** Kakelbård (cenefa) – en rad plattor mellan två delar av sidan. */
export function Cenefa({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-7 w-full border-y-2 border-azulejo md:h-9 ${className}`}
      style={{ backgroundImage: azulejo, backgroundSize: "auto 100%", backgroundRepeat: "repeat-x" }}
    />
  );
}

/** Kapitelnumret målat på en platta, som gatunumren i Málaga. */
export function TileNumber({ n, className = "" }: { n: number | string; className?: string }) {
  const long = String(n).length > 2;
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-kalk text-azulejo shadow-[inset_0_0_0_2.5px_var(--color-azulejo),inset_0_0_0_5px_var(--color-kalk),inset_0_0_0_6px_var(--color-albero)] ${className}`}
    >
      <span className="absolute left-[3px] top-[3px] h-1.5 w-1.5 rounded-br-full bg-azulejo" />
      <span className="absolute right-[3px] top-[3px] h-1.5 w-1.5 rounded-bl-full bg-azulejo" />
      <span className="absolute bottom-[3px] left-[3px] h-1.5 w-1.5 rounded-tr-full bg-azulejo" />
      <span className="absolute bottom-[3px] right-[3px] h-1.5 w-1.5 rounded-tl-full bg-azulejo" />
      <span className={`font-display leading-none ${long ? "text-[0.95rem]" : "text-[1.45rem]"}`}>{n}</span>
    </span>
  );
}
