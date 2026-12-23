"use client";

import { ArrowRight, Clock, Phone } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { MotionPress } from "@/components/ui/motion-press";
import { CallbackTrigger } from "@/components/site/callback-dialog";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { useLanguage } from "@/components/site/languageprovider";
import { siteConfig, callNowTelLink, whatsappLink } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";

/**
 * The last screen: a sunrise sky (the story ends in daylight) with the three
 * ways to reach us. WhatsApp clicks are tracked site wide by ConversionTracker.
 */
export function StoryContact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#123049_0%,#1E4A6B_42%,#2F6386_64%,#C98A6A_86%,#F4A24C_100%)] pb-44 pt-28 text-center text-white md:pb-60 md:pt-40">
      <div
        className="pointer-events-none absolute bottom-[-18vmin] left-1/2 -z-10 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,#FFF6DD,rgba(255,212,138,0.7)_40%,rgba(255,196,120,0))]"
        aria-hidden="true"
      />
      <Container>
        <StoryHeading tone="night" kicker={t("contact.kicker")} heavy={t("contact.heavy")} italic={t("contact.italic")} lead={t("contact.lead")} />

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <MotionPress magnetic>
            <a
              href={callNowTelLink()}
              onClick={trackCallClick}
              data-gtm="call_now"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-blue-deep shadow-[0_16px_40px_-12px_rgba(10,27,39,0.55)] transition-colors hover:bg-cream"
            >
              <Phone className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
              {t("hero.call")}
            </a>
          </MotionPress>
          <MotionPress>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#1FAF5A] px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-[#178F49]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t("contact.whatsapp")}
            </a>
          </MotionPress>
          <MotionPress>
            <CallbackTrigger className="group inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10">
              {t("hero.callback")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </CallbackTrigger>
          </MotionPress>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white/90">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {siteConfig.hoursSummary.days} · {siteConfig.hoursSummary.time}
        </p>
      </Container>
    </section>
  );
}
