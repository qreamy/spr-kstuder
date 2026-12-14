import type { NextConfig } from "next";

// STATIC_EXPORT=1 bygger en statisk kopia (används för förhandsvisning utanför Vercel).
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  images: {
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
    // Högre kvalitet än standard (75): bilderna kommer från film och tål ingen extra komprimering.
    qualities: [75, 85],
  },
  poweredByHeader: false,
  env: { NEXT_PUBLIC_STATIC_EXPORT: isExport ? "1" : "" },
};

export default nextConfig;
