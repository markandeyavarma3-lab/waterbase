"use client";

import { useEffect } from "react";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

/**
 * Smooth "glide" scrolling for the homepage (Lenis), driven by the same clock
 * as the GSAP scroll animations so the two never drift apart.
 *
 * Mouse and trackpad only: touch screens already scroll smoothly and Lenis
 * leaves them alone. Off for light phones and "reduce motion". While a dialog
 * or the menu holds the page still (Radix marks <body data-scroll-locked>),
 * the glide stops too, so the page behind never moves.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersLiteMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ gsap, ScrollTrigger }, { default: Lenis }] = await Promise.all([loadScrollMotion(), import("lenis")]);
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        // Links to a spot on the same page (#id) glide there and stop below the header.
        anchors: { offset: -96 },
        // Let anything inside a dialog scroll on its own.
        prevent: (node: HTMLElement) => Boolean(node.closest?.("[role='dialog']")),
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const syncLock = () => (document.body.hasAttribute("data-scroll-locked") ? lenis.stop() : lenis.start());
      const lockWatch = new MutationObserver(syncLock);
      lockWatch.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-locked"] });

      cleanup = () => {
        lockWatch.disconnect();
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
