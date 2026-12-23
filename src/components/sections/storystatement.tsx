"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/site/section";
import { StoryKicker } from "@/components/sections/storykit";
import { useLanguage } from "@/components/site/languageprovider";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

/**
 * One big promise, whose words light up one after another as you scroll
 * through it, like reading along. The server sends it fully lit, so it reads
 * fine without JavaScript, on light phones and with "reduce motion".
 */
export function StoryStatement() {
  const { t, lang } = useLanguage();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || prefersLiteMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadScrollMotion();
      if (cancelled) return;
      const words = section.querySelectorAll<HTMLElement>("[data-word]");
      const ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: section.querySelector("[data-lines]"), start: "top 78%", end: "bottom 42%", scrub: 0.4 },
          }
        );
      }, section);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
    // Re-split and re-run when the language changes the words.
  }, [lang]);

  const split = (text: string, className: string) =>
    text.split(" ").map((w, i) => (
      <span key={`${w}-${i}`} data-word className={className}>
        {w}{" "}
      </span>
    ));

  return (
    <section ref={ref} className="relative bg-cream py-24 text-center md:py-36">
      <Container>
        <StoryKicker>{t("statement.kicker")}</StoryKicker>
        <p data-lines className="mx-auto mt-8 max-w-5xl text-balance">
          <span className="block font-serif text-[clamp(2.2rem,5.4vw,4.6rem)] italic leading-[1.08] tracking-[-0.015em] text-brand-green">
            {split(t("statement.lead"), "inline")}
          </span>
          <span className="mt-3 block font-display text-[clamp(1.6rem,3.6vw,3.1rem)] font-bold leading-[1.18] tracking-[-0.03em] text-brand-blue-deep">
            {split(t("statement.body"), "inline")}
          </span>
        </p>
      </Container>
    </section>
  );
}
