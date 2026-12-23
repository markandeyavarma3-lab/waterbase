"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { ContactActions } from "@/components/site/contact-actions";
import { useLanguage } from "@/components/site/languageprovider";
import type { MessageKey } from "@/lib/i18n";

const apmipMessage =
  "Hello Waterbase Technologies, I would like help with the APMIP drip/sprinkler subsidy.\n\nMy land details: \n\nPlease guide me on eligibility.";

const STEPS = [1, 2, 3, 4, 5] as const;

/**
 * APMIP subsidy on a deep green ground: the "up to 90%" figure set very large
 * in italic, the five steps we handle, and the WhatsApp / callback buttons.
 */
export function StoryApmip() {
  const { t } = useLanguage();

  return (
    <section id="apmip" className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#0F3B2D_0%,#0B2B22_60%,#0A1B27_100%)] py-24 text-white md:py-32">
      <div
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(94,207,176,0.22),rgba(94,207,176,0))]"
        aria-hidden="true"
      />
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <div>
            <StoryHeading tone="night" align="left" size="md" kicker={t("apmip.kicker")} heavy={t("apmip.heavy")} italic={t("apmip.italic")} />

            <div className="mt-10 flex items-end gap-5">
              <p className="font-serif text-[clamp(6rem,16vw,11rem)] italic leading-[0.8] tracking-[-0.04em] text-brand-sun-light">
                <span className="sr-only">{t("apmip.upto")} </span>90%
              </p>
              <p className="max-w-[11rem] pb-2 text-sm font-semibold leading-snug text-white/80">
                <span className="kicker block text-xs font-bold uppercase tracking-[0.16em] text-brand-green-light" aria-hidden="true">
                  {t("apmip.upto")}
                </span>
                {t("apmip.bigLabel")}
              </p>
            </div>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{t("apmip.lead")}</p>
            <ContactActions size="xl" waMessage={apmipMessage} className="mt-8" />
            <Link href="/apmip-subsidy" className="tap-target-y mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green-light transition-colors hover:text-white">
              {t("apmip.guide")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="relative space-y-3">
            {STEPS.map((n) => (
              <li key={n} className="flex gap-5 rounded-2xl bg-white/[0.05] p-5 ring-1 ring-white/10 sm:p-6">
                <span className="font-serif text-4xl italic leading-none text-brand-green-light">{n}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{t(`apmip.s${n}` as MessageKey)}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{t(`apmip.d${n}` as MessageKey)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
