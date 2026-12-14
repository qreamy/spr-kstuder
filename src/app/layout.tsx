import type { Metadata, Viewport } from "next";
import "@fontsource/ibarra-real-nova/500.css";
import "@fontsource/ibarra-real-nova/500-italic.css";
import "@fontsource-variable/open-sans/wght.css";
import "./globals.css";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyCta } from "@/components/StickyCta";
import { site } from "@/site.config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – plugga spanska i Málaga på Malaca Instituto`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: site.locale, siteName: site.name, url: site.url },
  twitter: { card: "summary_large_image" },
  // Förhandsversioner ska inte indexeras.
  robots: process.env.VERCEL_ENV === "production" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#15130f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body>
        <Header />
        <main id="innehall">{children}</main>
        <Footer />
        <StickyCta />
        <Effects />
      </body>
    </html>
  );
}
