import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "@/components/sections/reveal";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  // px-4 on small phones (not px-6) — on a 320px screen that returns 16px of
  // content width, which is the difference between a cramped and a readable line.
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-8", className)}>{children}</div>;
}

/**
 * Section tones. The four light tints are the elements this business works in —
 * water, crop, earth, early light — and pages alternate through them so
 * scrolling moves through the same story the hero gradient tells.
 *
 * They are all at 97-99% lightness deliberately. You should register a change of
 * TEMPERATURE between sections, not a change of colour; anything stronger turns
 * a page into a stack of coloured blocks, which is the opposite of premium.
 * White cards on any of these still read as white and lift cleanly.
 *
 * `muted` and `brand` are kept as aliases so the existing pages keep working.
 */
type Tone =
  | "default" | "sky" | "field" | "soil" | "sun"
  | "muted" | "brand"
  | "brand-dark" | "brand-deep";

/**
 * Each tone also sets a `tone-*` class. That does not paint anything itself —
 * it declares the --card-edge / --card-cast / --card-wash variables that
 * `.surface-card` descendants inherit, so a card's border, shadow and faint
 * fill gradient all pick up the hue of whatever section it happens to sit in,
 * without any card needing to know where it is.
 *
 * The `tint-wash-*` classes are gradients, not flat fills — see globals.css.
 * No section on the site should ever resolve to a single solid colour.
 */
const toneClass: Record<Tone, string> = {
  default: "tint-wash-plain tone-plain",
  sky: "tint-wash-sky tone-sky",
  field: "tint-wash-field tone-field",
  soil: "tint-wash-soil tone-soil",
  sun: "tint-wash-sun tone-sun",
  // back-compat aliases
  muted: "tint-wash-sky tone-sky",
  brand: "tint-wash-field tone-field",
  // dark sections keep their weight, for rhythm against all of the above —
  // but still settle from deep teal toward an even deeper edge, not one slab
  "brand-dark": "tint-wash-dark tone-soil",
  "brand-deep": "tint-wash-darker tone-field",
};


export function Section({ tone = "default", id, className, children }: { tone?: Tone; id?: string; className?: string; children: ReactNode }) {
  return (
    // Story look: flat cream, white or crop green grounds (colours in
    // globals.css, "Story look on every page"), no waves or glow blobs, so
    // inner pages read like the homepage. `isolate` keeps any decorative layer
    // a child places at -z-10 above this section's own fill.
    <section id={id} className={cn("relative isolate overflow-clip py-16 sm:py-24 md:py-28", toneClass[tone], className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, onDark = false, center = false, className }: { children: ReactNode; onDark?: boolean; center?: boolean; className?: string }) {
  return (
    // Story kicker: small capitals between short rules (one rule when the
    // heading is left aligned). `kicker` drops the letter spacing for Telugu
    // and Hindi, which spacing breaks apart. Block-level `flex w-fit` so it
    // never shares a line with the heading.
    <p className={cn(
      "kicker flex w-fit items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] sm:text-xs",
      onDark ? "text-brand-green-light" : "text-brand-green-dark",
      className
    )}>
      <span className="kicker-rule kicker-rule-l h-px w-10 bg-current opacity-50" aria-hidden="true" />
      {children}
      {center ? <span className="kicker-rule kicker-rule-r h-px w-10 bg-current opacity-50" aria-hidden="true" /> : null}
    </p>
  );
}

/**
 * Two-voice section heading, as on the homepage: heavy words (`title`), then an
 * optional flowing italic line (`italic`) in green.
 */
export function SectionHeading({ eyebrow, title, italic, lead, align = "left", onDark = false, action, className }: { eyebrow?: ReactNode; title: ReactNode; italic?: ReactNode; lead?: ReactNode; align?: "left" | "center"; onDark?: boolean; action?: ReactNode; className?: string }) {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-4", center && "items-center text-center", action && "md:flex-row md:items-end md:justify-between md:gap-10", className)}>
      {/* Line reveal (globals.css "Line reveals"): rules draw, each voice slides up. */}
      <Reveal className={cn("reveal-lines max-w-3xl", center && "mx-auto")}>
        {eyebrow ? <Eyebrow onDark={onDark} center={center} className={center ? "mx-auto" : undefined}>{eyebrow}</Eyebrow> : null}
        <h2 className={cn("mt-5 text-balance", onDark ? "text-white" : "text-brand-blue-deep")}>
          <span className="line-mask line-heavy text-[clamp(1.8rem,3.8vw,3.1rem)]">
            <span className="line-in block font-display font-extrabold leading-[1.04] tracking-[-0.035em]">{title}</span>
          </span>
          {italic ? (
            <span className="line-mask line-italic text-[clamp(2rem,4.2vw,3.4rem)]">
              <span className={cn("line-in mt-1 block font-serif font-normal italic leading-[1.05] tracking-[-0.015em]", onDark ? "text-brand-green-light" : "text-brand-green")}>
                {italic}
              </span>
            </span>
          ) : null}
        </h2>
        {lead ? <p className={cn("line-fade mt-5 text-base leading-relaxed sm:text-lg", center && "mx-auto max-w-2xl", onDark ? "text-white/80" : "text-water-deep/85")}>{lead}</p> : null}
      </Reveal>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
