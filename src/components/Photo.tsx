import Image from "next/image";
import type { Photo as P } from "@/data/media";

/** Foto med ridå-effekt. Fyller sin ram. */
export function Photo({
  photo,
  className = "",
  frame = "aspect-[4/5]",
  sizes,
  priority,
  tone = "mork",
  parallax = false,
}: {
  photo: P;
  className?: string;
  /** Klasser för bildrutan, t.ex. bildformat eller höjd. */
  frame?: string;
  sizes: string;
  priority?: boolean;
  tone?: "ljus" | "mork";
  parallax?: boolean;
}) {
  return (
    <figure className={className}>
      <div className={`curtain relative w-full overflow-hidden rounded-[18px] ${parallax ? "parallax" : ""} ${frame}`}>
        <Image quality={85}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          priority={priority}
          className="object-cover"
        />
      </div>
    </figure>
  );
}
