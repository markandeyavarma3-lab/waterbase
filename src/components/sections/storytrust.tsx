import { Container } from "@/components/site/section";
import { StoryHeading } from "@/components/sections/storykit";
import { LogoRow } from "@/components/sections/brands-marquee";
import { Tr } from "@/components/site/tr";
import { listLogos, prioritizeLogos } from "@/lib/logos";

const CLIENT_LEAD = ["reliance", "godrej", "patanjali"];

/**
 * Client companies and the brands we are authorised for, in one light section:
 * two slow logo rows that move in opposite directions under one heading.
 * Server side, because the logos are read from /public/clients and /public/brands.
 */
export function StoryTrust() {
  const clients = prioritizeLogos(listLogos("clients"), CLIENT_LEAD);
  const brands = [...listLogos("brands/row-1"), ...listLogos("brands/row-2")];

  const fade = (
    <>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" aria-hidden="true" />
    </>
  );

  return (
    <section className="relative bg-white py-24 text-water-deep md:py-32">
      <Container>
        <StoryHeading kicker={<Tr k="trust.kicker" />} heavy={<Tr k="trust.heavy" />} italic={<Tr k="trust.italic" />} />
      </Container>

      {clients.length > 0 ? (
        <div className="mt-14">
          <p className="kicker text-center text-xs font-bold uppercase tracking-[0.18em] text-water-deep/80">
            <Tr k="trust.clients" />
          </p>
          <div className="relative mt-6 overflow-hidden">
            {fade}
            <LogoRow logos={clients} duration={`${Math.max(120, clients.length * 14)}s`} size="xl" />
          </div>
        </div>
      ) : null}

      {brands.length > 0 ? (
        <div className="mt-14">
          <p className="kicker text-center text-xs font-bold uppercase tracking-[0.18em] text-water-deep/80">
            <Tr k="trust.brands" />
          </p>
          <div className="relative mt-6 overflow-hidden">
            {fade}
            <LogoRow logos={brands} duration="70s" size="lg" reverse />
          </div>
        </div>
      ) : null}
    </section>
  );
}
