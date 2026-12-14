"use client";

import { A } from "@/components/A";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/site.config";
import { Arrow } from "./Arrow";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    document.getElementById("stang-meny")?.focus();
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = "";
    };
  }, [open]);


  return (
    <>
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-kalk focus:px-4 focus:py-2 focus:text-natt"
      >
        Hoppa till innehållet
      </a>
      {/* Svävande kapsel med ljus ram runt, i samma språk som filmrutan. Stil i globals.css (.site-header). */}
      <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
        <div className="hdr-bar mx-auto flex h-14 items-center justify-between gap-4 pl-5 pr-1.5 md:h-[3.75rem] md:pl-7">
          <A href="/" aria-label={`${site.name}, till startsidan`} className="shrink-0">
            <Logo />
          </A>

          <nav aria-label="Huvudmeny" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <A href={n.href} className="hdr-link" aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                    {n.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <A href={site.cta.href} className="hdr-cta hidden sm:inline-flex">
              {site.cta.label}
              <Arrow />
            </A>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-natt/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobilmeny"
              onClick={() => setOpen(true)}
            >
              <span className="sr-only">Öppna menyn</span>
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                <path d="M3 8h16M3 14h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobilmeny"
        role="dialog"
        aria-modal="true"
        aria-label="Meny"
        hidden={!open}
        className="fixed inset-0 z-[60] flex flex-col bg-natt text-kalk"
      >
        <div className="wrap flex h-16 items-center justify-between">
          <Logo />
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full"
            onClick={() => setOpen(false)}
            id="stang-meny"
          >
            <span className="sr-only">Stäng menyn</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobilmeny" className="wrap flex flex-1 flex-col justify-center">
          <ul className="flex flex-col gap-2">
            {[{ href: "/", label: "Start" }, ...site.nav].map((n) => (
              <li key={n.href}>
                <A href={n.href} className="font-display block py-1 text-[2.6rem] leading-tight">
                  {n.label}
                </A>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap pb-8">
          <A href={site.cta.href} className="btn btn-sol w-full">
            {site.cta.label}
          </A>
        </div>
      </div>
    </>
  );
}
