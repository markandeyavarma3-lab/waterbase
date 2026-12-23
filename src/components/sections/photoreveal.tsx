"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

/**
 * A photo that opens like a curtain as it scrolls into view and settles from a
 * slight zoom; on a mouse it also tilts a little towards the pointer.
 *
 * The server sends the photo fully open, so it is visible without JavaScript;
 * the effect closes it first and then plays, only on capable devices.
 */
export function PhotoReveal({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  priority = false,
  tilt = true,
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  tilt?: boolean;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || prefersLiteMotion()) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadScrollMotion();
      if (cancelled) return;
      const img = box.querySelector<HTMLElement>("[data-photo]");
      const ctx = gsap.context(() => {
        gsap.fromTo(
          box,
          { clipPath: "inset(18% 12% 18% 12% round 1.75rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
            ease: "power3.out",
            duration: 1.3,
            scrollTrigger: { trigger: box, start: "top 88%", once: true },
          }
        );
        if (img) {
          gsap.fromTo(img, { scale: 1.22 }, { scale: 1.04, ease: "power2.out", duration: 1.8, scrollTrigger: { trigger: box, start: "top 88%", once: true } });
        }
      }, box);

      let onMove: ((e: PointerEvent) => void) | undefined;
      let onLeave: (() => void) | undefined;
      if (tilt && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const rx = gsap.quickTo(box, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(box, "rotationY", { duration: 0.6, ease: "power3" });
        gsap.set(box, { transformPerspective: 900 });
        onMove = (e) => {
          const r = box.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 6);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
        };
        onLeave = () => {
          rx(0);
          ry(0);
        };
        box.addEventListener("pointermove", onMove);
        box.addEventListener("pointerleave", onLeave);
      }

      revert = () => {
        if (onMove) box.removeEventListener("pointermove", onMove);
        if (onLeave) box.removeEventListener("pointerleave", onLeave);
        ctx.revert();
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [tilt]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-[1.75rem] will-change-transform", className)}>
      <div data-photo className="absolute inset-0 scale-[1.04]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
      </div>
      {children}
    </div>
  );
}
