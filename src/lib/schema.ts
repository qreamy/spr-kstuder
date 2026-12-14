import { site } from "@/site.config";
import { kurspris } from "@/data/priser";

const abs = (p: string) => new URL(p, site.url).toString();

export const school = {
  "@type": "EducationalOrganization",
  "@id": `${site.school.url}#skola`,
  name: site.school.name,
  url: site.school.url,
  foundingDate: String(site.school.founded),
  address: { "@type": "PostalAddress", streetAddress: "C/ Cortada 6", postalCode: "29018", addressLocality: "Málaga", addressCountry: "ES" },
  hasCredential: ["Ackrediterat av Instituto Cervantes", "Examenscenter för DELE och SIELE", "Medlem i Eaquals", "Medlem i IALC"],
};

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": abs("/#organisation"),
  name: site.name,
  url: site.url,
  logo: abs("/logo.png"),
  email: site.contact.email,
  ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  ...(site.contact.orgNr ? { taxID: site.contact.orgNr } : {}),
  areaServed: { "@type": "Country", name: "Sverige" },
  description: "Svensk förmedlare av spanskkurser på Malaca Instituto i Málaga, med hjälp med boende och CSN.",
  knowsAbout: ["Språkresor till Spanien", "Spanskkurser i Málaga", "CSN för språkkurser utomlands", "DELE"],
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#webbplats"),
  name: site.name,
  url: site.url,
  inLanguage: "sv-SE",
  publisher: { "@id": abs("/#organisation") },
};

/** Intensivkursen med alla prislägen, som erbjudanden från Språkstudier. */
export const intensivOffers = kurspris.map((k) => ({
  "@type": "Offer",
  name: `${k.veckor} veckor, 20 lektioner i veckan`,
  price: k.kr,
  priceCurrency: "SEK",
  category: "Paid",
  availability: "https://schema.org/InStock",
  url: abs("/csn-och-priser"),
  seller: { "@id": abs("/#organisation") },
  validFrom: "2027-01-01",
  description: "Anmälningsavgiften ingår. Pris för 2027."
}));

export function course({ id, name, description, offers }: { id: string; name: string; description: string; offers?: object[] }) {
  return {
    "@type": "Course",
    "@id": abs(`/kurser#${id}`),
    name,
    description,
    url: abs(`/kurser#${id}`),
    inLanguage: "es",
    provider: school,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: { "@type": "Place", name: "Malaca Instituto", address: school.address },
    },
    ...(offers ? { offers } : {}),
  };
}
