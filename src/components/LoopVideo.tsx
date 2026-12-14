"use client";

import { useEffect, useRef } from "react";
import { useAutoplayOk } from "@/lib/motion";

type Props = {
  src: string;
  poster: string;
  className?: string;
  /** Styr uppspelningen utifrån (t.ex. aktivt steg). Utelämnad = spela när klippet syns. */
  active?: boolean;
  /** Ladda direkt (hero) i stället för när klippet närmar sig skärmen. */
  eager?: boolean;
};

/**
 * Ljudlöst, dekorativt klipp. Laddar först nära skärmen, spelar bara när det syns
 * och visar posterbilden vid "minska rörelse" eller långsam uppkoppling.
 */
export function LoopVideo({ src, poster, className = "", active, eager }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const ok = useAutoplayOk();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!ok) {
      v.pause();
      return;
    }
    let visible = false;
    const sync = () => {
      const shouldPlay = visible && active !== false;
      if (shouldPlay) {
        if (!v.src) v.src = src;
        v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    if (eager && !v.src) v.src = src;
    sync();
    return () => io.disconnect();
  }, [ok, src, active, eager]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
