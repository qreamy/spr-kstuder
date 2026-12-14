"use client";

import Image from "next/image";
import { useRef } from "react";
import type { Photo } from "@/data/media";

/** Sidledes bildband med snäpp, pilknappar och piltangenter. */
export function Gallery({ items }: { items: { photo: Photo; title: string; text: string }[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <div>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label="Bilder från Málaga"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        }}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[max(clamp(1.25rem,5vw,4rem),calc((100vw-88rem)/2+4rem))] px-[max(clamp(1.25rem,5vw,4rem),calc((100vw-88rem)/2+4rem))] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((it) => (
          <li key={it.title} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[34vw]">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px]">
                <Image quality={85} src={it.photo.src} alt={it.photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 34vw, 78vw" className="object-cover" />
              </div>
              <figcaption className="mt-4">
                <span className="font-display block text-[1.6rem] leading-tight">{it.title}</span>
                <span className="mt-1 block text-[0.96rem] text-kalk/70">{it.text}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="wrap mt-8 flex gap-3">
        <button type="button" onClick={() => go(-1)} className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-kalk/30 transition hover:bg-kalk/10">
          <span className="sr-only">Föregående bild</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M15 9H4M8 4.5 3.5 9 8 13.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" onClick={() => go(1)} className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-kalk/30 transition hover:bg-kalk/10">
          <span className="sr-only">Nästa bild</span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h11M10 4.5 14.5 9 10 13.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </div>
  );
}
