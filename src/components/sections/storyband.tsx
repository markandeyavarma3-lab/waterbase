"use client";

import { useLanguage } from "@/components/site/languageprovider";
import type { MessageKey } from "@/lib/i18n";

const WORDS: MessageKey[] = [
  "band.drip",
  "band.sprinklers",
  "band.pumps",
  "band.pipes",
  "band.landscapes",
  "band.subsidy",
];

/** Water drop between the words. */
function Drop() {
  return (
    <svg viewBox="0 0 20 26" className="h-[0.55em] w-auto shrink-0 text-brand-blue" aria-hidden="true">
      <path d="M10 0C10 0 0 11.5 0 17a10 10 0 0 0 20 0C20 11.5 10 0 10 0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * A calm band of what we do, under the hero, alternating heavy sans and italic
 * serif like the headline. Two copies of the list slide left by one copy's
 * width at one slow, steady speed (.word-band in globals.css), so the loop
 * never shows a seam; the second copy is hidden from screen readers so the
 * list is read once. It used to speed up and lean while the page scrolled;
 * that looked restless, so it no longer reacts to scrolling.
 */
export function StoryBand() {
  const { t } = useLanguage();

  const list = (copy: number) => (
    <ul aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-[0.6em] pr-[0.6em]">
      {WORDS.map((key, i) => (
        <li key={key} className="flex items-center gap-[0.6em] whitespace-nowrap">
          <span
            className={
              i % 2
                ? "font-serif font-normal italic tracking-[-0.01em] text-brand-green"
                : "font-display font-extrabold tracking-[-0.035em] text-brand-blue-deep"
            }
          >
            {t(key)}
          </span>
          <Drop />
        </li>
      ))}
    </ul>
  );

  return (
    <section className="relative overflow-hidden border-y border-water-deep/10 bg-cream py-5 md:py-6">
      <div className="word-band flex w-max text-[clamp(1.3rem,2.6vw,2.2rem)] leading-[1.15]">
        {list(0)}
        {list(1)}
      </div>
    </section>
  );
}
