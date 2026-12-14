"use client";

import { A } from "@/components/A";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/site.config";

/** Fast knapp längst ner på mobil, visas när besökaren har scrollat förbi heron. */
export function StickyCta() {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShow(window.scrollY > window.innerHeight * 0.8 && !nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  // På anmälningssidan finns formuläret redan.
  if (path?.includes("/intresseanmalan")) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 md:hidden ${
        show ? "translate-y-0" : "translate-y-[120%]"
      }`}
      aria-hidden={!show}
    >
      <A href={site.cta.href} tabIndex={show ? 0 : -1} className="btn btn-sol w-full shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)]">
        Gör en intresseanmälan
      </A>
    </div>
  );
}
