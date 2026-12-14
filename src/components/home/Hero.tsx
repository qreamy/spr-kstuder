"use client";

import { useEffect, useRef, useState } from "react";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";
import { video } from "@/data/media";
import { canAutoplay } from "@/lib/motion";

/** Startsidans topp: filmen i en rundad ruta med ljus ram, texten ovanpå. */
export function Hero() {
  const ref = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => setAllowed(canAutoplay()), []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !allowed) return;
    v.load();
    v.play().catch(() => setPaused(true));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!pausedRef.current) v.play().catch(() => {});
    });
    io.observe(v);
    return () => io.disconnect();
  }, [allowed]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    pausedRef.current = !v.paused;
    setPaused(!v.paused);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section aria-labelledby="hero-rubrik" className="frame-wrap h-[100svh] min-h-[560px]">
      <div className="film-frame korn relative isolate flex h-full flex-col overflow-hidden bg-natt text-kalk">
        {/* Stillbild först (snabb LCP), filmen tonar in ovanpå när den spelar */}
        <picture className="absolute inset-0 -z-20">
          <source media="(orientation: portrait) and (max-width: 767px)" srcSet={video.hero.posterMobile} />
          <img src={video.hero.poster} alt="" fetchPriority="high" className="h-full w-full object-cover" />
        </picture>
        {allowed && (
          <video
            ref={ref}
            className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-[1500ms] ${playing ? "opacity-100" : "opacity-0"}`}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
          >
            {/* AV1 först (mindre fil), H.264 som reserv. Stående mobil får en egen beskärning. */}
            <source media="(orientation: portrait) and (max-width: 767px)" src={video.hero.mobileAv1} type='video/mp4; codecs="av01.0.05M.08"' />
            <source media="(orientation: portrait) and (max-width: 767px)" src={video.hero.mobile} type="video/mp4" />
            <source src={video.hero.desktopAv1} type='video/mp4; codecs="av01.0.08M.08"' />
            <source src={video.hero.desktop} type="video/mp4" />
          </video>
        )}

        {/* Mörkning för läsbarhet */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(21,19,15,.45)_0%,rgba(21,19,15,.05)_24%,rgba(21,19,15,.15)_42%,rgba(21,19,15,.88)_100%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(21,19,15,.55)_0%,rgba(21,19,15,.25)_40%,rgba(21,19,15,0)_65%)]" />

        <div className="wrap relative mt-auto pb-[max(2.5rem,7vh)]">
          <h1 id="hero-rubrik" className="rad-in hero-rubrik max-w-[11ch]" style={{ ["--d" as string]: "300ms" }}>
            Plugga spanska i Málaga
          </h1>

          <div className="rad-in mt-[min(2rem,3svh)]" style={{ ["--d" as string]: "500ms" }}>
            <p className="max-w-[34rem] text-[1.08rem] text-kalk/85">
              Språkresa till Malaca Instituto för en sommar, en termin eller ett helt år. Kursen kostar från 5 590 kr, och från 20 år kan du få CSN.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <A href="#vagar" className="btn btn-sol">
                Hitta din kurs <Arrow />
              </A>
              <A href="/csn-och-priser" className="btn btn-kontur text-kalk">
                Räkna på CSN
              </A>
            </div>
          </div>

            {allowed && (
              <button
                type="button"
                onClick={toggle}
                aria-pressed={paused}
                aria-label={paused ? "Spela filmen" : "Pausa filmen"}
                className="absolute bottom-[max(1.25rem,3vh)] right-[clamp(1.25rem,3vw,3rem)] grid size-11 place-items-center rounded-full text-kalk/85 ring-1 ring-kalk/30 transition hover:bg-kalk/10"
              >
                {paused ? (
                  <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
                ) : (
                  <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
                )}
              </button>
            )}
        </div>
      </div>
    </section>
  );
}
