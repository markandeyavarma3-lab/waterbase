"use client";

import { useEffect, useRef, useState } from "react";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

const INTERACTIVE = "a, button, [role='button'], [data-plant], summary, label";

/**
 * Water-drop cursor for the homepage, mouse and trackpad only.
 *
 * A small dot sits exactly under the pointer (so aiming never feels late) and a
 * drop outline follows it with a little lag. Over links and buttons the drop
 * swells; a click sends out a ripple. Text fields keep the normal I-beam.
 * Off on touch screens, light devices and "reduce motion".
 */
export function DropCursor() {
  const [on, setOn] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersLiteMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    // Turned on after mount: the server cannot know what pointer the visitor has.
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!on) return;
    const dot = dotRef.current;
    const drop = dropRef.current;
    if (!dot || !drop) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadScrollMotion();
      if (cancelled) return;
      document.documentElement.classList.add("drop-cursor-on");

      const dx = gsap.quickTo(drop, "x", { duration: 0.45, ease: "power3" });
      const dy = gsap.quickTo(drop, "y", { duration: 0.45, ease: "power3" });
      let shown = false;

      const move = (e: PointerEvent) => {
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        dx(e.clientX);
        dy(e.clientY);
        if (!shown) {
          shown = true;
          gsap.set(drop, { x: e.clientX, y: e.clientY });
          dot.style.opacity = "1";
          drop.style.opacity = "1";
        }
        const hot = (e.target as Element | null)?.closest?.(INTERACTIVE);
        drop.classList.toggle("is-hot", Boolean(hot));
      };
      const leave = () => {
        shown = false;
        dot.style.opacity = "0";
        drop.style.opacity = "0";
      };
      const down = (e: PointerEvent) => {
        const ring = document.createElement("span");
        ring.className = "dc-ripple";
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
        ring.addEventListener("animationend", () => ring.remove());
        document.body.appendChild(ring);
      };

      window.addEventListener("pointermove", move, { passive: true });
      window.addEventListener("pointerdown", down, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);

      cleanup = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerdown", down);
        document.documentElement.removeEventListener("pointerleave", leave);
        document.documentElement.classList.remove("drop-cursor-on");
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [on]);

  if (!on) return null;
  return (
    <>
      <div ref={dropRef} className="dc-drop" aria-hidden="true">
        <span />
      </div>
      <div ref={dotRef} className="dc-dot" aria-hidden="true" />
    </>
  );
}
