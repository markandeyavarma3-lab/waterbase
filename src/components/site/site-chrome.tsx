"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { StickyCallBar } from "@/components/site/sticky-call-bar";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { CallbackDialogProvider } from "@/components/site/callback-dialog";
import { LanguageProvider } from "@/components/site/languageprovider";
import { SmoothScroll } from "@/components/site/smoothscroll";
import { DropCursor } from "@/components/site/dropcursor";
import { CardTilt } from "@/components/site/cardtilt";
import { siteConfig } from "@/lib/site-config";

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }
  return (
    // Every page can switch language (headings and buttons are translated;
    // longer text stays English for now) once siteConfig.languagesOn is true.
    <LanguageProvider enabled={siteConfig.languagesOn}>
    <CallbackDialogProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-green focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lift"
      >
        Skip to content
      </a>
      {/* Story effects on every page: glide scrolling and the water-drop
          cursor (both skip phones, light devices and "reduce motion"). */}
      <SmoothScroll />
      <DropCursor />
      <CardTilt />
      <Header />
      <main id="main">{children}</main>
      {footer}
      {/* Spacer that reserves room for the fixed mobile CTA bar. It has to sit
          AFTER the footer — placed before it, the bar still overlapped the
          footer's legal links at the bottom of every page on a phone. */}
      <div aria-hidden className="h-mobile-cta md:hidden" />
      <StickyCallBar />
      <WhatsAppFloat />
    </CallbackDialogProvider>
    </LanguageProvider>
  );
}
