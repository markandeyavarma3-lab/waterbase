"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Container } from "@/components/site/section";
import { CountUp } from "@/components/sections/count-up";
import { useLanguage } from "@/components/site/languageprovider";
import { siteConfig } from "@/lib/site-config";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";
import { LiveSky } from "@/components/sections/livesky";
import type { MessageKey } from "@/lib/i18n";

/**
 * The numbers on a sky that turns from night to sunrise as you scroll: stars
 * fade, the sky warms from the horizon up, and the sun climbs from behind the
 * palms. No sentence, only the figures (a heading is there for screen readers).
 *
 * Same pattern as the drip section: the server sends a still dawn; the scroll
 * animation, when it runs, makes the section tall and pinned and starts it
 * from full night. Light phones and "reduce motion" keep the still dawn.
 */

// Stars: fixed positions (seeded), so server and browser draw the same sky.
const STARS = (() => {
  let s = 4242;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 80 }, (_, i) => ({
    x: Math.round(rand() * 1600),
    y: Math.round(rand() * 520),
    r: Math.round((0.6 + rand() * 1.5) * 10) / 10,
    twinkle: i % 5 === 0,
    delay: Math.round(rand() * 30) / 10,
  }));
})();

export function StorySunrise() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const dawnRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersLiteMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap, ScrollTrigger } = await loadScrollMotion();
      if (cancelled) return;

      section.dataset.play = "on";
      const q = gsap.utils.selector(section);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            // The live sky follows the same night-to-sunrise progress.
            onUpdate: (st) => {
              dawnRef.current = Math.min(1, Math.max(0, (st.progress - 0.15) / 0.6));
            },
          },
        });
        // Hold the night a moment so the numbers count up under the stars.
        tl.fromTo(q("[data-stars]"), { opacity: 1 }, { opacity: 0, duration: 0.45 }, 0.15)
          .fromTo(q("[data-dawn]"), { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.15)
          .fromTo(q("[data-glow]"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.2)
          .fromTo(q("[data-sun]"), { yPercent: 120 }, { yPercent: -45, duration: 0.7, ease: "power1.out" }, 0.25);
      }, section);
      ScrollTrigger.refresh();

      revert = () => {
        ctx.revert();
        delete section.dataset.play;
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="storysun-title" className="storysun relative bg-night text-white">
      <h2 id="storysun-title" className="sr-only">
        {t("stats.title")}
      </h2>
      <div className="storysun-stick relative h-[max(100svh,40rem)] overflow-hidden">
        {/* ── Sky ── night underneath, sunrise fading in over it */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050F18_0%,#0A1B27_50%,#123049_100%)]" aria-hidden="true" />
        <svg
          data-stars
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMin slice"
          className="absolute inset-0 h-full w-full opacity-40"
          aria-hidden="true"
        >
          {STARS.map((st, i) => (
            <circle
              key={i}
              cx={st.x}
              cy={st.y}
              r={st.r}
              fill="#FFFFFF"
              className={st.twinkle ? "star-twinkle" : undefined}
              style={st.twinkle ? { animationDelay: `${st.delay}s` } : undefined}
            />
          ))}
        </svg>
        <div
          data-dawn
          className="absolute inset-0 bg-[linear-gradient(180deg,#123049_0%,#24577F_34%,#5C86A6_56%,#D8956A_76%,#F4A24C_88%,#F9C589_100%)] opacity-80"
          aria-hidden="true"
        />
        <div
          data-glow
          className="absolute left-1/2 top-[72%] h-[110vmin] w-[150vmin] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,214,150,0.75),rgba(255,190,120,0.25)_55%,rgba(255,190,120,0))]"
          aria-hidden="true"
        />
        {/* Living sky (stars twinkle, horizon warms); covers the still sky once running. */}
        <LiveSky mode="dawn" dawn={dawnRef} />
        <div
          data-sun
          className="absolute left-1/2 top-[64%] h-[22vmin] w-[22vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,#FFF8E6,#FFE3A6_55%,rgba(255,214,140,0.5)_80%,rgba(255,214,140,0))]"
          style={{ transform: "translateY(-20%)" }}
          aria-hidden="true"
        />

        {/* ── Palms and ridges against the light ── */}
        <div className="absolute inset-x-0 bottom-0 h-[42%] max-h-[26rem]" aria-hidden="true">
          <Image src="/scene/duskridge.svg" alt="" fill unoptimized sizes="100vw" className="object-cover object-bottom" />
        </div>

        {/* ── The numbers ── */}
        <div className="relative flex h-full items-start pt-[16svh] md:pt-[18svh]">
          <Container>
            <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
              {siteConfig.stats.map((s, i) => (
                <div
                  key={s.key}
                  className={`flex flex-col text-center [text-shadow:0_2px_24px_rgba(5,15,24,0.45)] ${i === siteConfig.stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}
                >
                  <dt className="order-2 mt-2 text-sm font-medium text-white/90 sm:text-[0.95rem]">{t(`stats.${s.key}` as MessageKey)}</dt>
                  <dd className="order-1 font-display text-[clamp(2.3rem,7vw,3.6rem)] font-extrabold lg:text-[min(3.5vw,3.6rem)] leading-none tracking-[-0.035em] tabular-nums">
                    <CountUp end={s.value} suffix={s.suffix} />
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      </div>
    </section>
  );
}
