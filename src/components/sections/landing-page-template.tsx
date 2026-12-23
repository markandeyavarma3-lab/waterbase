import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/sections/reveal";
import { StorySunrise } from "@/components/sections/storysunrise";
import { StoryContact } from "@/components/sections/storycontact";
import { StoryScene } from "@/components/sections/storyscene";
import { Tx } from "@/components/site/tr";
import { LeadForm } from "@/components/sections/lead-form";
import { ContactActions } from "@/components/site/contact-actions";
import type { RequirementValue } from "@/lib/leads";

export interface LandingPageTemplateProps {
  badge: string;
  title: string;
  /** Optional second, italic line of the title (the story two-voice heading). */
  titleItalic?: string;
  description: string;
  trustPoints: string[];
  /** `href` turns a card into a link — used by /get-quote, whose one ad covers
   *  every product line, to send visitors on to the detailed page for each. */
  products: { icon: LucideIcon; name: string; desc: string; href?: string }[];
  whyReasons: { icon: LucideIcon; title: string; desc: string }[];
  ctaSubtitle: string;
  ctaTitle: string;
  ctaDesc: string;
  formTitle?: string;
  formDesc?: string;
  formRequirement?: RequirementValue;
  productsEyebrow?: string;
  productsTitle?: string;
  productsLead?: string;
  whyEyebrow?: string;
  whyTitle?: string;
  whyLead?: string;
  /** Replaces the generic product grid with a page-specific section (e.g. /ksb-pumps). */
  productsSlot?: ReactNode;
  /** Translation keys for the headings and buttons: `<tKey>.<part>` (part =
   *  badge, title, titleItalic, description, formTitle, formDesc,
   *  productsEyebrow, productsTitle, whyEyebrow, whyTitle), and the closing
   *  block under `<tKey>.cta.kicker / .heavy / .lead`. `tKeys` names a key
   *  for one part directly (for `cta`, the prefix), for words shared by
   *  several pages. A part with no key stays English. */
  tKey?: string;
  tKeys?: Partial<Record<TextPart, string>>;
}

type TextPart =
  | "badge" | "title" | "titleItalic" | "description" | "formTitle" | "formDesc"
  | "productsEyebrow" | "productsTitle" | "whyEyebrow" | "whyTitle" | "cta";

export function LandingPageTemplate({
  badge,
  title,
  titleItalic,
  description,
  trustPoints,
  products,
  whyReasons,
  ctaSubtitle,
  ctaTitle,
  ctaDesc,
  formTitle = "Get a Free Quote",
  formDesc = "Tell us what you need and we'll give you the best price.",
  formRequirement,
  productsEyebrow = "What we supply",
  productsTitle = "Complete Systems",
  productsLead,
  whyEyebrow = "Why choose us",
  whyTitle = "Your reliable partner",
  whyLead,
  productsSlot,
  tKey,
  tKeys,
}: LandingPageTemplateProps) {
  // English text, switched to Telugu or Hindi when the key exists (Tx).
  const keyFor = (part: TextPart) => tKeys?.[part] ?? (tKey ? `${tKey}.${part}` : undefined);
  const tx = (part: TextPart, text: string | undefined) => {
    const k = keyFor(part);
    return text === undefined || !k ? text : <Tx k={k}>{text}</Tx>;
  };
  return (
    <>
      {/* HERO: the painted farmland (StoryScene) behind the message and the
          form. On phones the drawing fills the first screen and the form
          follows the call buttons; on laptops the form sits beside the words. */}
      <section className="relative isolate overflow-hidden bg-cream text-water-deep">
        <div className="absolute inset-x-0 top-0 h-[max(100svh,50rem)] lg:h-full">
          <StoryScene />
        </div>
        <Container className="relative pb-16 pt-28 sm:pt-32 lg:min-h-[max(94svh,52rem)] lg:pb-56 lg:pt-36">
          {/* minmax(0,1fr) rather than 1fr: a bare 1fr track has min-width:auto,
              so a wide child (the form) can push the grid past the viewport. */}
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
            <div>
              <p className="hero-in kicker flex w-fit items-center gap-3 rounded-full bg-cream/75 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-brand-green-dark backdrop-blur-[2px] sm:text-xs">
                <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
                {tx("badge", badge)}
              </p>
              <h1 className="mt-5 max-w-2xl text-balance">
                <span className="hero-line">
                  <span className="hero-line-in font-display text-[clamp(2.1rem,5.4vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-brand-blue-deep" style={{ animationDelay: "100ms" }}>
                    {tx("title", title)}
                  </span>
                </span>
                {titleItalic ? (
                  <span className="hero-line">
                    <span className="hero-line-in font-serif text-[clamp(2.3rem,5.9vw,4.4rem)] font-normal italic leading-[1.04] tracking-[-0.02em] text-brand-green" style={{ animationDelay: "220ms" }}>
                      {tx("titleItalic", titleItalic)}
                    </span>
                  </span>
                ) : null}
              </h1>
              <p className="hero-in mt-5 max-w-xl text-base leading-relaxed text-water-deep/80 sm:text-lg" style={{ animationDelay: "300ms" }}>
                {tx("description", description)}
              </p>
              <div className="hero-in" style={{ animationDelay: "380ms" }}>
                <ContactActions showCall size="xl" className="mt-7" />
              </div>
              <ul className="hero-in mt-7 w-fit space-y-2 rounded-2xl bg-cream/80 px-4 py-3 backdrop-blur-[2px]" style={{ animationDelay: "440ms" }}>
                {trustPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-sm text-water-deep/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-in rounded-[1.75rem] bg-cream/95 p-5 text-foreground shadow-[0_30px_80px_-30px_rgba(10,27,39,0.45)] ring-1 ring-white/70 backdrop-blur sm:p-7" style={{ animationDelay: "200ms" }}>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-brand-blue-deep">{tx("formTitle", formTitle)}</h2>
              <p className="mt-1 text-sm text-water-deep/70">{tx("formDesc", formDesc)}</p>
              <div className="mt-5">
                <LeadForm defaultRequirement={formRequirement} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* NUMBERS: night to sunrise, as on the homepage */}
      <StorySunrise />

      {/* PRODUCTS */}
      {productsSlot ?? (
      <Section tone="default">
        <Container>
          <SectionHeading eyebrow={tx("productsEyebrow", productsEyebrow)} title={tx("productsTitle", productsTitle)} lead={productsLead} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <Reveal key={p.name} delay={i * 60}>
                <ProductCardBody product={p} n={i + 1} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      )}

      {/* WHY: big italic numbers, as on the homepage */}
      <Section tone="sky">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow={tx("whyEyebrow", whyEyebrow)} title={tx("whyTitle", whyTitle)} lead={whyLead} />
            </div>
            <ol className="divide-y divide-water-deep/10 border-y border-water-deep/10">
              {whyReasons.map((w, i) => (
                <li key={w.title}>
                  <Reveal delay={i * 60} className="flex gap-6 py-7">
                    <span className="w-10 shrink-0 font-serif text-[2.6rem] italic leading-none text-brand-green" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.01em] text-brand-blue-deep sm:text-xl">
                        <w.icon className="h-5 w-5 text-brand-green" aria-hidden="true" />
                        {w.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-water-deep/70 sm:text-base">{w.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* LAST SCREEN: the sunrise contact section with this page's own words */}
      <StoryContact kicker={ctaSubtitle} heavy={ctaTitle} lead={ctaDesc} tKey={tKeys?.cta ?? (tKey ? `${tKey}.cta` : undefined)} />
    </>
  );
}

function ProductCardBody({ product: p, n }: { product: LandingPageTemplateProps["products"][number]; n: number }) {
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
          <p.icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="font-serif text-3xl italic leading-none text-brand-green/70" aria-hidden="true">
          {String(n).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.02em] text-brand-blue-deep transition-colors group-hover:text-brand-green">{p.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
      {p.href ? (
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-green">
          Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      ) : null}
    </>
  );

  return p.href ? (
    <Link href={p.href} className="group block h-full rounded-[1.5rem] bg-white p-6 shadow-[0_18px_50px_-30px_rgba(10,27,39,0.35)] ring-1 ring-water-deep/5 transition-transform duration-300 hover:-translate-y-1">
      {body}
    </Link>
  ) : (
    <div className="group h-full rounded-[1.5rem] bg-white p-6 shadow-[0_18px_50px_-30px_rgba(10,27,39,0.35)] ring-1 ring-water-deep/5">{body}</div>
  );
}
