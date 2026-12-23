"use client";

import { ArrowUpRight, Building2, MapPin, Star, Store, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { useLanguage } from "@/components/site/languageprovider";
import { siteConfig, fullAddress } from "@/lib/site-config";

const ICONS: Record<string, LucideIcon> = { office: Building2, shop: Store, godown: Warehouse };

/** Office, shop and godown on one campus in Eluru, with reviews and directions. */
export function StoryVisit() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="relative bg-white py-24 text-water-deep md:py-32">
      <Container>
        <StoryHeading kicker={t("visit.kicker")} heavy={t("visit.heavy")} italic={t("visit.italic")} lead={fullAddress} />

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-3">
          {siteConfig.googleListings.map((l) => {
            const Icon = ICONS[l.id] ?? MapPin;
            return (
              <div key={l.id} className="rounded-[1.5rem] bg-cream p-7 ring-1 ring-water-deep/8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue-deep text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-brand-blue-deep">{l.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-water-deep/90">{l.blurb}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-blue-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
          >
            <Star className="h-4 w-4 fill-brand-sun text-brand-sun" aria-hidden="true" />
            {t("visit.reviews")}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-water-deep/20 px-6 py-3 text-sm font-semibold text-brand-blue-deep transition-colors hover:bg-cream"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {t("visit.directions")}
          </a>
        </div>
      </Container>
    </section>
  );
}
