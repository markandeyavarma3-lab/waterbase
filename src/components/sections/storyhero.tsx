"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/site/section";
import { CountUp } from "@/components/sections/count-up";
import { MotionPress } from "@/components/ui/motion-press";
import { CallbackTrigger } from "@/components/site/callback-dialog";
import { useLanguage } from "@/components/site/languageprovider";
import { siteConfig, callNowTelLink } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";
import { prefersLiteMotion } from "@/lib/motionlite";
import type { MessageKey } from "@/lib/i18n";

/**
 * Story homepage hero: drawn Eluru farmland in five layers (public/scene/,
 * drawn by scripts/makescene.mjs) behind the message and the call buttons.
 *
 * Motion, in two parts so the first screen never waits for JavaScript:
 *   1. On load, CSS only: the title lines slide up out of a mask and the
 *      landscape layers rise into place (.hero-line-in, .scene-rise).
 *   2. On scroll, GSAP ScrollTrigger, loaded after the page is up: nearer
 *      layers sink faster than far ones, so the land has depth, and the copy
 *      lifts away. On a mouse, the layers also drift with the pointer.
 * Light phones and "reduce motion" skip part 2 entirely (lib/motionlite.ts).
 */
const LAYERS = [
  { name: "sky", depth: 0 },
  { name: "far", depth: 0.12 },
  { name: "mid", depth: 0.3 },
  { name: "near", depth: 0.55 },
  { name: "front", depth: 0.85 },
] as const;

export function StoryHero() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersLiteMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const layers = Array.from(section.querySelectorAll<HTMLElement>("[data-depth]")).filter(
        (l) => Number(l.dataset.depth) > 0
      );
      const copy = section.querySelector<HTMLElement>("[data-copy]");
      const scene = section.querySelector<HTMLElement>("[data-scene]");

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: scene, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        layers.forEach((l) => {
          const d = Number(l.dataset.depth);
          tl.to(l, { y: () => window.innerHeight * d * 0.35, duration: 1 }, 0);
        });
        // The copy lifts a little from the start but fades only in the second
        // half, once the Call buttons have scrolled off the top: a fading
        // button that is still on screen would cost calls.
        if (copy) {
          tl.to(copy, { yPercent: -12, duration: 0.75 }, 0);
          tl.to(copy, { opacity: 0, duration: 0.3 }, 0.5);
        }
      }, section);

      // Pointer drift, mouse and trackpad only: nearer layers move further.
      let onMove: ((e: PointerEvent) => void) | undefined;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const movers = layers.map((l) => ({
          d: Number(l.dataset.depth),
          x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }),
        }));
        onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          movers.forEach((m) => m.x(-nx * m.d * 40));
        };
        window.addEventListener("pointermove", onMove, { passive: true });
      }

      revert = () => {
        if (onMove) window.removeEventListener("pointermove", onMove);
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-background text-water-deep">
      {/* Taller than one screen on purpose: the land is drawn to the bottom, so
          a taller box lowers the horizon until the palms sit below the words
          (palm tops are at ~52% of the box height). The buttons land at the top
          of the fields; the rest of the fields come in as you scroll. */}
      <div data-scene className="relative min-h-[max(100svh,66rem)]">
        {/* ── Landscape ── wider than the screen so pointer drift never shows an edge */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <div key={l.name} data-depth={l.depth} className="absolute inset-y-0 -inset-x-[4%]">
              {/* Sky and far tree line are painted still (the far line is the
                  page's largest image, so animating it delayed the first full
                  paint); the nearer fields rise into place. */}
              <div className={l.depth >= 0.3 ? "scene-rise absolute inset-0" : "absolute inset-0"} style={{ animationDelay: `${i * 80}ms` }}>
                <Image
                  src={`/scene/${l.name}.svg`}
                  alt=""
                  fill
                  unoptimized
                  priority={i < 2}
                  loading="eager"
                  sizes="108vw"
                  className="object-cover object-bottom"
                />
              </div>
            </div>
          ))}
          {/* Soft light behind the words, and the land fading into the page below. */}
          <div className="absolute inset-x-0 top-0 h-[75%] bg-[radial-gradient(ellipse_62%_58%_at_50%_36%,rgba(250,252,252,0.72),rgba(250,252,252,0)_72%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
        </div>

        {/* ── Message ── */}
        <Container className="relative pt-28 pb-24 text-center sm:pt-32 md:pt-36">
          <div data-copy className="mx-auto max-w-3xl">
            <span className="hero-in inline-flex items-center gap-2.5 rounded-full border border-brand-blue-light/50 bg-white/80 px-5 py-2 text-sm font-semibold tracking-[-0.01em] text-water-deep shadow-soft">
              <span className="relative inline-flex h-2 w-2 shrink-0 rounded-full bg-brand-green shadow-[0_0_0_3px_rgba(46,148,102,0.2)]" />
              {t("hero.badge")}
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,6.2vw,4.4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-heading">
              <span className="hero-line">
                <span className="hero-line-in" style={{ animationDelay: "120ms" }}>
                  {t("hero.title.1")} <span className="text-brand-green">{t("hero.title.2")}</span>
                </span>
              </span>
              <span className="hero-line">
                <span className="hero-line-in" style={{ animationDelay: "240ms" }}>
                  {t("hero.title.3")}
                </span>
              </span>
            </h1>

            <p
              className="hero-in mx-auto mt-6 max-w-xl text-base leading-relaxed text-water-deep/80 sm:text-lg"
              style={{ animationDelay: "320ms" }}
            >
              {t("hero.sub")}
            </p>

            <div
              className="hero-in mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
              style={{ animationDelay: "400ms" }}
            >
              {/* Calling is roughly two-thirds of conversions, so it gets the filled button. */}
              <MotionPress magnetic>
                <a
                  href={callNowTelLink()}
                  onClick={trackCallClick}
                  data-gtm="call_now"
                  className="cta-sink-primary cta-call-now group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-base font-semibold transition-colors duration-300"
                >
                  <Phone className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
                  {t("hero.call")}
                </a>
              </MotionPress>
              <MotionPress>
                <CallbackTrigger className="cta-sink-secondary group inline-flex items-center gap-2 rounded-full bg-white/90 px-7 py-4 text-base font-semibold transition-colors duration-300">
                  {t("hero.callback")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </CallbackTrigger>
              </MotionPress>
            </div>

            <p
              className="hero-in mx-auto mt-7 inline-flex max-w-2xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-white/75 px-4 py-1.5 text-xs text-water-deep/80 sm:text-sm"
              style={{ animationDelay: "460ms" }}
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
              <span>{t("hero.trust.dealer")}</span>
              <span className="text-water-deep/30">·</span>
              <span>Jain Irrigation</span>
              <span className="text-water-deep/30">·</span>
              <span>KSB Pumps</span>
              <span className="text-water-deep/30">·</span>
              <span>{t("hero.trust.brands")}</span>
            </p>
          </div>
        </Container>
      </div>

      {/* ── Stats strip ── (stage 2 moves these onto the night-to-sunrise sky) */}
      <Container className="relative pb-16 md:pb-20">
        <div className="mx-auto -mt-10 max-w-5xl rounded-3xl border border-white/70 bg-white/90 px-4 py-7 shadow-soft">
          <div className="grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-water-deep/10">
            {siteConfig.stats.map((s, i) => (
              <div key={s.key} className="hero-stat px-2 text-center" style={{ animationDelay: `${500 + i * 70}ms` }}>
                <p className="font-display text-[clamp(1.5rem,3.4vw,2.1rem)] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-heading">
                  <CountUp end={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]">
                  {t(`stats.${s.key}` as MessageKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
