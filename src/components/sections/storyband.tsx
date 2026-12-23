"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/site/languageprovider";
import { prefersLiteMotion } from "@/lib/motionlite";
import type { MessageKey } from "@/lib/i18n";

const WORDS: MessageKey[] = [
  "band.drip",
  "band.sprinklers",
  "band.pumps",
  "band.pipes",
  "band.landscapes",
  "band.subsidy",
];

/** Water drop between the words. */
function Drop() {
  return (
    <svg viewBox="0 0 20 26" className="h-[0.55em] w-auto shrink-0 text-brand-blue" aria-hidden="true">
      <path d="M10 0C10 0 0 11.5 0 17a10 10 0 0 0 20 0C20 11.5 10 0 10 0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * A slow band of what we do, under the hero, alternating heavy sans and italic
 * serif like the headline. Two copies of the list slide left by one copy's
 * width, so the loop never shows a seam; the second copy is hidden from screen
 * readers so the list is read once.
 *
 * Scrolling pushes it: the faster you scroll, the faster the words run and the
 * more they lean, easing back when you stop (as on the reference page). Only
 * while the band is on screen; light devices and "reduce motion" skip it.
 */
export function StoryBand() {
  const { t } = useLanguage();
  const bandRef = useRef<HTMLElement>(null);
  const pushRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const band = bandRef.current;
    const push = pushRef.current;
    if (!band || !push || prefersLiteMotion()) return;

    // The band's own CSS animation keeps running; scrolling only raises its
    // playback rate (which never jumps or opens a gap) and leans the words.
    const run = push.querySelector<HTMLElement>(".word-band")?.getAnimations()[0];
    let onScreen = false;
    let frame = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let lastEvent = 0;
    let target = 0; // latest measured scroll speed, px per ms
    let speed = 0; // eased speed the look follows

    // Speed is measured in the scroll event: the browser fires it just before
    // the frame's animation step, so timing it from the step goes wrong.
    const step = () => {
      if (performance.now() - lastEvent > 90) target = 0; // scrolling stopped
      speed += (target - speed) * 0.18;
      const calm = target === 0 && Math.abs(speed) < 0.004;
      const lean = calm ? 0 : Math.max(-9, Math.min(9, speed * 4));
      if (run) run.playbackRate = calm ? 1 : 1 + Math.min(7, Math.abs(speed) * 5);
      push.style.transform = lean ? `skewX(${(-lean).toFixed(2)}deg)` : "";
      // Keep running while scrolling or still easing back; stop when calm.
      frame = onScreen && !calm ? requestAnimationFrame(step) : 0;
    };
    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      if (now > lastT) target = Math.max(-6, Math.min(6, (y - lastY) / (now - lastT)));
      lastY = y;
      lastT = now;
      lastEvent = now;
      if (onScreen && !frame) frame = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      // Measure from here, so scrolling done while it was off screen is not
      // counted as one huge jump.
      lastY = window.scrollY;
      lastT = performance.now();
      if (!onScreen) {
        // Settle at once when it leaves, rather than racing unseen.
        target = speed = 0;
        if (run) run.playbackRate = 1;
        push.style.transform = "";
      }
    });
    io.observe(band);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const list = (copy: number) => (
    <ul aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-center gap-[0.6em] pr-[0.6em]">
      {WORDS.map((key, i) => (
        <li key={key} className="flex items-center gap-[0.6em] whitespace-nowrap">
          <span
            className={
              i % 2
                ? "font-serif font-normal italic tracking-[-0.01em] text-brand-green"
                : "font-display font-extrabold tracking-[-0.035em] text-brand-blue-deep"
            }
          >
            {t(key)}
          </span>
          <Drop />
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={bandRef} className="relative overflow-hidden border-y border-water-deep/10 bg-cream py-6 md:py-9">
      <div ref={pushRef} className="w-max">
        <div className="word-band flex w-max text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[1.15]">
          {list(0)}
          {list(1)}
        </div>
      </div>
    </section>
  );
}
