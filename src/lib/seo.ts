import type { Metadata } from "next";
import { site } from "@/site.config";

const og = { url: "/og.jpg", width: 1200, height: 630, alt: "Språkstudier – plugga spanska i Málaga på Malaca Instituto" };

/** Metadata för en sida: titel, beskrivning, kanonisk adress, Open Graph och Twitter. */
export function pageMeta({ title, description, path, absolute = false }: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const full = absolute ? title : `${title} | ${site.name}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "sv_SE", siteName: site.name, url: path, title: full, description, images: [og] },
    twitter: { card: "summary_large_image", title: full, description, images: [og.url] },
  };
}

/** Brödsmulor som strukturerad data. */
export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Start", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.url).toString(),
    })),
  };
}
