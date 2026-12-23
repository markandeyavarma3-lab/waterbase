"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";
import { LiveSky } from "@/components/sections/livesky";
import { cn } from "@/lib/utils";

/**
 * Eluru farmland at sunrise, drawn in layers (public/scene/, made by
 * scripts/makescene.mjs), used behind the homepage hero and every page banner.
 * Fills its parent, which must be `relative` and give it a height.
 *
 * Motion:
 *   1. On load, CSS only: the nearer fields rise into place (.scene-rise) and
 *      the clouds wander (.cloud-drift). Birds and canal glints move inside
 *      their own SVG files.
 *   2. After load, GSAP: while the parent scrolls away the nearer layers sink
 *      faster than the far ones (depth), and on a mouse they drift with the
 *      pointer. The sky comes alive (LiveSky, WebGL).
 * Light phones and "reduce motion" keep the still drawing (lib/motionlite.ts).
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

export function StoryScene({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    const trigger = scene?.parentElement;
    if (!scene || !trigger || prefersLiteMotion()) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadScrollMotion();
      if (cancelled) return;
      const layers = Array.from(scene.querySelectorAll<HTMLElement>("[data-depth]")).filter((l) => Number(l.dataset.depth) > 0);

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: 0.6 },
        });
        layers.forEach((l) => {
          tl.to(l, { y: () => window.innerHeight * Number(l.dataset.depth) * 0.35, duration: 1 }, 0);
        });
      }, scene);

      // Pointer drift, mouse and trackpad only: nearer layers move further.
      let onMove: ((e: PointerEvent) => void) | undefined;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const movers = layers.map((l) => ({ d: Number(l.dataset.depth), x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }) }));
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
    // Wider than the screen so pointer drift never shows an edge.
    <div ref={ref} className={cn("grain absolute inset-0 -z-10", className)} aria-hidden="true">
      {LAYERS.map((l, i) => (
        <div key={l.name} data-depth={l.depth} className="absolute inset-y-0 -inset-x-[4%]">
          {/* Sky and far tree line are painted still (the far line is the
              largest image, so animating it delayed the first full paint). */}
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
  );
}
