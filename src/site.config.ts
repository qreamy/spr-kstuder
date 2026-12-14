/**
 * Allt namn- och kontaktinnehåll på ett ställe.
 * Företagsnamn, telefon och org.nr fylls i när de är bestämda.
 */
export const site = {
  name: "Språkstudier",
  // Tillfällig adress tills DNS för sprakstudier.se pekar på Vercel. Byt till "https://sprakstudier.se" då.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sprakstudier.vercel.app",
  locale: "sv_SE",
  description:
    "Plugga spanska i Málaga på Malaca Instituto. Kurser från 15 år, boende på campus och hjälp med CSN, på svenska.",
  contact: {
    email: "hej@sprakstudier.se", // platshållare
    // FYLL I FÖRE LANSERING. Tomma fält visas inte på sajten.
    company: "" as string, // t.ex. "Språkstudier Sverige AB"
    phone: "" as string,
    orgNr: "" as string,
  },
  school: {
    name: "Malaca Instituto",
    url: "https://www.malacainstituto.com",
    founded: 1971,
    address: "C/ Cortada 6, 29018 Málaga",
  },
  nav: [
    { href: "/kurser", label: "Kurser" },
    { href: "/boende", label: "Boende" },
    { href: "/malaga", label: "Málaga" },
    { href: "/csn-och-priser", label: "CSN och priser" },
    { href: "/for-foraldrar", label: "För föräldrar" },
  ],
  cta: { href: "/intresseanmalan", label: "Intresseanmälan" },
} as const;
