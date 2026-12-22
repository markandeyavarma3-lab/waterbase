"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { StickyCallBar } from "@/components/site/sticky-call-bar";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { CallbackDialogProvider } from "@/components/site/callback-dialog";
import { LanguageProvider } from "@/components/site/languageprovider";

export function SiteChrome({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }
  return (
    // Only the homepage is translated so far (stage 1 of the story rebuild).
    <LanguageProvider enabled={pathname === "/"}>
    <CallbackDialogProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-green focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lift"
      >
        Skip to content
      </a>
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
