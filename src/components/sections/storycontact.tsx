"use client";

import { ArrowRight, Clock, Phone } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { MotionPress } from "@/components/ui/motion-press";
import { CallbackTrigger } from "@/components/site/callback-dialog";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { useLanguage } from "@/components/site/languageprovider";
import { hasKey } from "@/lib/i18n";
import { siteConfig, callNowTelLink, whatsappLink } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";

/**
 * The last screen of every page: a sunrise sky with the three ways to reach
 * us. The sun itself rises in the footer below (footer.tsx), which starts in
 * the same orange, so the two read as one sky. Pages may pass their own words
 * (ad pages keep their "today's price" message); otherwise the homepage's
 * translated wording is used. WhatsApp clicks are tracked site wide by
 * ConversionTracker.
 */
export function StoryContact({
  kicker,
  heavy,
  italic,
  lead,
  whatsappMessage,
  tKey,
}: {
  kicker?: string;
  heavy?: string;
  italic?: string;
  lead?: string;
  whatsappMessage?: string;
  /** Translation keys for a page's own words: `<tKey>.kicker`, `.heavy`, `.italic`, `.lead`. */
  tKey?: string;
} = {}) {
  const { t } = useLanguage();
  const custom = heavy !== undefined;
  const pick = (part: string, english?: string) => {
    const key = tKey ? `${tKey}.${part}` : "";
    return key && hasKey(key) ? t(key) : english;
  };

  return (
    <section id="contact" className="storycontact relative isolate overflow-hidden bg-[linear-gradient(180deg,#123049_0%,#1E4A6B_40%,#2F6386_62%,#C98A6A_86%,#F4A24C_100%)] pb-28 pt-28 text-center text-white md:pb-36 md:pt-40">
      <Container>
        <StoryHeading
          tone="night"
          // A page's own closing line is usually a full sentence: one size down.
          size={custom ? "md" : "lg"}
          kicker={custom ? pick("kicker", kicker) : t("contact.kicker")}
          heavy={custom ? pick("heavy", heavy) : t("contact.heavy")}
          italic={custom ? pick("italic", italic) : t("contact.italic")}
          lead={custom ? pick("lead", lead) : t("contact.lead")}
        />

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
              href={whatsappLink(whatsappMessage)}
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
