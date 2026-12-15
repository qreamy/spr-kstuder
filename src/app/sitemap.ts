import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export const dynamic = "force-static";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/kurser", priority: 0.9 },
  { path: "/csn-och-priser", priority: 0.9 },
  { path: "/plugga-i-spanien", priority: 0.9 },
  { path: "/plugga-spanska", priority: 0.9 },
  { path: "/boende", priority: 0.8 },
  { path: "/vanliga-fragor", priority: 0.8 },
  { path: "/for-foraldrar", priority: 0.7 },
  { path: "/malaga", priority: 0.6 },
  { path: "/intresseanmalan", priority: 0.6 },
  { path: "/integritetspolicy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14");
  return pages.map((p) => ({ url: new URL(p.path, site.url).toString(), lastModified, changeFrequency: "monthly", priority: p.priority }));
}
