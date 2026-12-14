import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export const dynamic = "force-static";

/** Sökmotorer och AI-tjänster får läsa allt i produktion. Förhandsversioner indexeras inte. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...ai.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: new URL("/sitemap.xml", site.url).toString(),
    host: site.url,
  };
}
