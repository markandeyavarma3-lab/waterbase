"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { useLanguage } from "@/components/site/languageprovider";
import { loadScrollMotion, prefersLiteMotion } from "@/lib/motionlite";

export type RideItem = {
  folder: string;
  title: string;
  desc: string;
  group: string;
  subsidy: boolean;
  image: string | null;
};

/**
 * Products as a sideways ride. On a laptop the section holds still while the
 * cards slide left as you scroll down, with a counter and a progress line.
 * On phones, light devices and "reduce motion" it is a plain row you swipe,
 * snapping card by card.
 */
/** `showAll`: the "Browse all products" button (hidden on /products itself). */
export function ProductRide({ items, showAll = true }: { items: RideItem[]; showAll?: boolean }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const total = String(items.length).padStart(2, "0");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersLiteMotion() || !window.matchMedia("(min-width: 768px)").matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap, ScrollTrigger } = await loadScrollMotion();
      if (cancelled) return;
      const track = section.querySelector<HTMLElement>("[data-track]");
      const counter = section.querySelector<HTMLElement>("[data-count]");
      const bar = section.querySelector<HTMLElement>("[data-bar]");
      if (!track) return;
      section.dataset.play = "on";

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              if (bar) bar.style.transform = `scaleX(${st.progress})`;
              if (counter) counter.textContent = String(Math.min(items.length, 1 + Math.round(st.progress * (items.length - 1)))).padStart(2, "0");
            },
          },
        });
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
  }, [items.length]);

  return (
    <section ref={sectionRef} className="productride relative overflow-hidden bg-night py-20 text-white md:flex md:min-h-svh md:flex-col md:justify-center md:py-16">
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgba(63,163,218,0.22),rgba(63,163,218,0))]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <StoryHeading
            tone="night"
            align="left"
            size="md"
            kicker={t("products.kicker")}
            heavy={t("products.heavy")}
            italic={t("products.italic")}
          />
          <div className="flex items-center gap-5">
            <p className="font-display text-sm font-bold tabular-nums text-white/60" aria-hidden="true">
              <span data-count className="text-white">01</span> / {total}
            </p>
            {showAll ? (
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-blue-deep"
              >
                {t("products.all")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>
        <div className="mt-6 hidden h-px w-full bg-white/15 md:block" aria-hidden="true">
          <div data-bar className="h-px origin-left scale-x-0 bg-brand-green-light" />
        </div>
      </Container>

      {/* Phones: a swipe row that snaps. Laptops with motion: the pinned ride. */}
      <div className="productride-scroller mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:none] md:mt-12 [&::-webkit-scrollbar]:hidden">
        <ol data-track className="flex w-max gap-5 px-4 sm:px-6 md:gap-6 md:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-12">
          {items.map((p, i) => (
            <li key={p.folder} className="w-[min(80vw,22rem)] shrink-0 snap-start md:w-[24rem]">
              <Link
                href={`/products#${p.folder}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white/[0.06] ring-1 ring-white/10 transition-colors hover:bg-white/[0.1]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 24rem, 80vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-brand-blue/40 to-brand-green/40" />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-night/70 px-3 py-1 font-display text-xs font-bold tabular-nums text-white backdrop-blur-sm">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {p.subsidy ? (
                    <span className="absolute right-4 top-4 rounded-full bg-brand-sun px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em] text-night">
                      APMIP
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-green-light">{p.group}</p>
                  <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-white">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/70">{p.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-white">
                    {t("products.view")}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
