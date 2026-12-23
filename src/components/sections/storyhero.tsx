"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/site/section";
import { MotionPress } from "@/components/ui/motion-press";
import { CallbackTrigger } from "@/components/site/callback-dialog";
import { useLanguage } from "@/components/site/languageprovider";
import { callNowTelLink } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";
import { LiveSky } from "@/components/sections/livesky";
import { cn } from "@/lib/utils";

/**
 * Story homepage hero: Eluru farmland at sunrise, drawn in layers
 * (public/scene/, drawn by scripts/makescene.mjs), behind a large two-voice
 * headline (heavy sans, then flowing italic serif) and the call buttons.
 *
 * Motion, in two parts so the first screen never waits for JavaScript:
 *   1. On load, CSS only: the title lines slide up out of a mask and the
 *      nearer fields rise into place (.hero-line-in, .scene-rise).
 *   2. On scroll, GSAP ScrollTrigger, loaded after the page is up: nearer
 *      layers sink faster than far ones, so the land has depth, and the copy
 *      lifts away. On a mouse, the layers also drift with the pointer.
 * Light phones and "reduce motion" skip part 2 entirely (lib/motionlite.ts).
 */
// `rise`: the nearer fields rise into place on load. `drift`: clouds wander.
// Canal glints sit exactly over the paddy, so they share its depth.
const LAYERS = [
  { name: "sky", depth: 0 },
  { name: "clouds", depth: 0.04, drift: true },
  { name: "birds", depth: 0.07 },
  { name: "far", depth: 0.12 },
  { name: "mid", depth: 0.3, rise: true },
  { name: "canal", depth: 0.3, rise: true },
  { name: "near", depth: 0.55, rise: true },
  { name: "front", depth: 0.85, rise: true },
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
      const { gsap } = await loadScrollMotion();
      if (cancelled) return;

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
    <section ref={sectionRef} className="relative isolate overflow-hidden bg-cream text-water-deep">
      {/* Taller than a short screen on purpose: the land is drawn to the bottom,
          so extra height lowers the horizon until the words and buttons sit on
          open sky. The fields come up as you scroll. */}
      <div data-scene className="relative min-h-[max(100svh,56rem)] md:min-h-[max(100svh,62rem)]">
        {/* ── Landscape ── wider than the screen so pointer drift never shows an edge */}
        <div className="grain absolute inset-0 -z-10" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <div key={l.name} data-depth={l.depth} className="absolute inset-y-0 -inset-x-[4%]">
              {/* Sky and far tree line are painted still (the far line is the
                  page's largest image, so animating it delayed the first full
                  paint); the nearer fields rise into place. */}
              <div
                className={cn("absolute inset-0", "rise" in l && "scene-rise", "drift" in l && "cloud-drift")}
                style={"rise" in l ? { animationDelay: `${i * 70}ms` } : undefined}
              >
                <Image
                  src={`/scene/${l.name}.svg`}
                  alt=""
                  fill
                  unoptimized
                  priority={l.name === "sky" || l.name === "far"}
                  loading="eager"
                  sizes="108vw"
                  className="object-cover object-bottom"
                />
                {/* The living sky takes over from the still one once it is running. */}
                {l.name === "sky" ? <LiveSky mode="day" /> : null}
              </div>
            </div>
          ))}
          {/* Soft light behind the words, and the land fading into the page below. */}
          <div className="absolute inset-x-0 top-0 h-[70%] bg-[radial-gradient(ellipse_55%_50%_at_50%_38%,rgba(251,246,236,0.6),rgba(251,246,236,0)_75%)]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-cream" />
        </div>

        {/* ── Message ── */}
        <Container className="relative pt-32 pb-40 text-center sm:pt-36 md:pt-40">
          <div data-copy className="mx-auto max-w-5xl">
            {/* Kicker between two short rules, in small capitals */}
            <p className="hero-in kicker inline-flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-green-dark sm:text-xs sm:tracking-[0.22em]">
              <span className="hidden h-px w-12 bg-current opacity-50 sm:block" aria-hidden="true" />
              {t("hero.badge")}
              <span className="hidden h-px w-12 bg-current opacity-50 sm:block" aria-hidden="true" />
            </p>

            <h1 className="mt-6 text-balance">
              <span className="hero-line">
                <span
                  className="hero-line-in font-display text-[clamp(2.55rem,6.4vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-brand-blue-deep"
                  style={{ animationDelay: "120ms" }}
                >
                  {t("hero.title.1")} {t("hero.title.2")}
                </span>
              </span>
              <span className="hero-line">
                <span
                  className="hero-line-in font-serif text-[clamp(2.8rem,7.1vw,6.3rem)] font-normal italic leading-[1] tracking-[-0.02em] text-brand-green"
                  style={{ animationDelay: "260ms" }}
                >
                  {t("hero.title.3")}
                </span>
              </span>
            </h1>

            <p
              className="hero-in mx-auto mt-7 max-w-2xl text-base leading-relaxed text-water-deep/80 sm:text-lg"
              style={{ animationDelay: "340ms" }}
            >
              {t("hero.sub")}
            </p>

            <div
              className="hero-in mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
              style={{ animationDelay: "420ms" }}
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
              className="hero-in mx-auto mt-6 flex w-fit max-w-2xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full bg-cream/75 px-4 py-1.5 text-xs font-medium text-water-deep/80 backdrop-blur-[2px] sm:text-sm"
              style={{ animationDelay: "480ms" }}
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
    </section>
  );
}
