"use client";

import { useEffect, useRef, useState } from "react";
import { BadgePercent, ChevronRight, IndianRupee, MapPin, MessageCircle, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whatsappLink } from "@/lib/site-config";
import { trackWhatsAppFloatClick } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

const REPLIES: { icon: LucideIcon; label: string; message: string }[] = [
  {
    icon: IndianRupee,
    label: "Price list",
    message: "Hello Waterbase Technologies, please share the price list for drip / sprinkler / pipes / pumps.\n\nMy requirement is: ",
  },
  {
    icon: BadgePercent,
    label: "APMIP subsidy help",
    message: "Hello Waterbase Technologies, I want help with the APMIP drip / sprinkler subsidy.\n\nMy land size and crop: ",
  },
  {
    icon: MapPin,
    label: "Book a site visit",
    message: "Hello Waterbase Technologies, I would like a free site visit.\n\nMy village / location: ",
  },
  {
    icon: MessageCircle,
    label: "Something else",
    message: "Hello Waterbase Technologies, I want to connect on WhatsApp.\n\nMy requirement is: ",
  },
];

/**
 * Floating WhatsApp button that opens a small menu of quick replies, each a
 * wa.me link with a pre-filled message. The conversion fires when a reply is
 * chosen (it is the link that opens WhatsApp), not when the menu opens.
 *
 * Tablet and desktop only (md and up). On phones the sticky Call / WhatsApp bar
 * already has a WhatsApp button, and two WhatsApp buttons on one small screen
 * was clutter that also covered page content.
 */
export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="wa-float fixed z-[70] hidden flex-col items-end md:flex">
      {open ? (
        <div
          id="wa-menu"
          role="menu"
          aria-label="Chat on WhatsApp about"
          className="wa-menu mb-3 w-[min(17rem,calc(100vw-2.5rem))] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-lift"
        >
          <div className="flex items-center gap-2.5 bg-[#25D366] px-4 py-3 text-white">
            <WhatsAppIcon className="h-5 w-5" />
            <div>
              <p className="text-sm font-bold leading-tight">Chat with Waterbase</p>
              <p className="text-xs opacity-90">We usually reply within minutes</p>
            </div>
          </div>
          <ul className="p-2">
            {REPLIES.map((r, i) => (
              <li key={r.label} className="wa-menu-item" style={{ ["--i" as string]: i }}>
                <a
                  role="menuitem"
                  href={whatsappLink(r.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-gtm="whatsapp_float"
                  onClick={() => {
                    trackWhatsAppFloatClick();
                    setOpen(false);
                  }}
                  className="group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-water-deep transition-colors hover:bg-brand-green-soft"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
                    <r.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{r.label}</span>
                  <ChevronRight className="h-4 w-4 text-water-deep/40 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="wa-menu"
        aria-label={open ? "Close WhatsApp menu" : "Chat on WhatsApp"}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
      >
        {/* The green circle breathes on its own, so the words stay still. */}
        <span className="wa-float-core relative flex size-full items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-[filter,background-color] duration-300 group-hover:bg-[#1EBE5D] group-hover:brightness-105">
          {!open ? <span className="wa-float-ring pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" /> : null}
          {open ? (
            <X className="relative h-7 w-7" aria-hidden="true" />
          ) : (
            <WhatsAppIcon className="relative h-9 w-9" />
          )}
        </span>
        {/* "Chat on WhatsApp" on a white band curving over the logo, like an
            upside down U. Part of the button, so tapping the words opens the
            menu too. After the circle, so its pulse ring passes under the band.
            Hidden while the menu is open. */}
        {!open ? <WhatsAppArc /> : null}
      </button>
    </div>
  );
}

/**
 * The curved band above the round button (64px). Drawn in a 124px square
 * centred on the button: the band's middle runs at radius 45 from the centre,
 * from 12 degrees below the left side, over the top, to 12 degrees below the
 * right side. The words sit on a slightly smaller circle so the capitals are
 * centred in the band.
 */
function WhatsAppArc() {
  return (
    <svg
      viewBox="0 0 124 124"
      className="wa-arc pointer-events-none absolute left-1/2 top-1/2 size-[124px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <path id="waarcwords" d="M21.9,70.5 A41,41 0 1,1 102.1,70.5" />
      </defs>
      <path
        d="M18,71.4 A45,45 0 1,1 106,71.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="round"
        className="wa-arc-band pointer-events-auto"
      />
      {/* Centred with letter spacing, not textLength: Chrome centres text
          stretched by textLength from its unstretched width, off to one side. */}
      <text className="font-display text-[10.5px] font-bold uppercase tracking-[0.14em]" textAnchor="middle">
        <textPath href="#waarcwords" startOffset="50%">
          <tspan fill="#123049">Chat on </tspan>
          <tspan fill="#15803D">WhatsApp</tspan>
        </textPath>
      </text>
    </svg>
  );
}
