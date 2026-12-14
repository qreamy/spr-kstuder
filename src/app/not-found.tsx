import type { Metadata } from "next";
import { A } from "@/components/A";
import { Arrow } from "@/components/Arrow";

export const metadata: Metadata = {
  title: "Sidan finns inte",
  robots: { index: false },
};

const lankar = [
  { href: "/kurser", namn: "Kurser" },
  { href: "/boende", namn: "Boende" },
  { href: "/csn-och-priser", namn: "CSN och priser" },
  { href: "/vanliga-fragor", namn: "Vanliga frågor" },
];

export default function NotFound() {
  return (
    <section className="bg-kalk pb-24 pt-36 md:pb-32 md:pt-44">
      <div className="wrap max-w-[48rem]">
        <h1 className="display-l">Sidan finns inte</h1>
        <p className="mt-6 max-w-[34rem] text-[1.12rem] text-natt/80">
          Länken kan vara gammal eller felstavad. Börja på startsidan eller gå direkt till det du letade efter.
        </p>
        <div className="mt-8">
          <A href="/" className="btn btn-natt">
            Till startsidan <Arrow />
          </A>
        </div>
        <ul className="mt-12 grid gap-x-8 border-t border-linje sm:grid-cols-2">
          {lankar.map((l) => (
            <li key={l.href} className="border-b border-linje">
              <A href={l.href} className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold hover:text-sol-mork">
                {l.namn} <Arrow />
              </A>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
