"use client";

import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { PhotoReveal } from "@/components/sections/photoreveal";
import { Process } from "@/components/sections/process";
import { ContactActions } from "@/components/site/contact-actions";
import { useLanguage } from "@/components/site/languageprovider";
import type { MessageKey } from "@/lib/i18n";

// Real photos replace these files in place (see public/images/README.txt).
const SERVE: { key: "fields" | "lawns" | "nurseries"; img: string }[] = [
  { key: "fields", img: "/images/work/fields.jpg" },
  { key: "lawns", img: "/images/work/lawns.jpg" },
  { key: "nurseries", img: "/images/work/nurseries.jpg" },
];

/**
 * What we do (three kinds of work, as tall revealed photos), then how we work:
 * the nine-step pipe, then a prompt to scope a project.
 */
export function StoryWork() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-cream py-24 text-water-deep md:py-32">
      <Container>
        <StoryHeading kicker={t("work.kicker")} heavy={t("work.heavy")} italic={t("work.italic")} lead={t("work.lead")} />

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-7">
          {SERVE.map((s, i) => (
            <article key={s.key} className={i === 1 ? "md:mt-16" : undefined}>
              <PhotoReveal
                src={s.img}
                alt={t(`work.${s.key}.title` as MessageKey)}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(18,48,73,0.45)]"
              >
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1B27]/85 via-[#0A1B27]/30 to-transparent p-6 pt-20">
                  <span className="font-serif text-lg italic text-brand-green-light">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] text-white">{t(`work.${s.key}.title` as MessageKey)}</h3>
                </div>
              </PhotoReveal>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-water-deep/80">{t(`work.${s.key}.desc` as MessageKey)}</p>
            </article>
          ))}
        </div>

        <div className="mt-28 md:mt-36">
          <StoryHeading kicker={t("steps.kicker")} heavy={t("steps.heavy")} italic={t("steps.italic")} lead={t("steps.lead")} size="md" />
          <Process />
        </div>

        <div className="relative isolate mt-20 overflow-hidden rounded-[2rem] bg-night p-8 text-white sm:p-10 md:mt-24">
          <div
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(244,162,76,0.45),rgba(244,162,76,0))]"
            aria-hidden="true"
          />
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h3 className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-[-0.03em] text-white">{t("scope.title")}</h3>
              <p className="mt-2 text-white/75">{t("scope.lead")}</p>
            </div>
            <ContactActions className="shrink-0" />
          </div>
        </div>
      </Container>
    </section>
  );
}
