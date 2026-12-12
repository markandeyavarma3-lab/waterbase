"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "wb:consent";

type Choice = "granted" | "denied";

/**
 * A one-key store over localStorage.
 *
 * `useSyncExternalStore` rather than `useState` + `useEffect`: localStorage
 * cannot be read while rendering on the server, and reading it in an effect
 * then calling setState is exactly the cascading-render pattern React 19 warns
 * about. This models it honestly — localStorage IS an external store — and the
 * server snapshot renders nothing, so there is no hydration mismatch and no
 * flash of a banner for someone who already answered.
 */
let listeners: Array<() => void> = [];

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  return () => {
    listeners = listeners.filter((l) => l !== onChange);
  };
}

/** null = no answer yet · "granted"/"denied" = answered · "unavailable" = no storage */
function getSnapshot(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked (private mode, browser setting). We cannot remember an
    // answer, so asking on every single page view would be pure nuisance.
    return "unavailable";
  }
}

function getServerSnapshot(): string {
  return "ssr";
}

function apply(choice: Choice) {
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  const granted = choice === "granted";
  gtag("consent", "update", {
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
    analytics_storage: granted ? "granted" : "denied",
  });
}

/**
 * Consent gate for the Google tags.
 *
 * Analytics and Ads cookies previously dropped on first paint with no notice
 * and no way to decline — the Privacy Policy's only remedy was "disable cookies
 * in your browser", which is not consent. India's DPDP Act 2023 requires notice
 * and consent before processing personal data, and the site is served globally,
 * so an EU visitor also brings GDPR/ePrivacy into scope.
 *
 * The default state is set in AnalyticsTags BEFORE gtag.js loads (denied), so
 * this component only ever *upgrades* consent. It renders nothing once a choice
 * is stored, and it never blocks the page — it is a bar at the bottom, not a
 * modal, because a modal on a paid landing page costs conversions outright.
 *
 * Storage failures (private browsing, storage disabled) are swallowed: the
 * banner reappears next visit, which is the safe direction to fail.
 */
export function ConsentBanner() {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function choose(choice: Choice) {
    apply(choice);
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Can't persist. The choice still applies for this page view.
    }
    listeners.forEach((l) => l());
  }

  // Only `null` — storage works and holds no answer — shows the banner.
  if (stored !== null) return null;

  // Deliberately NOT framer-motion. This is a one-shot entrance on a component
  // that renders on every page; pulling the animation library in for it would
  // undo part of what the bundle work bought. A CSS keyframe does the same job
  // for nothing, and motion-reduce turns it off.
  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      // Never cover a conversion path while it is on screen:
      // - below md it is one slim strip sitting just above the sticky
      //   Call/WhatsApp bar (bottom-[calc(3.5rem+safe-area)]), short text, so it
      //   no longer hides half a phone screen. The floating WhatsApp button is
      //   not shown on phones, so no right gutter is needed there;
      // - md to lg: the right gutter clears the floating WhatsApp button,
      //   bottom-right on every page. From lg up the banner is a centred 48rem
      //   card and can no longer reach it.
      className="fixed inset-x-0 bottom-[calc(3.5rem+1px+env(safe-area-inset-bottom,0px))] z-[90] animate-[consent-in_0.4s_cubic-bezier(0.16,1,0.3,1)_both] px-2 pb-1.5 motion-reduce:animate-none md:bottom-0 md:pb-4 md:pl-4 md:pr-[5.75rem] lg:px-4"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-xl border border-border bg-card/95 px-3 py-2 shadow-lift backdrop-blur md:gap-4 md:rounded-2xl md:p-5">
        <p className="flex-1 text-[0.7rem] leading-snug text-muted-foreground md:text-sm md:leading-relaxed">
          {/* Encourages Accept, but stays true: these cookies are analytics and ad
              measurement — they don't make the site faster, so it must not say so.
              Consent obtained with a misleading reason isn't valid consent (DPDP).
              Phones get a one-line version of the same notice. */}
          <span className="md:hidden">
            We use cookies to improve this site.{" "}
          </span>
          <span className="hidden md:inline">
            <span className="font-semibold text-foreground">Help us improve this website.</span>{" "}
            We use cookies to understand what our visitors look for, so we can make the site more
            useful for you. Please tap Accept — the site works the same if you decline.{" "}
          </span>
          <Link href="/privacy" className="font-medium text-brand-green hover:underline">
            Privacy<span className="hidden md:inline"> Policy</span>
          </Link>
        </p>
        <div className="flex shrink-0 gap-1.5 md:gap-2">
          <Button variant="outline" size="sm" onClick={() => choose("denied")}>
            Decline
          </Button>
          <Button size="sm" onClick={() => choose("granted")}>
            {/* One wrapping span: the Button is a flex box with a gap, which
                would otherwise add a second space before "& continue". */}
            <span>
              Accept<span className="hidden md:inline"> &amp; continue</span>
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
