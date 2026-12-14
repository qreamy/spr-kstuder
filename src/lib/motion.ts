"use client";
import { useEffect, useState } from "react";

type NetInfo = { saveData?: boolean; effectiveType?: string };

/** Får vi spela upp rörlig bild? Nej vid "minska rörelse", sparläge eller 2G. */
export function canAutoplay(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = (navigator as Navigator & { connection?: NetInfo }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return false;
  return true;
}

export function useAutoplayOk() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    setOk(canAutoplay());
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setOk(canAutoplay());
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return ok;
}
