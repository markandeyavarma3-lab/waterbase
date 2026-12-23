import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig, whatsappLink, formatPhone, fullAddress, callNowTelLink } from "@/lib/site-config";
import { NAV_LINKS, SOLUTION_LINKS } from "@/lib/nav";
import { OpenNowBadge } from "@/components/site/open-now-badge";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { Tx } from "@/components/site/tr";

/**
 * Night footer. It opens with the sun rising behind a dark ridge of palms
 * (public/scene/duskridge.svg), which carries on from the sunrise contact
 * section above it on most pages; the ridge's front hill is the footer's own
 * night colour, so land and footer are one piece. Rendered by the root layout
 * and handed to the client SiteChrome as a prop.
 */
export function Footer() {
  return (
    <footer className="relative isolate overflow-clip bg-night text-white/70">
      {/* ── Sunrise over the ridge ── (band colours: globals.css .footer-sky) */}
      {/* As the band scrolls into view the sun climbs and brightens and the
          ridge settles (globals.css "Footer sunrise"); "clip", not "hidden",
          so the browser's view timeline can track them. */}
      <div className="footer-sky relative overflow-clip pt-[clamp(2.5rem,7vw,7rem)]" aria-hidden="true">
        <div className="footer-sun absolute bottom-[6%] left-1/2 h-[64vmin] w-[64vmin] -translate-x-1/2 translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,#FFF6DD,rgba(255,212,138,0.75)_38%,rgba(255,196,120,0))]" />
        <Image src="/scene/duskridge.svg" alt="" width={1600} height={360} unoptimized className="footer-ridge relative block h-auto w-full" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* ── Name and the two quickest ways to reach us ── */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 pt-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold leading-none tracking-[-0.035em] text-white">{siteConfig.name}</p>
            <p className="mt-3 font-serif text-[clamp(1.3rem,2.4vw,1.8rem)] italic leading-tight text-brand-green-light">
              {siteConfig.tagline}.
            </p>
            <p className="mt-2 text-sm text-white/55"><Tx k="foot.since">Eluru, Andhra Pradesh · since</Tx> {siteConfig.since}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {/* No data-gtm marker on purpose: the site-wide ConversionTracker
                counts this call. A call_now… marker would make it skip the
                link, and the footer (a server component) cannot count it
                itself. trackingmarkers.test.ts checks this. */}
            <a
              href={callNowTelLink()}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-blue-deep transition-colors hover:bg-cream"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <Tx k="foot.call">Call</Tx> {formatPhone(siteConfig.callNowNumber)}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#116A32]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* ── Links and visit details ── */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 md:gap-12 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60"><Tx k="foot.explore">Explore</Tx></p>
            <ul className="mt-4 space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="tap-target-y link-underline text-white/75 hover:text-white">
                    <Tx k={`nav.${l.href === "/" ? "home" : l.href.slice(1)}`}>{l.label}</Tx>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {/* The solution pages: the footer is what links them internally. */}
          <nav aria-label="Solutions">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60"><Tx k="foot.solutions">Solutions</Tx></p>
            <ul className="mt-4 space-y-2 text-sm">
              {SOLUTION_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="tap-target-y link-underline text-white/75 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60"><Tx k="foot.callchat">Call & chat</Tx></p>
            <p className="mt-4 space-y-1.5 text-sm font-medium text-white/85">
              <a href={callNowTelLink()} className="block hover:text-white">
                <Tx k="foot.call">Call</Tx> {formatPhone(siteConfig.callNowNumber)}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                WhatsApp {formatPhone(siteConfig.whatsappNumber)}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="block break-all hover:text-white">
                {siteConfig.email}
              </a>
              <a href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="block pt-2 text-brand-green-light hover:text-white">
                <Tx k="foot.reviews">Google reviews</Tx> ↗
              </a>
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" /> <Tx k="foot.hours">Shop hours</Tx>
            </p>
            <ul className="mt-4 space-y-1 text-sm">
              <li className="flex justify-between gap-4 font-medium text-white/90">
                <span>{siteConfig.hoursSummary.days}</span>
                <span>{siteConfig.hoursSummary.time}</span>
              </li>
              <li className="flex justify-between gap-4 text-white/55">
                <span>{siteConfig.hoursSummary.closedDay}</span>
                <span><Tx k="foot.closed">Closed</Tx></span>
              </li>
            </ul>
            <OpenNowBadge onDark className="mt-4" />
            <p className="mt-5 flex gap-2 text-sm leading-relaxed text-white/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green-light" aria-hidden="true" />
              {fullAddress}
            </p>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-brand-blue-deep"
            >
              <Tx k="foot.directions">Get directions</Tx> ↗
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6 md:px-8">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. {siteConfig.businessType}
          </p>
          <nav aria-label="Legal" className="-my-2 flex items-center gap-4 sm:gap-5">
            <Link href="/privacy" className="tap-target-y link-underline flex items-center px-1 transition-colors hover:text-white">
              <Tx k="foot.privacy">Privacy Policy</Tx>
            </Link>
            <Link href="/terms" className="tap-target-y link-underline flex items-center px-1 transition-colors hover:text-white">
              <Tx k="foot.terms">Terms of Use</Tx>
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
