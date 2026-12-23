"use client";

import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { PhotoReveal } from "@/components/sections/photoreveal";
import { reasons } from "@/components/sections/why-waterbase";
import { useLanguage } from "@/components/site/languageprovider";

/** Why Waterbase: six reasons with large italic numbers, beside a tall revealed photo. */
export function StoryWhy() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-cream py-24 text-water-deep md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20">
          <div>
            <StoryHeading align="left" size="md" kicker={t("why.kicker")} heavy={t("why.heavy")} italic={t("why.italic")} lead={t("why.lead")} />
            <ol className="mt-12">
              {reasons.map((r, i) => (
                <li key={r.title} className="flex items-start gap-6 border-t border-water-deep/12 py-6">
                  <span className="w-12 shrink-0 font-serif text-4xl italic leading-none text-brand-green sm:text-5xl">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-brand-blue-deep sm:text-xl">{r.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-water-deep/90">{r.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <PhotoReveal
              src="/images/hero.jpg"
              alt="Sprinkler irrigation watering a field"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] shadow-[0_30px_60px_-30px_rgba(18,48,73,0.45)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
