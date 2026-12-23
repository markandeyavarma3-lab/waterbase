"use client";

import { useEffect } from "react";
import { prefersLiteMotion } from "@/lib/motionlite";

/**
 * Cards lean towards the mouse and catch a soft light where it points
 * (globals.css "Card tilt"). One listener for the whole site, so the cards
 * themselves stay plain server markup: any element with `card-tilt` takes
 * part. Mouse only; phones, light devices and "reduce motion" skip it.
 */
export function CardTilt() {
  useEffect(() => {
    if (prefersLiteMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let card: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (y - r.top) / r.height));
      card.style.setProperty("--tilt-x", `${((0.5 - py) * 6).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((px - 0.5) * 8).toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
    };

    const release = () => {
      if (!card) return;
      card.removeAttribute("data-tilt");
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const next = (e.target as Element | null)?.closest?.<HTMLElement>(".card-tilt") ?? null;
      if (next !== card) {
        release();
        card = next;
        card?.setAttribute("data-tilt", "");
      }
      x = e.clientX;
      y = e.clientY;
      if (card && !frame) frame = requestAnimationFrame(apply);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
      if (frame) cancelAnimationFrame(frame);
      release();
    };
  }, []);

  return null;
}
