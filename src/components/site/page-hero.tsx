"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryScene } from "@/components/sections/storyscene";
import { useLanguage } from "@/components/site/languageprovider";
import { hasKey } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

/**
 * Banner at the top of every inner page, in the homepage's story style: the
 * painted Eluru farmland at sunrise (living sky, drifting clouds, birds, depth
 * on scroll) behind a two-voice title, heavy words then an italic line.
 *
 * `tKey` names this page's strings in lib/i18n.ts (`<tKey>.eyebrow`, `.title`,
 * `.italic`, `.desc`); each one that exists replaces the English prop when the
 * visitor picks Telugu or Hindi. `title` stays English for search engines (the
 * breadcrumb data below).
 */
export function PageHero({
  eyebrow,
  title,
  italic,
  description,
  tKey,
  children,
}: {
  eyebrow?: string;
  title: string;
  italic?: string;
  description?: string;
  tKey?: string;
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const pick = (part: string, english?: string) => {
    const key = tKey ? `${tKey}.${part}` : "";
    return key && hasKey(key) ? t(key) : english;
  };
  const shownEyebrow = pick("eyebrow", eyebrow);
  const shownTitle = pick("title", title);
  const shownItalic = pick("italic", italic);
  const shownDesc = pick("desc", description);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: italic ? `${title} ${italic}` : title, item: `${siteConfig.url}${pathname}` },
    ],
  };

  return (
    <section className="relative isolate overflow-hidden bg-cream text-water-deep">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {/* Tall enough that the words sit on open sky above the fields. */}
      <div className="relative min-h-[max(80svh,42rem)] md:min-h-[max(88svh,50rem)]">
        <StoryScene />
        <Container className="relative pb-48 pt-28 text-center sm:pt-32 md:pt-36">
          <nav aria-label="Breadcrumb" className="hero-in mx-auto mb-5 flex w-fit max-w-full items-center gap-1 rounded-full bg-cream/70 px-3 py-1 text-xs text-water-deep/65 backdrop-blur-[2px] sm:text-sm">
            <Link href="/" className="tap-target-y flex shrink-0 items-center pr-1 transition-colors hover:text-water-deep">
              {t("nav.home")}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 truncate font-medium text-water-deep/90">{shownEyebrow ?? shownTitle}</span>
          </nav>

          {shownEyebrow ? (
            <p className="hero-in kicker inline-flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-green-dark sm:text-xs sm:tracking-[0.22em]" style={{ animationDelay: "60ms" }}>
              <span className="hidden h-px w-10 bg-current opacity-50 sm:block" aria-hidden="true" />
              {shownEyebrow}
              <span className="hidden h-px w-10 bg-current opacity-50 sm:block" aria-hidden="true" />
            </p>
          ) : null}

          <h1 className="mx-auto mt-5 max-w-4xl text-balance">
            <span className="hero-line">
              <span className="hero-line-in font-display text-[clamp(2.2rem,5.6vw,4.6rem)] font-extrabold leading-[1] tracking-[-0.04em] text-brand-blue-deep" style={{ animationDelay: "120ms" }}>
                {shownTitle}
              </span>
            </span>
            {shownItalic ? (
              <span className="hero-line">
                <span className="hero-line-in font-serif text-[clamp(2.4rem,6.2vw,5.2rem)] font-normal italic leading-[1.02] tracking-[-0.02em] text-brand-green" style={{ animationDelay: "240ms" }}>
                  {shownItalic}
                </span>
              </span>
            ) : null}
          </h1>

          {shownDesc ? (
            <p className="hero-in mx-auto mt-6 max-w-2xl text-base leading-relaxed text-water-deep/80 sm:text-lg" style={{ animationDelay: "320ms" }}>
              {shownDesc}
            </p>
          ) : null}

          {children ? (
            <div className="hero-in mt-8" style={{ animationDelay: "400ms" }}>
              {children}
            </div>
          ) : null}
        </Container>
      </div>
    </section>
  );
}
