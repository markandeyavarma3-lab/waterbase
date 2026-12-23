import type { ReactNode } from "react";
import { Reveal } from "@/components/sections/reveal";
import { cn } from "@/lib/utils";

/**
 * Shared pieces of the story homepage look, so every section speaks the same
 * way: a small-capital kicker between rules, then a headline in two voices
 * (heavy sans, then flowing italic serif).
 *
 * No hooks here, so these render on the server too; sections pass in text that
 * they have already translated. StoryHeading plays the line reveal (globals.css
 * "Line reveals") through <Reveal> when it scrolls into view.
 */

export type StoryTone = "cream" | "night" | "white" | "field";

/** Ground colour and text colour for each section tone. */
export const toneClass: Record<StoryTone, string> = {
  cream: "bg-cream text-water-deep",
  white: "bg-white text-water-deep",
  field: "bg-[#EEF5E6] text-water-deep",
  night: "bg-night text-white",
};

export function StoryKicker({ children, tone = "cream", className }: { children: ReactNode; tone?: StoryTone; className?: string }) {
  return (
    <p
      className={cn(
        "kicker inline-flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.22em]",
        tone === "night" ? "text-brand-green-light" : "text-brand-green-dark",
        className
      )}
    >
      <span className="kicker-rule kicker-rule-l hidden h-px w-12 bg-current opacity-50 sm:block" aria-hidden="true" />
      {children}
      <span className="kicker-rule kicker-rule-r hidden h-px w-12 bg-current opacity-50 sm:block" aria-hidden="true" />
    </p>
  );
}

export function StoryTitle({
  heavy,
  italic,
  tone = "cream",
  as: Tag = "h2",
  size = "lg",
  className,
}: {
  heavy: ReactNode;
  italic?: ReactNode;
  tone?: StoryTone;
  as?: "h2" | "h3";
  size?: "lg" | "md";
  className?: string;
}) {
  const heavySize = size === "lg" ? "text-[clamp(2.1rem,5.2vw,4.4rem)]" : "text-[clamp(1.8rem,3.8vw,3.1rem)]";
  const italicSize = size === "lg" ? "text-[clamp(2.3rem,5.8vw,4.9rem)]" : "text-[clamp(2rem,4.2vw,3.4rem)]";
  return (
    // Each voice sits in its own mask (`line-mask`) so it can slide up from
    // behind it; still text until a parent <Reveal> marks it shown. The size
    // is on the mask so its padding (for Telugu / Hindi signs) scales with it.
    <Tag className={cn("text-balance", className)}>
      <span className={cn("line-mask line-heavy", heavySize)}>
        <span
          className={cn(
            "line-in block font-display font-extrabold leading-[1] tracking-[-0.04em]",
            tone === "night" ? "text-white" : "text-brand-blue-deep"
          )}
        >
          {heavy}
        </span>
      </span>
      {italic ? (
        <span className={cn("line-mask line-italic", italicSize)}>
          <span
            className={cn(
              "line-in block font-serif font-normal italic leading-[1.05] tracking-[-0.015em]",
              tone === "night" ? "text-brand-green-light" : "text-brand-green"
            )}
          >
            {italic}
          </span>
        </span>
      ) : null}
    </Tag>
  );
}

/** Kicker + two-voice title + optional lead, centred or left. */
export function StoryHeading({
  kicker,
  heavy,
  italic,
  lead,
  tone = "cream",
  align = "center",
  size = "lg",
  motion = "rise",
  className,
}: {
  kicker?: ReactNode;
  heavy: ReactNode;
  italic?: ReactNode;
  lead?: ReactNode;
  tone?: StoryTone;
  align?: "center" | "left";
  size?: "lg" | "md";
  /** `rise`: lines slide up from their masks. `slide`: the two voices come in from opposite sides. */
  motion?: "rise" | "slide";
  className?: string;
}) {
  return (
    <Reveal className={cn("reveal-lines", motion === "slide" && "reveal-slide", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {kicker ? <StoryKicker tone={tone}>{kicker}</StoryKicker> : null}
      <StoryTitle heavy={heavy} italic={italic} tone={tone} size={size} className={kicker ? "mt-5" : undefined} />
      {lead ? (
        <p
          className={cn(
            "line-fade mt-5 text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto max-w-xl",
            tone === "night" ? "text-white/75" : "text-water-deep/80"
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
