import type { Metadata, Viewport } from "next";
import { Inter, Archivo, Outfit, Instrument_Serif, Noto_Sans_Telugu, Noto_Sans_Devanagari } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { SiteChrome } from "@/components/site/site-chrome";
import { Footer } from "@/components/site/footer";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-jsonld";
import { ConversionTracker } from "@/components/site/conversion-tracker";
import { RouteProgress } from "@/components/site/route-progress";
import { AnalyticsTags, ConsentDefaults } from "@/components/site/analytics-tags";
import { ConsentBanner } from "@/components/site/consent-banner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

// Wordmark face. Geometric — wider, rounder and more open than the Archivo used
// for headings, which gives the logo its own identity without drifting into the
// generic. Deliberately NOT Poppins: that was the original logo font and it read
// as blobby at heavy weights. Only two weights are pulled, so the extra download
// is small.
const logoFont = Outfit({
  subsets: ["latin"],
  variable: "--font-logo",
  display: "swap",
  weight: ["600", "700"],
});

// Italic serif for the second line of the homepage headlines (heavy sans line,
// then a flowing italic line). Homepage only, so not preloaded on every page:
// the browser fetches it when the homepage puts it on screen.
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

// Telugu and Hindi (homepage language switch). Not preloaded: next/font gives
// each a unicode-range, so the browser fetches one only when text in that
// script is actually on screen. English-only visitors download neither.
const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], variable: "--font-telugu", display: "swap", preload: false });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
  keywords: [
    "Drip Irrigation Dealer Andhra Pradesh",
    "Jain Irrigation Dealer Andhra Pradesh",
    "KSB Pump Dealer Andhra Pradesh",
    "Drip Irrigation Eluru",
    "HDPE Pipes Andhra Pradesh",
    "APMIP Assistance",
    "Netafim FlexNet Dealer",
    "Agricultural Irrigation Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  // Google Search Console ownership check. Paste ONLY the content="…" value of
  // the HTML-tag method into GOOGLE_SITE_VERIFICATION in Vercel and redeploy;
  // the <meta name="google-site-verification"> tag then appears on every page.
  // Unset → no tag. Read at build time (pages are static), so a redeploy is needed.
  ...(process.env.GOOGLE_SITE_VERIFICATION?.trim()
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION.trim() } }
    : {}),
};

// `viewportFit: "cover"` is what makes env(safe-area-inset-*) resolve to real
// values on notched/rounded phones — without it the `pb-safe` padding on the
// sticky mobile CTA is always 0 and the bar sits under the home indicator.
// `maximumScale`/`userScalable` are deliberately left at the defaults so
// visitors can still pinch-zoom (an accessibility requirement).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2E4020" },
    { media: "(prefers-color-scheme: dark)", color: "#2E4020" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${archivo.variable} ${logoFont.variable} ${serif.variable} ${telugu.variable} ${devanagari.variable}`}>
      <head>
        {/* Consent defaults FIRST — gtag.js reads the consent state that exists
            when it initialises. See analytics-tags.tsx.
            Google Tag Manager (GTM-NSS2B9BN) was removed on 2026-12-12: its
            published container had no tags or triggers, so it only cost phones
            an extra ~100 KB script in <head>. GA4 and Ads load via gtag.js in
            <AnalyticsTags />. To bring GTM back, restore this snippet from git. */}
        <ConsentDefaults />
      </head>
      <body className="living-mesh antialiased">
        <LocalBusinessJsonLd />
        <ConversionTracker />
        <RouteProgress />
        <SiteChrome footer={<Footer />}>{children}</SiteChrome>
        <ConsentBanner />
        <Analytics />
        {/* GA4 + Google Ads, one gtag.js load, consent-gated. */}
        <AnalyticsTags />
      </body>
    </html>
  );
}