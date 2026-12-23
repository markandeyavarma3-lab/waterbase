"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { Container } from "@/components/site/section";
import { useLanguage } from "@/components/site/languageprovider";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

/**
 * Drip line section: a drip pipe is laid across the soil as you scroll, a drop
 * falls from each dripper, the wet patch spreads under it, roots reach into it
 * and the plants grow. Tap a plant and it bounces.
 *
 * The section is pinned (CSS sticky) while this plays, and only when it plays:
 * the server sends the grown field, and the animation sets data-play="on"
 * (globals.css makes the section tall) before winding everything back to an
 * empty field. Light phones and "reduce motion" simply keep the grown field.
 */

// One plant per column: 5 on phones, 7 from md up. `s` varies the height.
const PLANTS = [0.92, 1, 0.86, 1.04, 0.95, 0.88, 1] as const;

// Leaves from the bottom up: side, height on the stem, size.
const LEAVES = [
  ["l", 170, 1.05],
  ["r", 150, 1],
  ["l", 126, 0.92],
  ["r", 104, 0.84],
  ["l", 84, 0.72],
  ["r", 68, 0.6],
] as const;

function leafPath(side: "l" | "r", y: number, s: number) {
  const k = side === "l" ? -1 : 1;
  const x = (dx: number) => 60 + k * dx * s;
  const yy = (dy: number) => y - dy * s;
  return `M60 ${y} C ${x(20)} ${yy(6)}, ${x(40)} ${yy(22)}, ${x(50)} ${yy(38)} C ${x(30)} ${yy(38)}, ${x(10)} ${yy(24)}, 60 ${y} Z`;
}

function Plant({ s }: { s: number }) {
  return (
    <svg viewBox="0 0 120 200" className="h-full w-auto overflow-visible" aria-hidden="true">
      <g transform={`translate(60 200) scale(${s}) translate(-60 -200)`}>
        <path data-stem d="M60 200 C 57 165, 63 120, 60 56" fill="none" stroke="#3E8A47" strokeWidth="5" strokeLinecap="round" />
        {LEAVES.map(([side, y, size], i) => (
          <path
            key={i}
            data-leaf={side}
            d={leafPath(side, y, size)}
            fill={i % 2 ? "#4FA457" : "#5DB463"}
          />
        ))}
        <ellipse data-leaf="t" cx="60" cy="50" rx="6" ry="11" fill="#6CC070" />
      </g>
    </svg>
  );
}

function Roots() {
  return (
    <svg viewBox="0 0 120 120" className="absolute inset-x-0 top-0 mx-auto h-[85%] w-[70%] overflow-visible" aria-hidden="true">
      {[
        "M60 0 C 59 30, 60 60, 60 104",
        "M60 4 C 52 28, 40 46, 26 76",
        "M60 4 C 68 30, 82 48, 96 80",
        "M60 30 C 52 46, 46 58, 42 70",
        "M60 40 C 68 54, 74 62, 80 72",
      ].map((d, i) => (
        <path key={i} data-root d={d} pathLength={1} fill="none" stroke="#F1E2C8" strokeWidth={i < 3 ? 2.2 : 1.5} strokeLinecap="round" opacity="0.9" />
      ))}
    </svg>
  );
}

export function StoryDrip() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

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
        gsap.set(q("[data-leaf='l']"), { transformOrigin: "100% 100%" });
        gsap.set(q("[data-leaf='r']"), { transformOrigin: "0% 100%" });
        gsap.set(q("[data-leaf='t']"), { transformOrigin: "50% 100%" });
        gsap.set(q("[data-stem]"), { transformOrigin: "50% 100%" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        tl.fromTo(q("[data-pipe]"), { scaleX: 0 }, { scaleX: 1, duration: 0.24 }, 0)
          .fromTo(q("[data-emitter]"), { scale: 0 }, { scale: 1, duration: 0.04, stagger: 0.02, ease: "back.out(3)" }, 0.12)
          .fromTo(q("[data-drop]"), { y: -4, opacity: 0 }, { y: 30, opacity: 1, duration: 0.12, stagger: 0.015 }, 0.27)
          .to(q("[data-drop]"), { opacity: 0, duration: 0.04, stagger: 0.015 }, 0.37)
          .fromTo(q("[data-wet]"), { scale: 0.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, stagger: 0.015 }, 0.33)
          .fromTo(q("[data-root]"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.25, stagger: 0.004 }, 0.45)
          .fromTo(q("[data-stem]"), { scaleY: 0 }, { scaleY: 1, duration: 0.22, stagger: 0.02 }, 0.52)
          .fromTo(q("[data-leaf]"), { scale: 0 }, { scale: 1, duration: 0.12, stagger: 0.005, ease: "back.out(2)" }, 0.6);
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

  // Tap or click a plant: a short squash-and-stretch bounce.
  const bounce = (e: ReactPointerEvent<HTMLDivElement>) => {
    const plant = (e.target as Element).closest<HTMLElement>("[data-plant]");
    if (!plant) return;
    plant.classList.remove("plant-bounce");
    void plant.offsetWidth; // restart the animation if it is still running
    plant.classList.add("plant-bounce");
  };

  return (
    <section ref={sectionRef} className="storydrip relative bg-cream text-water-deep">
      <div className="storydrip-stick flex flex-col justify-center overflow-hidden py-20 md:py-24">
        <Container className="text-center">
          <p className="kicker inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-brand-green-dark sm:text-xs">
            <span className="h-px w-8 bg-current opacity-50 sm:w-12" aria-hidden="true" />
            {t("drip.kicker")}
            <span className="h-px w-8 bg-current opacity-50 sm:w-12" aria-hidden="true" />
          </p>
          <h2 className="mt-5 text-balance">
            <span className="block font-display text-[clamp(2.1rem,5.2vw,4.4rem)] font-extrabold leading-[1] tracking-[-0.04em] text-brand-blue-deep">
              {t("drip.title.1")}
            </span>
            <span className="block font-serif text-[clamp(2.3rem,5.8vw,4.9rem)] font-normal italic leading-[1.05] tracking-[-0.015em] text-brand-green">
              {t("drip.title.2")}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-water-deep/80 sm:text-lg">{t("drip.sub")}</p>
        </Container>

        {/* ── The field ── soil and pipe run edge to edge; plants sit in columns */}
        <div
          className="relative mt-10 md:mt-14"
          style={{ "--plant-h": "clamp(7rem, 21svh, 12rem)", "--soil-h": "clamp(6.5rem, 18svh, 10rem)" } as CSSProperties}
        >
          <div className="grain absolute inset-x-0 bottom-0 top-[calc(var(--plant-h)+0.35rem)] bg-[linear-gradient(180deg,#B88A5E_0,#A3744B_10%,#87593A_100%)]" aria-hidden="true" />
          <div
            data-pipe
            className="absolute inset-x-0 top-[var(--plant-h)] h-3 origin-left rounded-r-full bg-[#1F2D33] shadow-[0_2px_0_rgba(0,0,0,0.25)]"
            aria-hidden="true"
          />

          <div className="relative mx-auto grid max-w-6xl grid-cols-5 px-2 sm:px-6 md:grid-cols-7" onPointerDown={bounce}>
            {PLANTS.map((s, i) => (
              <div key={i} className={i >= 5 ? "hidden flex-col items-center md:flex" : "flex flex-col items-center"}>
                <div data-plant className="h-[var(--plant-h)] cursor-pointer select-none">
                  <Plant s={s} />
                </div>
                <div className="h-3" />
                <div className="relative h-[var(--soil-h)] w-full" aria-hidden="true">
                  <span data-emitter className="absolute -top-[15px] left-1/2 h-[18px] w-3 -translate-x-1/2 rounded-[3px] bg-[#34474F]" />
                  <span className="absolute left-1/2 top-0 h-full w-[92%] -translate-x-1/2">
                    <span
                      data-wet
                      className="absolute inset-0 origin-top rounded-[50%] bg-[radial-gradient(closest-side,rgba(52,30,14,0.55),rgba(52,30,14,0.25)_60%,rgba(52,30,14,0))]"
                    />
                  </span>
                  <Roots />
                  <span data-drop className="absolute left-1/2 top-1 h-3 w-2 -translate-x-1/2 rounded-full bg-brand-blue opacity-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
