"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/site/wordmark";
import { StatusTab } from "@/components/site/status-tab";
import { callNowTelLink, siteConfig } from "@/lib/site-config";
import { trackCallClick } from "@/lib/analytics";
import { LanguageSwitch } from "@/components/site/languageswitch";
import { useLanguage } from "@/components/site/languageprovider";
import { hasKey } from "@/lib/i18n";
import { NAV_LINKS, SOLUTION_LINKS } from "@/lib/nav";

/** Scroll distance over which the bar settles from its "at top" to "scrolled" state. */
const SETTLE_PX = 120;

/**
 * The site header — without framer-motion.
 *
 * A slim full-width bar (story homepage redesign). It responds to scroll
 * CONTINUOUSLY rather than flipping between two states: height 64→56px and, on
 * the homepage, the cream veil fading in over the first 120px; a hairline at
 * the top tracks reading progress.
 *
 * It used to be five framer-motion springs and transforms (useScroll, useSpring
 * ×2, useTransform ×4, useMotionTemplate). The header renders in the root
 * layout, so that put the whole animation library on the critical path of
 * every page on the site — including the paid landing pages, whose only job is
 * to load fast on a phone.
 *
 * Now: one passive scroll listener, throttled to one write per animation frame,
 * sets `--hdr-p` 0→1 on <header> and the reading progress `--p` 0→1 on the
 * reading line above it. Every visual is a `calc()` of those in globals.css
 * (`.hdr-*`), and a short CSS transition stands in for the spring's smoothing.
 * Scrolling causes ZERO React re-renders; state changes only at the two
 * thresholds that genuinely change markup (hide/show, and the wordmark loop).
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [logoRun, setLogoRun] = useState(0);
  // Drives the wordmark loop. Deliberately a larger threshold than the visual
  // settle, so small jitter at the top does not kill the logo mid-drop.
  const [atTop, setAtTop] = useState(true);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lastY = useRef(0);
  const readRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;

    const apply = () => {
      frame = 0;
      const el = headerRef.current;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      if (el) {
        el.style.setProperty("--hdr-p", Math.min(1, Math.max(0, y / SETTLE_PX)).toFixed(3));
      }
      // The reading line lives outside the bar, so it stays while the bar hides.
      readRef.current?.style.setProperty("--p", (max > 0 ? Math.min(1, y / max) : 0).toFixed(4));

      const delta = y - lastY.current;
      setAtTop(y < 90);
      // Never hide the bar while the mobile menu is open.
      if (!open) {
        if (y <= 140) setHidden(false);
        else if (delta > 10) setHidden(true);
        else if (delta < -10) setHidden(false);
      }
      lastY.current = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    // Initial sync (e.g. a reload halfway down the page), also via rAF so it
    // happens outside the effect body.
    frame = requestAnimationFrame(apply);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));
  // Main menu words follow the language switch (keys nav.home, nav.products, ...).
  const { t } = useLanguage();
  const navLabel = (l: { href: string; label: string }) => {
    const k = `nav.${l.href === "/" ? "home" : l.href.slice(1)}`;
    return hasKey(k) ? t(k) : l.label;
  };

  // Mobile menu items enter one after another; `--i` feeds the CSS delay.
  let menuIndex = 0;
  const stagger = (): CSSProperties => ({ ["--i" as string]: menuIndex++ });

  const home = pathname === "/";

  return (
    <>
    {/* Reading line: water filling along the very top edge as you read, with
        a bright drop at its tip (globals.css "Reading line"). */}
    <div ref={readRef} className="read-line" aria-hidden="true">
      <span className="read-line-fill" />
      <span className="read-line-tip" />
    </div>
    <header
      ref={headerRef}
      className={cn(
        // FIXED, not sticky, so the homepage picture runs up behind the bar.
        // Page heroes carry matching top padding to clear it.
        "site-header fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out-expo",
        hidden ? "-translate-y-full" : "translate-y-0"
      )}
    >

      {/* ── SLIM BAR ────────────────────────────────────────────
          Full width and quiet. On the homepage it starts clear over the
          sunrise picture and turns solid cream as you scroll; on every other
          page it is solid from the start. */}
      <div className="hdr-slim relative">
        <div
          className={cn(
            "hdr-slim-veil pointer-events-none absolute inset-0 border-b border-water-deep/10 bg-cream/90 backdrop-blur-md",
            home ? "hdr-slim-veil-home" : null
          )}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Menu (phones, tablets) + wordmark */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="-ml-1 size-10 shrink-0 rounded-full text-brand-blue-deep hover:bg-water-deep/10 hover:text-brand-blue-deep lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              {/* Never wider than the screen — w-72 alone overflowed a 320px phone */}
              <SheetContent side="left" className="menu-water w-[min(18rem,85vw)]">
                <SheetHeader>
                  <SheetTitle className="font-display">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>
                {/* Radix unmounts closed sheet content, so these CSS entrance
                    animations replay on every open. */}
                <nav aria-label="Mobile navigation" className="mt-2 flex flex-col gap-1 px-2">
                  {NAV_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      style={stagger()}
                      className={cn(
                        "hdr-menu-item flex min-h-11 items-center rounded-md px-3 py-2.5 text-base font-medium hover:bg-accent",
                        isActive(l.href) && "bg-accent text-brand-green"
                      )}
                    >
                      {navLabel(l)}
                    </Link>
                  ))}

                  {/* The six solution pages. Before this group (and the footer
                      column) existed, five of them had no internal links at all. */}
                  <p
                    style={stagger()}
                    className="hdr-menu-item mt-4 border-t border-border px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {t("foot.solutions")}
                  </p>
                  {SOLUTION_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      style={stagger()}
                      className={cn(
                        "hdr-menu-item flex min-h-11 items-center rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground",
                        isActive(l.href) && "bg-accent text-brand-green"
                      )}
                    >
                      {l.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Remounting via `logoRun` is what restarts the CSS animation — a
                CSS animation will not replay merely because you hover. */}
            <Link
              href="/"
              className="tap-target-y flex min-w-0 items-center"
              onMouseEnter={() => setLogoRun((n) => n + 1)}
            >
              <Wordmark
                key={logoRun}
                animate={atTop}
                className="font-[family-name:var(--font-logo)] text-[clamp(1.1rem,4.8vw,1.45rem)] font-bold uppercase tracking-[0.042em] text-brand-blue-deep lg:text-[clamp(1.05rem,1.6vw,1.4rem)]"
              />
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:gap-5">
            <nav aria-label="Main navigation" className="hidden shrink-0 items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="nav-link tap-target-y relative flex items-center px-2.5 py-2 font-display text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-brand-blue-deep/75 transition-colors hover:text-brand-blue-deep aria-[current=page]:text-brand-green xl:px-3"
                >
                  {navLabel(l)}
                </Link>
              ))}
            </nav>
            {/* Language switch on every page: in the bar on phones, tablets and
                wide screens; on laptops the bar is full, so it sits just under
                the bar instead (row below). */}
            {siteConfig.languagesOn ? <LanguageSwitch className="lg:hidden xl:flex" /> : null}
            <a
              href={callNowTelLink()}
              onClick={trackCallClick}
              data-gtm="call_now_header"
              className="hidden items-center gap-2 rounded-full bg-brand-blue-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark md:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t("hero.call")}
            </a>
          </div>
        </div>
      </div>

      {/* Under the bar, only while at the top of the page: the homepage's
          open-now tab, and the laptop-size language switch on every page. */}
      <div
        className={cn(
          "relative mx-auto flex max-w-7xl justify-center px-4 transition-[opacity,transform] duration-300 sm:px-6",
          atTop ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        )}
      >
        {home ? <StatusTab /> : null}
        {siteConfig.languagesOn ? <LanguageSwitch className="absolute right-6 top-2 hidden shadow-soft lg:flex xl:hidden" /> : null}
      </div>
    </header>
    </>
  );
}
