"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Phone, FileText, Package, Wrench, Sprout, ArrowRight, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { ThankYouReturn } from "@/components/sections/thank-you-return";
import { siteConfig, whatsappLink, fullAddress } from "@/lib/site-config";
import { Reveal } from "@/components/sections/reveal";
import { StoryScene } from "@/components/sections/storyscene";
import { SectionHeading } from "@/components/site/section";
import { ContactActions } from "@/components/site/contact-actions";

const nextSteps = [
  {
    icon: FileText,
    title: "We review your request",
    body: "Our team reads your requirement and pulls together the right person to call you back — usually within minutes during working hours.",
  },
  {
    icon: Phone,
    title: "We call or WhatsApp you",
    body: "Expect a callback within a few working hours. We'll discuss your crop, area, water source and budget to scope the right solution.",
  },
  {
    icon: Sprout,
    title: "We plan the next step",
    body: "Depending on your need, that's a quotation, a site visit, an APMIP subsidy briefing, or a full design proposal.",
  },
];

const exploreCards = [
  {
    href: "/products",
    icon: Package,
    title: "Browse products",
    body: "Drip lines, sprinklers, pumps, HDPE pipes, filters and more — from Jain, KSB, Netafim and 20+ brands.",
  },
  {
    href: "/services",
    icon: Wrench,
    title: "Our services",
    body: "Survey, design, installation, project execution and APMIP subsidy assistance across South India.",
  },
  {
    href: "/projects",
    icon: Sprout,
    title: "See past projects",
    body: "Banana drip, micro-irrigation under APMIP, campus landscape and more — real installations from our team.",
  },
];

/**
 * The confirmation, told in one breath: a drop falls on the soil, the ground
 * ripples, a sprout grows and a tick appears (globals.css "Sprout confirm").
 * CSS only; "reduce motion" shows the grown sprout and the tick at once.
 */
function SproutConfirm() {
  return (
    <div className="sprout-confirm relative size-32" role="img" aria-label="Request received">
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <circle cx="60" cy="60" r="56" className="sc-disc" />
        <ellipse cx="60" cy="88" rx="30" ry="4.5" className="sc-soil" />
        <ellipse cx="60" cy="88" rx="10" ry="2.2" className="sc-ring sc-ring-1" />
        <ellipse cx="60" cy="88" rx="10" ry="2.2" className="sc-ring sc-ring-2" />
        <path d="M60 87 C60 76 60 66 61 56" pathLength={1} className="sc-stem" />
        <path d="M61 62 C52 62 45 57 43 48 C52 47 59 52 61 62 Z" className="sc-leaf sc-leaf-l" />
        <path d="M61 57 C69 55 76 49 78 40 C69 40 62 46 61 57 Z" className="sc-leaf sc-leaf-r" />
        <path d="M60 14 C60 14 53 23 53 28 a7 7 0 0 0 14 0 C67 23 60 14 60 14 Z" className="sc-drop" />
      </svg>
      <span className="sc-tick absolute -right-1 top-2 grid size-9 place-items-center rounded-full bg-brand-green text-white shadow-[0_8px_20px_-6px_rgba(46,148,102,0.6)]" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
    </div>
  );
}

export function ThankYou() {

  const waLink = whatsappLink(
    "Hi Waterbase, I just submitted a callback request through your website.",
    siteConfig.whatsappNumber
  );

  return (
    <div className="theme-warm">
      {/* The painted farmland at sunrise (StoryScene) behind the confirmation. */}
      <section className="relative isolate min-h-[max(100svh,52rem)] overflow-hidden bg-cream text-water-deep">
        <StoryScene />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 pb-52 pt-28 text-center sm:px-6 sm:pt-32 md:pt-36">
          <SproutConfirm />

          <Reveal delay={80}>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-water-deep/12 bg-white/70 px-4 py-1.5 text-sm font-medium text-water-deep/80 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green shadow-[0_0_0_3px_rgba(46,148,102,0.18)]" />
              Request received
            </p>
            <h1 className="mt-5 font-display text-[clamp(1.875rem,5vw,3rem)] font-extrabold leading-[1.08] tracking-tight">
              Thank you — we&apos;ll be in touch soon.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-water-deep/70 sm:text-lg">
              Your callback request has reached our team. We usually get back within a few working hours.
              Need us sooner? Message on WhatsApp and we&apos;ll reply as soon as we can.
            </p>
            {/* The only part of this page that reads search params, so the only
                part that waits — everything else is in the prerendered HTML. */}
            <Suspense fallback={null}>
              <ThankYouReturn />
            </Suspense>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-sink-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Message us on WhatsApp
              </a>
              <Link
                href="/"
                className="cta-sink-secondary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
              >
                Back to home
              </Link>
            </div>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-8 inline-flex items-center gap-2 text-sm text-water-deep/55">
              <Clock className="h-4 w-4 text-brand-green" aria-hidden="true" />
              {siteConfig.hoursSummary.days} · {siteConfig.hoursSummary.time}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-clip bg-white py-16 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading align="center" eyebrow="What happens next" title="Here’s how" italic="we’ll handle it." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {nextSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 80}>
                  <div
                    className={`process-step-card relative h-full rounded-2xl p-6 ${
                      i % 3 === 0 ? "living-mesh-a" : i % 3 === 1 ? "living-mesh-b" : "living-mesh-c"
                    }`}
                  >
                    <span className="absolute -top-3 left-6 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#5BB8E8] text-xs font-bold text-white shadow-soft">
                      {i + 1}
                    </span>
                    <Icon className="h-8 w-8 text-[#3FA3DA]" />
                    <h3 className="mt-4 font-display text-lg font-bold text-heading">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-water-deep/70">{step.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-clip bg-[#EEF5E6] py-16 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading align="center" eyebrow="While you wait" title="Have a look" italic="around." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {exploreCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.href} delay={i * 80}>
                  <Link
                    href={card.href}
                    className={`group process-step-card block h-full rounded-2xl p-6 transition-transform hover:-translate-y-0.5 ${
                      i % 3 === 0 ? "living-mesh-a" : i % 3 === 1 ? "living-mesh-b" : "living-mesh-c"
                    }`}
                  >
                    <Icon className="h-8 w-8 text-brand-green" />
                    <h3 className="mt-4 font-display text-lg font-bold text-heading">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-water-deep/70">{card.body}</p>
                    <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-green">
                      Explore <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200}>
            <div className="sink-panel living-mesh-c mx-auto mt-14 max-w-3xl rounded-3xl p-6 text-center sm:p-8">
              <p className="font-display text-lg font-bold text-water-deep">Still want to talk now?</p>
              <p className="mt-2 text-sm text-water-deep/70">
                WhatsApp is fastest. Or request another callback — we&apos;re at {fullAddress.split(",")[0]}.
              </p>
              <ContactActions className="mt-6 justify-center" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
